import { expect, test, type TestInfo } from '@playwright/test';
import { appendFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

interface UsabilityRun {
  caseId: string;
  taskStartedAt?: string;
  taskStartedMs?: number;
  actionCount: number;
  observations: string[];
  apiErrors: string[];
  screenshots: string[];
}

const testDir = path.dirname(fileURLToPath(import.meta.url));
const evidenceDir = path.resolve(testDir, '../../evidencias/RNF/Usabilidad');
const capturesDir = path.join(evidenceDir, 'capturas');
const logsDir = path.join(evidenceDir, 'logs');
const jsonDir = path.join(evidenceDir, 'json');
const runs = new Map<string, UsabilityRun>();

const beginRun = (testInfo: TestInfo, caseId: string): UsabilityRun => {
  const run: UsabilityRun = {
    caseId,
    actionCount: 0,
    observations: [],
    apiErrors: [],
    screenshots: [],
  };
  runs.set(testInfo.testId, run);
  return run;
};

const loginAsDemoAdmin = async (page: import('@playwright/test').Page) => {
  await page.goto('/login', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('button', { name: 'Admin', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Admin', exact: true }).click();
  await page.getByRole('button', { name: 'Iniciar Sesión', exact: true }).click();
  await expect(page).toHaveURL(/\/invoices\/dashboard$/, { timeout: 45_000 });
  await expect(page.getByRole('heading', { name: 'Resumen de facturación' })).toBeVisible();
};

const captureCheckpoint = async (
  page: import('@playwright/test').Page,
  testInfo: TestInfo,
  run: UsabilityRun,
  checkpoint: string,
) => {
  await expect(page.locator('main')).toBeVisible();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
  });

  const filePath = path.join(capturesDir, `${run.caseId}-${checkpoint}.png`);
  await mkdir(capturesDir, { recursive: true });
  await page.screenshot({ path: filePath, fullPage: true, animations: 'disabled' });
  run.screenshots.push(path.relative(evidenceDir, filePath).replace(/\\/g, '/'));
  await testInfo.attach(`${run.caseId}-${checkpoint}`, {
    path: filePath,
    contentType: 'image/png',
  });
};

test.afterEach(async ({ page }, testInfo) => {
  void page;
  const run = runs.get(testInfo.testId);
  if (!run) return;

  await mkdir(jsonDir, { recursive: true });
  await mkdir(logsDir, { recursive: true });
  const elapsedMs = run.taskStartedMs === undefined ? null : Date.now() - run.taskStartedMs;
  const result = {
    caseId: run.caseId,
    title: testInfo.title,
    status: testInfo.status,
    expectedStatus: testInfo.expectedStatus,
    taskStartedAt: run.taskStartedAt ?? null,
    elapsedMs,
    actionCount: run.actionCount,
    observations: run.observations,
    apiErrors: run.apiErrors,
    screenshots: run.screenshots,
    errors: testInfo.errors.map((error) => error.message),
  };
  const jsonPath = path.join(jsonDir, `${run.caseId}.json`);
  await writeFile(jsonPath, `${JSON.stringify(result, null, 2)}\n`, 'utf8');
  await appendFile(
    path.join(logsDir, 'usabilidad-playwright.log'),
    `${new Date().toISOString()} ${run.caseId} ${testInfo.status} ${elapsedMs ?? 'n/a'}ms\n`,
    'utf8',
  );
});

test('RNF-USAB-01 · Revisar comprobantes rechazados desde el resumen', async ({ page }, testInfo) => {
  const run = beginRun(testInfo, 'RNF-USAB-01');
  page.on('response', (response) => {
    if (response.status() >= 400 && new URL(response.url()).pathname.startsWith('/api/')) {
      run.apiErrors.push(`${response.status()} ${new URL(response.url()).pathname}`);
    }
  });

  await loginAsDemoAdmin(page);
  run.taskStartedAt = new Date().toISOString();
  run.taskStartedMs = Date.now();
  const alertCount = page.getByText(/Hay \d+ en el periodo/);
  await expect(alertCount).toBeVisible();
  const announcedCount = Number((await alertCount.innerText()).match(/\d+/)?.[0] ?? 0);
  run.observations.push(`El resumen anuncia ${announcedCount} comprobante(s) rechazado(s).`);
  await captureCheckpoint(page, testInfo, run, '01-resumen');

  const rejectedShortcut = page.getByRole('link', { name: /Ver rechazadas del periodo/ });
  await expect(rejectedShortcut).toBeVisible();
  await rejectedShortcut.click();
  run.actionCount += 1;

  await expect(page).toHaveURL(/\/invoices\/facturas\?.*estado=RECHAZADO/);
  await expect(page.getByRole('heading', { name: 'Comprobantes del periodo' })).toBeVisible();
  const resultCount = page
    .getByRole('status')
    .filter({ hasText: /\d+ comprobantes? en la vista/ })
    .first();
  await expect(resultCount).toBeVisible();
  const pendingLoad = page
    .getByRole('status')
    .filter({ hasText: /Cargando comprobantes/ })
    .filter({ hasText: /La consulta sigue en curso/ });
  const emptyState = page.getByRole('region', { name: 'Bandeja sin resultados' });
  const queryError = page.getByText('No se pudieron cargar los comprobantes del backend.');
  const rows = page.locator('tbody tr');
  await expect
    .poll(
      async () => {
        if (await pendingLoad.isVisible()) return 'loading';
        if (await queryError.isVisible()) return 'error';
        if (await emptyState.isVisible()) return 'empty';
        if ((await rows.count()) > 0) return 'rows';
        return 'pending';
      },
      { timeout: 15_000, intervals: [250, 500, 1000] },
    )
    .not.toBe('pending');

  const countText = (await resultCount.innerText()).trim();
  const count = Number(countText.match(/\d+/)?.[0] ?? 0);
  const isStillLoading = await pendingLoad.isVisible();
  if (isStillLoading) {
    run.observations.push(
      `Tras esperar el estado estable, el contador provisional muestra ${count}; la bandeja sigue cargando, así que se omite la captura final.`,
    );
    expect(isStillLoading, 'La bandeja sigue cargando y no permite evaluar un resultado final.').toBe(false);
    return;
  }

  if (count === 0 && !(await emptyState.isVisible())) {
    run.observations.push(
      'No hay filas ni mensaje de estado vacío; se omite la captura final para no guardar una pantalla sin resultado.',
    );
    expect(
      count,
      'La tarea requiere que el comprobante anunciado por el resumen aparezca en la bandeja filtrada.',
    ).toBeGreaterThanOrEqual(announcedCount);
    return;
  }

  run.observations.push(`El resumen anuncia ${announcedCount} rechazo(s); la bandeja filtrada muestra ${count}.`);
  await captureCheckpoint(page, testInfo, run, '02-bandeja-rechazados');

  expect(
    count,
    'La tarea requiere que el comprobante anunciado por el resumen aparezca en la bandeja filtrada.',
  ).toBeGreaterThanOrEqual(announcedCount);
});

test('RNF-USAB-02 · Configurar una boleta y su medio de pago', async ({ page }, testInfo) => {
  const run = beginRun(testInfo, 'RNF-USAB-02');
  page.on('response', (response) => {
    if (response.status() >= 400 && new URL(response.url()).pathname.startsWith('/api/')) {
      run.apiErrors.push(`${response.status()} ${new URL(response.url()).pathname}`);
    }
  });

  await loginAsDemoAdmin(page);
  run.taskStartedAt = new Date().toISOString();
  run.taskStartedMs = Date.now();

  await page.getByRole('link', { name: 'Emitir Comprobante', exact: true }).click();
  run.actionCount += 1;
  await expect(page).toHaveURL(/\/invoices\/emision$/);
  await expect(page.getByRole('heading', { name: 'Emisión de Comprobantes Electrónicos' })).toBeVisible();

  const customerRuc = page.getByRole('textbox', { name: 'RUC del cliente' });
  const documentType = page.getByRole('combobox', { name: 'Tipo de comprobante' });
  const seriesError = page.getByText('No se pudo cargar la numeración de la serie.');
  const warehouse = page.getByRole('combobox', { name: 'Almacén de salida' });
  await expect(customerRuc).toBeVisible();
  await expect(documentType).toBeVisible();
  await expect(warehouse).toContainText('ALM-01 — Almacén Principal Central');
  await expect(page.getByText(/Cargando productos del almacén/)).toBeHidden();
  await expect(seriesError).toBeVisible();
  run.observations.push('La pantalla carga el formulario, pero muestra un error al obtener la serie.');
  await captureCheckpoint(page, testInfo, run, '02-formulario-serie-error');

  await documentType.selectOption({ label: 'Boleta de Venta Electrónica' });
  run.actionCount += 1;
  const yapeButton = page.getByRole('button', { name: 'Yape', exact: true });
  await yapeButton.click();
  run.actionCount += 1;
  await expect(documentType).toHaveValue('03');
  await expect(yapeButton).toHaveAttribute('aria-pressed', 'true');
  await captureCheckpoint(page, testInfo, run, '03-boleta-yape');

  run.observations.push('La selección de tipo y medio de pago funciona; el error de serie impide continuar con una emisión.');
  expect(
    await seriesError.isVisible(),
    'La pantalla debe cargar una serie válida antes de que el usuario continúe con la emisión.',
  ).toBe(false);
});

import { expect, test, type APIRequestContext } from '@playwright/test';
import { esperarModuloListo, iniciarSesion, pausaVisual } from './ayudas';

/**
 * E2E reales de Compras–Ventas sobre el backend local y PostgreSQL.
 * Los datos de apoyo se aseguran por API: serie de boleta B900 y un precio de venta
 * para CEM-001. Los números de compra y clientes son únicos por corrida para que la
 * prueba sea repetible sin limpiar la base entre ejecuciones.
 */
const EVIDENCIAS = 'test/evidencias/e2e/compras-ventas';

async function asegurarDatosBase(request: APIRequestContext) {
  const login = await request.post('/api/v1/auth/login', {
    data: { email: process.env.E2E_ADMIN_EMAIL ?? 'admin@mype.pe', password: process.env.E2E_ADMIN_PASSWORD ?? 'Password123!#' },
  });
  expect(login.ok()).toBeTruthy();
  const { accessToken } = await login.json();
  const headers = { Authorization: `Bearer ${accessToken}` };

  const seriesResp = await request.get('/api/v1/invoices/series', { headers });
  expect(seriesResp.ok()).toBeTruthy();
  const series = (await seriesResp.json()) as Array<{ document_type: string; series: string; is_active: boolean }>;
  if (!series.some((s) => s.document_type === '03' && s.series === 'B900' && s.is_active)) {
    const creada = await request.post('/api/v1/invoices/series', {
      headers,
      data: { document_type: '03', series: 'B900', correlativo_inicial: 0 },
    });
    expect(creada.status(), await creada.text()).toBe(201);
  }

  const productosResp = await request.get('/api/v1/inventory/stocks/products?includeServices=true', { headers });
  expect(productosResp.ok()).toBeTruthy();
  const productos = (await productosResp.json()) as Array<{ sku: string; salePrice?: number }>;
  const cemento = productos.find((p) => p.sku === 'CEM-001');
  expect(cemento, 'El seed debe incluir el producto CEM-001').toBeTruthy();
  if (!cemento?.salePrice) {
    const precio = await request.patch('/api/v1/inventory/stocks/products/CEM-001', {
      headers,
      data: { sale_price: 41.3 },
    });
    expect(precio.ok(), await precio.text()).toBeTruthy();
  }
}

test.describe('Compras–Ventas — recorridos E2E', () => {
  test.beforeAll(async ({ request }) => {
    await asegurarDatosBase(request);
  });

  test('E2E-CV-01 · compra nacional → cuenta por pagar', async ({ page }) => {
    await iniciarSesion(page, 'Admin');
    await page.goto('/purchases');
    await esperarModuloListo(page);
    await expect(page.getByRole('heading', { name: /Módulo de Compras/i })).toBeVisible();

    await page.getByRole('button', { name: /Nueva Compra Nacional/i }).click();
    const dialogo = page.getByRole('dialog');
    await expect(dialogo).toContainText('Registrar Compra Nacional');

    await dialogo.locator('#proveedor-ruc').fill('20100070970');
    await dialogo.getByPlaceholder('ej: Inversiones y Servicios Industriales S.A.C.').fill('FERRETERIA LOS ANDES S.A.C.');
    await dialogo.getByPlaceholder('ej: F001').fill('F001');
    const numero = String(Date.now() % 1000000000).padStart(9, '0').slice(-6);
    await dialogo.getByPlaceholder('ej: 0012345').fill(numero);

    await dialogo.locator('input[list="products-catalog-list"]').fill('CEM-001');
    await expect(dialogo.getByPlaceholder('Descripción del producto...')).not.toHaveValue('');
    const numericos = dialogo.locator('input[type=number]');
    await numericos.nth(0).fill('1');
    await numericos.nth(1).fill('25');
    await expect(dialogo).toContainText('S/ 29.50');
    await pausaVisual(page, 500);
    await page.screenshot({ path: `${EVIDENCIAS}/E2E-CV-01-compra-formulario.png`, fullPage: true });

    await dialogo.getByRole('button', { name: /Registrar Compra y Movimiento/i }).click();
    await expect(dialogo).toBeHidden({ timeout: 30_000 });

    const fila = page.locator('tbody tr').filter({ hasText: numero });
    await expect(fila).toBeVisible({ timeout: 30_000 });
    await expect(fila).toContainText('FERRETERIA LOS ANDES S.A.C.');
    await expect(fila).toContainText('S/ 29.50');
    await pausaVisual(page, 500);
    await page.screenshot({ path: `${EVIDENCIAS}/E2E-CV-01-compra-registrada.png`, fullPage: true });

    await page.goto('/purchases/payables');
    await esperarModuloListo(page);
    await expect(page.getByText('Cuentas por pagar').first()).toBeVisible();
    const filaCxP = page.locator('tbody tr').filter({ hasText: 'FERRETERIA LOS ANDES S.A.C.' }).first();
    await expect(filaCxP).toBeVisible({ timeout: 30_000 });
    await expect(filaCxP).toContainText('PENDIENTE');
    await expect(filaCxP).toContainText(/S\/ [\d.,]+/);
    await pausaVisual(page, 500);
    await page.screenshot({ path: `${EVIDENCIAS}/E2E-CV-01-cuenta-por-pagar.png`, fullPage: true });
  });

  test('E2E-CV-02 · cotización de venta → convertible al punto de venta', async ({ page }) => {
    await iniciarSesion(page, 'Admin');
    await page.goto('/sales/cotizaciones');
    await esperarModuloListo(page);
    await expect(page.getByRole('heading', { name: 'Cotizaciones' })).toBeVisible();

    const cliente = `CLIENTE E2E ${Date.now().toString().slice(-8)}`;
    await page.getByRole('button', { name: /Nuevo cotización/i }).click();
    const dialogo = page.getByRole('dialog');
    await expect(dialogo).toContainText('Nuevo cotización');
    await dialogo.getByRole('textbox', { name: 'Cliente', exact: true }).fill(cliente);
    await dialogo.locator('select').first().selectOption('0');
    const validez = new Date(Date.now() + 15 * 24 * 3600 * 1000).toISOString().slice(0, 10);
    await dialogo.locator('input[type=date]').fill(validez);
    await dialogo.locator('input[placeholder="Descripción"]').fill('SERVICIO E2E');
    await dialogo.locator('input[type=number]').nth(0).fill('2');
    await dialogo.locator('input[placeholder="Precio final"]').fill('50');
    await expect(dialogo).toContainText('S/ 100.00');
    await page.screenshot({ path: `${EVIDENCIAS}/E2E-CV-02-cotizacion-formulario.png`, fullPage: true });

    await dialogo.getByRole('button', { name: /Guardar cotización/i }).click();
    await expect(dialogo).toBeHidden({ timeout: 30_000 });

    const fila = page.locator('tbody tr').filter({ hasText: cliente });
    await expect(fila).toBeVisible({ timeout: 30_000 });
    await expect(fila).toContainText('S/ 100.00');
    await pausaVisual(page, 500);
    await page.screenshot({ path: `${EVIDENCIAS}/E2E-CV-02-cotizacion-guardada.png`, fullPage: true });

    await fila.getByRole('button', { name: /Convertir a venta/i }).click();
    await page.waitForURL(/\/sales\/pos\?quote=/, { timeout: 30_000 });
    await esperarModuloListo(page);
    await expect(page.getByRole('heading', { name: 'Punto de venta' })).toBeVisible();
    await expect(page.getByText('SERVICIO E2E').first()).toBeVisible();
    await expect(page.getByText('S/ 100.00').first()).toBeVisible();
    await pausaVisual(page, 500);
    await page.screenshot({ path: `${EVIDENCIAS}/E2E-CV-02-pos-precargado.png`, fullPage: true });
  });
});

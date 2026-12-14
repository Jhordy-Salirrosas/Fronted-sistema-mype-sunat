// Ejecutar como snippet en Integrated Browser > runPlaywrightCode.
// La variable `page` la proporciona esa herramienta; no ejecutar con Node.
const even = (value) => Math.max(2, Math.floor(value / 2) * 2);

async function startRecording(page, outputPath) {
  const visibility = await page.evaluate(() => document.visibilityState);
  if (visibility !== 'visible') throw new Error('La pestaña no está visible.');

  const viewport = await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
  const scale = Math.min(1, 1280 / viewport.width);
  await page.screencast.start({
    path: outputPath,
    size: { width: even(viewport.width * scale), height: even(viewport.height * scale) },
  });
  await page.screencast.showActions();
}

async function recordRejectedInvoiceFlow(page, outputDirectory) {
  if (!page.url().includes('/invoices/dashboard')) {
    await page.goto('http://127.0.0.1:5173/invoices/dashboard', { waitUntil: 'domcontentloaded' });
  }
  await page.getByRole('heading', { name: 'Resumen de facturación' }).waitFor({ state: 'visible' });
  await page.getByText(/Hay \d+ en el periodo/).waitFor({ state: 'visible' });
  await startRecording(page, `${outputDirectory}\\RNF-USAB-01.webm`);
  try {
    await page.screencast.showChapter('Resumen y aviso de rechazo');
    await page.waitForTimeout(900);
    await page.screencast.showChapter('Abrir la bandeja filtrada');
    await page.getByRole('link', { name: /Ver rechazadas del periodo/ }).click();
    await page.waitForURL((url) => url.pathname === '/invoices/facturas' && url.searchParams.get('estado') === 'RECHAZADO');
    await page.getByRole('heading', { name: 'Comprobantes del periodo' }).waitFor({ state: 'visible' });
    const pendingLoad = page
      .getByRole('status')
      .filter({ hasText: /Cargando comprobantes/ })
      .filter({ hasText: /La consulta sigue en curso/ });
    await pendingLoad.waitFor({ state: 'visible', timeout: 20000 });
    const countText = (await page.getByRole('status').filter({ hasText: /\d+ comprobantes? en la vista/ }).first().innerText()).trim();
    await page.screencast.showChapter(`Resultado observado: carga persistente, ${countText}, sin estado final`);
    await page.waitForTimeout(1200);
  } finally {
    await page.screencast.stop();
  }
}

async function recordInvoiceSetupFlow(page, outputDirectory) {
  if (!page.url().includes('/invoices/dashboard')) {
    await page.goto('http://127.0.0.1:5173/invoices/dashboard', { waitUntil: 'domcontentloaded' });
  }
  await page.getByRole('heading', { name: 'Resumen de facturación' }).waitFor({ state: 'visible' });
  await page.getByText(/Hay \d+ en el periodo/).waitFor({ state: 'visible' });
  await page.getByRole('link', { name: 'Emitir comprobante', exact: true }).waitFor({ state: 'visible' });
  await startRecording(page, `${outputDirectory}\\RNF-USAB-02.webm`);
  try {
    await page.screencast.showChapter('Buscar emisión de comprobantes');
    await page.getByRole('link', { name: 'Emitir Comprobante', exact: true }).click();
    await page.waitForURL((url) => url.pathname === '/invoices/emision');
    await page.getByRole('heading', { name: 'Emisión de Comprobantes Electrónicos' }).waitFor({ state: 'visible' });
    await page
      .getByRole('combobox', { name: 'Almacén de salida' })
      .locator('option', { hasText: 'ALM-01 — Almacén Principal Central' })
      .waitFor({ state: 'attached' });
    await page.getByText(/Cargando productos del almacén/).waitFor({ state: 'hidden' });
    await page.getByText('No se pudo cargar la numeración de la serie.').waitFor({ state: 'visible' });
    await page.screencast.showChapter('Formulario cargado: error de serie visible');
    await page.getByRole('combobox', { name: 'Tipo de comprobante' }).selectOption({ label: 'Boleta de Venta Electrónica' });
    await page.getByRole('button', { name: 'Yape', exact: true }).click();
    await page.screencast.showChapter('Boleta y Yape seleccionados; emisión bloqueada por la serie');
    await page.waitForTimeout(1200);
  } finally {
    await page.screencast.stop();
  }
}

// En runPlaywrightCode, ejecutar solo el caso que se quiera grabar:
// await recordRejectedInvoiceFlow(page, 'C:\\Users\\<usuario>\\.copilot\\session-state\\<id>');
// await recordInvoiceSetupFlow(page, 'C:\\Users\\<usuario>\\.copilot\\session-state\\<id>');

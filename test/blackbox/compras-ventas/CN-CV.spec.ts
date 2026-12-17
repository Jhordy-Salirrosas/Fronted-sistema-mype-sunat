import { expect, test } from '@playwright/test';
import { esperarModuloListo, iniciarSesion, pausaVisual } from '../../../e2e/ayudas';

/** Caja negra UI de Compras–Ventas (CN-CV): entradas inválidas y límites. */
const CAPTURAS = 'test/evidencias/blackbox/compras-ventas';

async function abrirCompra(page: import('@playwright/test').Page) {
  await page.goto('/purchases');
  await esperarModuloListo(page);
  await page.getByRole('button', { name: /Nueva Compra Nacional/i }).click();
  const dialogo = page.getByRole('dialog');
  await expect(dialogo).toContainText('Registrar Compra Nacional');
  return dialogo;
}

test.describe('Caja Negra Compras–Ventas — Validaciones UI', () => {
  test.beforeEach(async ({ page }) => {
    await iniciarSesion(page, 'Admin');
  });

  test('CN-CV-01 · RUC de proveedor inválido se rechaza y explica la causa', async ({ page }) => {
    const dialogo = await abrirCompra(page);
    await dialogo.locator('#proveedor-ruc').fill('20100070971');
    await page.keyboard.press('Tab');
    const error = dialogo.locator('#proveedor-ruc-error');
    await expect(error).toBeVisible();
    await expect(error).toContainText(/dígito verificador|Módulo 11/i);
    await pausaVisual(page, 300);
    await dialogo.screenshot({ path: `${CAPTURAS}/CN-CV-01-ruc-invalido.png` });
  });

  test('CN-CV-02 · razón social en blanco se rechaza sin registrar', async ({ page }) => {
    const dialogo = await abrirCompra(page);
    await dialogo.locator('#proveedor-ruc').fill('20100070970');
    await dialogo.getByPlaceholder('ej: Inversiones y Servicios Industriales S.A.C.').fill('   ');
    await dialogo.getByPlaceholder('ej: 0012345').fill('999999');
    await dialogo.locator('input[list="products-catalog-list"]').fill('CEM-001');
    await dialogo.locator('input[type=number]').nth(1).fill('25');
    await dialogo.getByRole('button', { name: /Registrar Compra y Movimiento/i }).click();
    await expect(dialogo).toContainText('La razón social del proveedor es obligatoria.');
    await dialogo.screenshot({ path: `${CAPTURAS}/CN-CV-02-razon-social-vacia.png` });
  });

  test('CN-CV-03 · dos filas con el mismo SKU se rechazan', async ({ page }) => {
    const dialogo = await abrirCompra(page);
    await dialogo.locator('#proveedor-ruc').fill('20100070970');
    await dialogo.getByPlaceholder('ej: Inversiones y Servicios Industriales S.A.C.').fill('FERRETERIA LOS ANDES S.A.C.');
    await dialogo.getByPlaceholder('ej: 0012345').fill('999998');
    await dialogo.locator('input[list="products-catalog-list"]').first().fill('CEM-001');
    await dialogo.getByRole('button', { name: /Agregar Ítem/i }).click();
    await dialogo.locator('input[list="products-catalog-list"]').nth(1).fill('CEM-001');
    await dialogo.locator('input[type=number]').nth(2).fill('1');
    await dialogo.locator('input[type=number]').nth(3).fill('25');
    await dialogo.getByRole('button', { name: /Registrar Compra y Movimiento/i }).click();
    await expect(dialogo).toContainText('No puedes repetir el mismo SKU en varias filas del comprobante.');
    await dialogo.screenshot({ path: `${CAPTURAS}/CN-CV-03-sku-duplicado.png` });
  });

  test('CN-CV-04 · punto de venta exige cliente antes de cobrar', async ({ page }) => {
    await page.goto('/sales/pos');
    await esperarModuloListo(page);
    const agregar = page.getByRole('button', { name: 'Agregar' }).first();
    await expect(agregar).toBeVisible({ timeout: 20_000 });
    await agregar.click();
    const cobrar = page.getByRole('button', { name: /Cobrar y emitir/i });
    await expect(cobrar).toBeDisabled();
    await page.screenshot({ path: `${CAPTURAS}/CN-CV-04-pos-sin-cliente.png`, fullPage: true });
  });
});

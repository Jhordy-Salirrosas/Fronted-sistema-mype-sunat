import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { Builder, By, Key } from 'selenium-webdriver';
import edge from 'selenium-webdriver/edge.js';

/**
 * E2E de respaldo con Selenium WebDriver — Compras y Ventas.
 * Cubre los mismos flujos de negocio que E2E-CV-01 y E2E-CV-02 (Playwright),
 * usando Microsoft Edge en modo headless contra el frontend local (Vite + proxy /api).
 *
 * Uso: npm run test:e2e:selenium
 * Requiere backend y frontend levantados (ver README de la carpeta).
 */
const BASE = process.env.SELENIUM_BASE_URL || 'http://127.0.0.1:5173';
const OUT = path.resolve('test/evidencias/e2e-selenium/compras-ventas');
fs.mkdirSync(OUT, { recursive: true });
const logPath = path.join(OUT, 'ejecucion.log');
const log = [];
const emit = (line) => { const s = `[${new Date().toISOString()}] ${line}`; console.log(s); log.push(s); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let driver;
const resultados = [];

async function waitFor(fn, label, timeout = 30000) {
  const deadline = Date.now() + timeout;
  let last;
  while (Date.now() < deadline) {
    try { if (await fn()) return; } catch (e) { last = e; }
    await sleep(250);
  }
  throw new Error(`Timeout esperando: ${label}${last ? ' — ' + last.message : ''}`);
}

async function bodyText() { return (await driver.findElement(By.css('body')).getText()); }
async function shot(name) {
  const png = await driver.takeScreenshot();
  fs.writeFileSync(path.join(OUT, name), Buffer.from(png, 'base64'));
  emit(`captura: ${name}`);
}
async function clickText(texto, contenedor = null) {
  const root = contenedor ?? driver;
  const xp = `//button[contains(normalize-space(.), ${JSON.stringify(texto)})]`;
  const el = await root.findElement(By.xpath(xp));
  await el.click();
  return el;
}
async function fill(el, valor) {
  await el.clear();
  await el.sendKeys(String(valor));
}
async function loginAdmin() {
  await driver.get(`${BASE}/login`);
  await waitFor(async () => (await driver.findElements(By.xpath("//button[normalize-space(.)='Admin']"))).length > 0, 'botón demo Admin');
  await driver.findElement(By.xpath("//button[normalize-space(.)='Admin']")).click();
  await driver.findElement(By.xpath("//button[contains(normalize-space(.), 'Iniciar Sesi')]")).click();
  await waitFor(async () => !(await driver.getCurrentUrl()).includes('/login'), 'salida del login', 60000);
  await sleep(1200);
  emit('login Admin correcto');
}

async function e2eCompra() {
  emit('E2E-CV-01 (Selenium) inicio');
  await driver.get(`${BASE}/purchases`);
  await waitFor(async () => (await bodyText()).includes('Módulo de Compras'), 'página del módulo de Compras');
  await clickText('Nueva Compra Nacional');
  const dlg = await driver.findElement(By.css('[role="dialog"]'));
  await waitFor(async () => (await dlg.getText()).includes('Registrar Compra Nacional'), 'diálogo de compra');
  await fill(await dlg.findElement(By.id('proveedor-ruc')), '20100070970');
  await fill(await dlg.findElement(By.css('input[placeholder^="ej: Inversiones"]')), 'FERRETERIA LOS ANDES S.A.C.');
  await fill(await dlg.findElement(By.css('input[placeholder="ej: F001"]')), 'F001');
  const numero = String(Date.now() % 1000000000).padStart(9, '0').slice(-6);
  await fill(await dlg.findElement(By.css('input[placeholder="ej: 0012345"]')), numero);
  await fill(await dlg.findElement(By.css('input[list="products-catalog-list"]')), 'CEM-001');
  const desc = await dlg.findElement(By.css('input[placeholder="Descripción del producto..."]'));
  await waitFor(async () => (await desc.getAttribute('value')).length > 0, 'autocompletar descripción por SKU');
  const nums = await dlg.findElements(By.css('input[type=number]'));
  await fill(nums[0], '1');
  await fill(nums[1], '25');
  await waitFor(async () => (await dlg.getText()).includes('S/ 29.50'), 'total 29.50 en el diálogo');
  await shot('E2E-CV-01-compra-formulario.png');
  await clickText('Registrar Compra y Movimiento', dlg);
  await waitFor(async () => (await driver.findElements(By.css('[role="dialog"]'))).length === 0, 'cierre del diálogo tras registrar');
  await waitFor(async () => (await bodyText()).includes(numero), 'fila de compra registrada');
  assert.ok((await bodyText()).includes('FERRETERIA LOS ANDES S.A.C.'));
  await shot('E2E-CV-01-compra-registrada.png');
  await driver.get(`${BASE}/purchases/payables`);
  await waitFor(async () => (await bodyText()).includes('FERRETERIA LOS ANDES S.A.C.'), 'proveedor en Cuentas por pagar');
  await shot('E2E-CV-01-cuenta-por-pagar.png');
  resultados.push({ id: 'E2E-CV-01', nombre: 'Compra nacional → cuenta por pagar', resultado: 'PASE', archivo: `F001-${numero}` });
  emit('E2E-CV-01 (Selenium) PASE');
}

async function e2eCotizacion() {
  emit('E2E-CV-02 (Selenium) inicio');
  await driver.get(`${BASE}/sales/cotizaciones`);
  await waitFor(async () => (await bodyText()).includes('Cotizaciones'), 'página de Cotizaciones');
  await clickText('Nuevo cotización');
  const dlg = await driver.findElement(By.css('[role="dialog"]'));
  const cliente = `CLIENTE SELENIUM ${Date.now().toString().slice(-8)}`;
  const inputCliente = await dlg.findElement(By.xpath(".//label[normalize-space(.)='Cliente']/input"));
  await fill(inputCliente, cliente);
  const selects = await dlg.findElements(By.css('select'));
  await selects[0].click(); await selects[0].findElement(By.css('option[value="0"]')).click();
  await fill(await dlg.findElement(By.css('input[placeholder="Descripción"]')), 'SERVICIO E2E');
  const nums = await dlg.findElements(By.css('input[type=number]'));
  await fill(nums[0], '2');
  await fill(nums[1], '50');
  await waitFor(async () => (await dlg.getText()).includes('S/ 100.00'), 'total 100 en la cotización');
  await shot('E2E-CV-02-cotizacion-formulario.png');
  await clickText('Guardar cotización', dlg);
  await waitFor(async () => (await driver.findElements(By.css('[role="dialog"]'))).length === 0, 'cierre del diálogo de cotización');
  await waitFor(async () => (await bodyText()).includes(cliente), 'fila de cotización guardada');
  await shot('E2E-CV-02-cotizacion-guardada.png');
  const fila = await driver.findElement(By.xpath(`//tbody/tr[contains(., ${JSON.stringify(cliente)})]`));
  await fila.findElement(By.xpath(".//button[contains(., 'Convertir a venta')]")).click();
  await waitFor(async () => (await driver.getCurrentUrl()).includes('/sales/pos?quote='), 'redirección al POS con la cotización');
  await waitFor(async () => (await bodyText()).includes('SERVICIO E2E'), 'ítem precargado en el POS');
  await shot('E2E-CV-02-pos-precargado.png');
  resultados.push({ id: 'E2E-CV-02', nombre: 'Cotización de venta → POS precargado', resultado: 'PASE', cliente });
  emit('E2E-CV-02 (Selenium) PASE');
}

const inicio = Date.now();
try {
  emit(`Selenium WebDriver contra ${BASE}`);
  const options = new edge.Options();
  options.addArguments('--headless=new', '--window-size=1440,900', '--disable-gpu', '--no-sandbox');
  driver = await new Builder().forBrowser('MicrosoftEdge').setEdgeOptions(options).build();
  emit('navegador Edge iniciado en modo headless');
  await loginAdmin();
  await e2eCompra();
  await e2eCotizacion();
  fs.writeFileSync(path.join(OUT, 'resultado.json'), JSON.stringify({ ok: true, herramienta: 'Selenium WebDriver', navegador: 'Microsoft Edge (headless)', base: BASE, inicio: new Date(inicio).toISOString(), duracionMs: Date.now() - inicio, casos: resultados }, null, 2) + '\n');
  emit('RESULTADO GLOBAL: PASE — 2/2 flujos');
} catch (error) {
  emit('RESULTADO GLOBAL: FALLO — ' + (error?.stack || error?.message || error));
  try { await shot('fallo.png'); } catch {}
  fs.writeFileSync(path.join(OUT, 'resultado.json'), JSON.stringify({ ok: false, error: String(error?.message || error), casos: resultados, duracionMs: Date.now() - inicio }, null, 2) + '\n');
  process.exitCode = 1;
} finally {
  fs.writeFileSync(logPath, log.join('\n') + '\n');
  if (driver) await driver.quit().catch(() => {});
}

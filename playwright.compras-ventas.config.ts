import { defineConfig, devices } from '@playwright/test';

/** Configuración dedicada a los E2E de Compras–Ventas (E2E-CV-01 y E2E-CV-02).
 *  Se separa de la config general para no borrar con su outputDir las ejecuciones
 *  históricas de otros módulos y para guardar JSON/videos en su propia carpeta.
 */
export default defineConfig({
  testDir: './e2e',
  testMatch: /compras-ventas\.spec\.ts/,
  timeout: 180_000,
  expect: { timeout: 20_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [
    ['list'],
    ['json', { outputFile: 'test/evidencias/e2e/compras-ventas/playwright-results.json' }],
  ],
  outputDir: 'test/evidencias/e2e/compras-ventas/ejecuciones',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173',
    video: 'on',
    screenshot: 'on',
    trace: 'retain-on-failure',
    viewport: { width: 1440, height: 900 },
    launchOptions: { slowMo: 300 },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});

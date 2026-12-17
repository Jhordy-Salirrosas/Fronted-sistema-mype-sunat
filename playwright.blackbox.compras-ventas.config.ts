import { defineConfig, devices } from '@playwright/test';

/** Configuración dedicada a la caja negra UI de Compras–Ventas (CN-CV). */
export default defineConfig({
  testDir: './test/blackbox/compras-ventas',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [
    ['list'],
    ['json', { outputFile: 'test/evidencias/blackbox/compras-ventas/playwright-results.json' }],
  ],
  outputDir: 'test/evidencias/blackbox/compras-ventas/ejecuciones',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173',
    video: 'off',
    screenshot: 'on',
    trace: 'retain-on-failure',
    viewport: { width: 1440, height: 900 },
    launchOptions: { slowMo: 150 },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});

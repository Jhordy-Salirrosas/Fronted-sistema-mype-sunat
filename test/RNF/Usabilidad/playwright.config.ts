import { defineConfig } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const configDir = path.dirname(fileURLToPath(import.meta.url));
const evidenceDir = path.resolve(configDir, '../../evidencias/RNF/Usabilidad');

export default defineConfig({
  testDir: configDir,
  testMatch: 'usabilidad.spec.ts',
  timeout: 90_000,
  expect: { timeout: 20_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [
    ['list'],
    ['json', { outputFile: path.join(evidenceDir, 'json', 'playwright-results.json') }],
  ],
  outputDir: path.join(evidenceDir, 'ejecuciones'),
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:5173',
    browserName: 'chromium',
    viewport: { width: 1366, height: 900 },
    locale: 'es-PE',
    timezoneId: 'America/Lima',
    colorScheme: 'light',
    screenshot: 'off',
    video: 'off',
    trace: 'off',
    actionTimeout: 15_000,
  },
});

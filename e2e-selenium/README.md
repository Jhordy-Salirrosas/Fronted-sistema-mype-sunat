# E2E de Compras–Ventas con Selenium WebDriver

Suite de respaldo que complementa a Playwright. Usa `selenium-webdriver` con **Microsoft Edge en modo headless** contra el frontend local (Vite + proxy `/api` al backend NestJS).

## Requisitos

- Backend local en `http://localhost:3000` y frontend en `http://127.0.0.1:5173` (ver manual de despliegue).
- `npm install` en `Fronted-sistema-mype-sunat` (incluye `selenium-webdriver` como devDependency).
- Microsoft Edge instalado. Selenium Manager resuelve el driver automáticamente la primera vez.
- Opcional: `SELENIUM_BASE_URL` para cambiar la URL del frontend.

## Ejecutar

```powershell
cd Fronted-sistema-mype-sunat
npm run test:e2e:selenium
```

## Flujos

| ID | Flujo | Evidencia |
|---|---|---|
| E2E-CV-01 | Compra nacional → cuenta por pagar | capturas `E2E-CV-01-*.png` |
| E2E-CV-02 | Cotización de venta → POS precargado | capturas `E2E-CV-02-*.png` |

Evidencia en `test/evidencias/e2e-selenium/compras-ventas/`: `ejecucion.log`, `resultado.json` y capturas. Si la suite falla, también guarda `fallo.png` y deja código de salida 1.

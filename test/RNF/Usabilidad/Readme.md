# Pruebas RNF de Usabilidad (Frontend)

## Alcance

Playwright ejecuta tareas de solo lectura y validación de controles sobre la
interfaz del frontend. La autenticación utiliza el usuario de demostración
mediante el formulario visible. No se emiten comprobantes ni se escriben
registros de negocio.

Los casos registran el éxito de la tarea, el tiempo de ejecución automatizada,
el número de acciones principales, errores HTTP observados, capturas por
checkpoint y el video del recorrido. Son pruebas automatizadas de tareas; no
sustituyen una evaluación con participantes reales ni una encuesta SUS.

## Casos

- `RNF-USAB-01`: abrir desde el resumen la bandeja de comprobantes rechazados y
  verificar que el resultado anunciado esté disponible.
- `RNF-USAB-02`: abrir la emisión, seleccionar boleta y Yape, y comprobar que la
  serie necesaria para continuar se encuentre cargada.

## Reproducir

Requisitos: Node.js y dependencias del frontend instaladas; backend escuchando
en `http://localhost:3000`; frontend en `http://127.0.0.1:5173`; Chromium
instalado para Playwright.

Desde `Fronted-sistema-mype-sunat/`:

```powershell
npm run test:rnf:usabilidad
```

La suite usa una sola instancia de Chromium, sin reintentos, y espera por
encabezados, controles y estados de datos antes de guardar cada captura. En el
caso 01, también espera hasta 15 segundos a que haya filas, estado vacío, error
o carga prolongada; no confunde el contador provisional con un resultado final.
Para cambiar la URL del frontend:

```powershell
$env:PLAYWRIGHT_BASE_URL = "http://127.0.0.1:5173"
npm run test:rnf:usabilidad
Remove-Item Env:\PLAYWRIGHT_BASE_URL
```

## Evidencias

Se escriben en `test/evidencias/RNF/Usabilidad/`: capturas PNG por checkpoint,
resultados JSON por caso, reporte JSON de Playwright y log de ejecución. Los
videos de demostración se guardan con nombre de caso en `videos/`. El snippet
de grabación del navegador integrado está en
`test/RNF/Usabilidad/record-video-steps.js`; requiere una pestaña abierta y
visible en el navegador integrado, acepta una carpeta de salida y no se ejecuta
con Node. Los WebM se graban primero fuera del workspace y luego se copian a
`test/evidencias/RNF/Usabilidad/videos/`.

Los resultados y fallos reales se documentan en
`Documentacion-Pruebas-RNF-Usabilidad.md`, en la raíz del workspace.
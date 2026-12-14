# Evidencias RNF de Usabilidad

Los artefactos se conservan por caso de prueba. Las capturas se toman después
de esperar el estado visible que se evalúa; las pantallas con errores se
conservan como resultado, no se sustituyen por capturas de éxito.

```text
Usabilidad/
├── Readme.md
├── capturas/
│   ├── RNF-USAB-01-*.png
│   └── RNF-USAB-02-*.png
├── videos/
│   ├── RNF-USAB-01.webm
│   └── RNF-USAB-02.webm
├── json/
│   ├── RNF-USAB-01.json
│   ├── RNF-USAB-02.json
│   └── playwright-results.json
└── logs/
    └── usabilidad-playwright.log
```

`RNF-USAB-01` conserva solo la captura inicial porque el listado no llegó a un
estado final; el video documenta la carga persistente sin presentarla como éxito.
`RNF-USAB-02` conserva la pantalla de error y la selección de los controles; no
se emitió ningún comprobante.

Las mediciones de duración corresponden al flujo automatizado en Chromium y no
son tiempos de participantes humanos. No se guardan credenciales ni datos de
producción.
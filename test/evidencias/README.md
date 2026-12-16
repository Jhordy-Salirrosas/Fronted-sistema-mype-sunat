# Evidencias y documentación de pruebas — frontend

Este directorio reúne la evidencia de la suite de frontend y los recorridos E2E.
La guía técnica de la suite está en [`test/README.md`](../README.md).

| Carpeta | Contenido |
|---|---|
| [unitaria/](unitaria/README.md) | Evidencia y guía de la suite unitaria |
| [unitarias/](unitarias/README.md) | Log final de `npm test` (256 archivos / 1 862 pruebas) |
| [e2e/](e2e/README.md) | Evidencia de recorridos end-to-end |
| [blackbox/](blackbox/README.md) | Evidencia de pruebas de caja negra |

La documentación de los seis tipos de prueba y los resultados finales de la entrega
se mantienen en el repositorio backend:

- [Funcional](https://github.com/Jhordy-Salirrosas/Sistema-gestion-mype-sunat/tree/fix/escalabilidad-hallazgos/test/evidencias/documentacion/funcional)
- [Unitaria](https://github.com/Jhordy-Salirrosas/Sistema-gestion-mype-sunat/tree/fix/escalabilidad-hallazgos/test/evidencias/documentacion/unitaria)
- [End-to-End](https://github.com/Jhordy-Salirrosas/Sistema-gestion-mype-sunat/tree/fix/escalabilidad-hallazgos/test/evidencias/documentacion/end-to-end)
- [Integración](https://github.com/Jhordy-Salirrosas/Sistema-gestion-mype-sunat/tree/fix/escalabilidad-hallazgos/test/evidencias/documentacion/integracion)
- [Caja negra](https://github.com/Jhordy-Salirrosas/Sistema-gestion-mype-sunat/tree/fix/escalabilidad-hallazgos/test/evidencias/documentacion/caja-negra)
- [Carga](https://github.com/Jhordy-Salirrosas/Sistema-gestion-mype-sunat/tree/fix/escalabilidad-hallazgos/test/evidencias/documentacion/carga)

Los videos de los recorridos E2E están en [`docs/pruebas/videos/README.md`](../../docs/pruebas/videos/README.md).

## Última verificación local

Con Node 24.24.0, tras fusionar `main` en la rama `fix/escalabilidad-hallazgos`:

```powershell
npm ci
npm test
npm run build
```

Resultado: **256 archivos / 1 862 pruebas PASS** y build correcto. El log está en
[`unitarias/unitarias.log`](unitarias/unitarias.log).

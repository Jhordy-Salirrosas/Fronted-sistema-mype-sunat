# Manual de usuario — SYNC-SUNAT

> **Sistema de Gestión Financiera y Contable-Tributaria para MYPES** Versión 1.0 · Edición de pruebas · Diciembre de 2026

> **Aviso importante sobre el entorno.** La dirección de acceso de esta edición es `https://syncsunat.tech/login`, un entorno de **producción de pruebas**. Según la documentación vigente, la validación de emisión se realiza en SUNAT Beta y con servicios simulados, y la empresa de demostración usa datos sintéticos. Por tanto, esta edición **no debe usarse para emitir comprobantes ni cumplir obligaciones tributarias reales**. No escriba contraseñas reales, claves SOL reales ni datos de contribuyentes reales. Cuando su empresa habilite un entorno productivo, confirme con su contador los parámetros, obligaciones y respaldos antes de operar.

## 1. Propósito y alcance

Este manual orienta al usuario final de una MYPE en el uso diario de SYNC-SUNAT: ingresar, ubicar los módulos, completar los recorridos principales, interpretar los estados y resolver las incidencias más frecuentes. Está escrito a partir de las pantallas y rutas existentes en el frontend, los permisos del backend y la documentación de pruebas del proyecto.

### 1.1 Qué permite hacer el sistema

| Módulo | Uso principal |
| --- | --- |
| Facturación UBL 2.1 | Emitir facturas, boletas y notas; consultar estados y CDR; descargar XML, CDR y PDF; anulaciones, resúmenes diarios, detracciones y reporte de ventas. |
| Ventas | Punto de venta, cotizaciones, pedidos, cierre de caja, historial, devoluciones y cuentas por cobrar. |
| Compras | Registrar compras nacionales, cuentas por pagar, pagos, notas de crédito de proveedor, gastos y programación de pagos. |
| Inventario y Kardex | Catálogo y existencias, movimientos, saldo inicial, ajustes por toma física, kardex valorizado y método de costeo. |
| Importaciones y aduanas | Cotizaciones, pedidos de importación, tránsito y arribo, DAM/DUA, liquidación de tributos, landed cost y asientos aduaneros. |
| SIRE | Importar propuestas RVIE/RCE, consultar periodos, conciliar, revisar el resumen de cierre y el historial. |
| Contabilidad PCGE | Libro Diario, Libro Mayor, balances, estado de resultados, reglas, periodos, libros PLE y auditoría contable. |
| Administración | Usuarios, roles, permisos, credenciales, configuración del emisor y panel de resiliencia. |

### 1.2 Límites que debe conocer

- **No reemplaza a SUNAT ni la asesoría contable.** Los cálculos y reportes son apoyo de gestión; la declaración y presentación oficial las realiza la empresa por los canales que correspondan.
- **SIRE:** el alcance documentado comprende importación provisional, consulta manual simulada, conciliación, resumen de cierre e historial respaldados por el backend. El cierre solo registra el estado que confirme el backend y **no cierra el periodo ante SUNAT**. La integración real con SUNAT y la generación de archivos SIRE no están habilitadas. Aunque una pantalla mencione «SUNAT», no use su resultado como constancia oficial.
- **PLE:** las descargas generan tramas `.txt` para revisión o presentación por los medios que habilite la empresa; descargar no equivale a presentar ante SUNAT.
- **Contingencia:** la cola local y los reintentos cubren operaciones contempladas por el sistema; no todas las pantallas funcionan sin conexión. Verifique siempre el estado antes de repetir una operación.

## 2. Requisitos y acceso

### 2.1 Requisitos

- Navegador actualizado (Chrome, Edge o Firefox) con JavaScript, almacenamiento local y cookies habilitados. No requiere instalar software adicional.
- Conexión a internet estable y permiso para descargar archivos (PDF, XML, CSV, TXT).
- Lector de PDF y una pantalla de escritorio de al menos 1366 × 768 píxeles (recomendado 1440 px de ancho o más).
- Una cuenta activa con correo corporativo y un rol asignado por el administrador.

### 2.2 Dirección de acceso

Abra en el navegador: `https://syncsunat.tech/login`. No utilice direcciones parecidas ni comparta enlaces de acceso con terceros.

### 2.3 Ingreso paso a paso

1. En la pantalla de acceso escriba su **Correo Corporativo** y su **Contraseña**.
2. Use el icono del ojo solo si necesita mostrar la contraseña; impida que otras personas la vean.
3. Pulse **Iniciar Sesión** una sola vez y espere. El botón muestra «Iniciando Sesión...» mientras procesa.
4. El sistema lo lleva a un inicio acorde con sus permisos. Si el servidor no encuentra menús autorizados, muestra «No tiene accesos asignados».
5. Para salir, abra el menú del usuario (avatar, arriba a la derecha) y elija **Cerrar Sesión**. No basta con cerrar la pestaña en equipos compartidos.

**Mensajes de acceso:**

- «Credenciales de acceso incorrectas o cuenta inactiva. Verifica tus datos.»: revise el correo y la contraseña; si persiste, pida al administrador que confirme que su cuenta está activa.
- Si se bloquea temporalmente por demasiados intentos, espere el tiempo indicado y evite pulsar varias veces el botón.
- «No se pudieron consultar los permisos.»: puede ser un fallo transitorio del servidor; espere, use **Reintentar** y, si continúa, informe al administrador.
- En el entorno de pruebas puede aparecer un bloque **Acceso Rápido Demo**. Es solo demostrativo; este manual no reproduce sus credenciales y no debe usarlo con datos reales.

### 2.4 Primer acceso de una empresa nueva

Desde la pantalla de acceso, el enlace **¿Empresa nueva? Registra tu MYPE aquí** abre «Registro de Nueva MYPE». Complete:

1. **Datos de la MYPE:** RUC (11 dígitos), Razón Social, Usuario SOL y Clave SOL.
2. **Administrador Principal:** Nombre completo, Correo Corporativo y Contraseña Maestra. La interfaz exige para esta contraseña un mínimo de 8 caracteres, al menos una mayúscula, una minúscula, un número y un símbolo especial.
3. Pulse **Crear Cuenta MYPE y Comenzar**. Si el RUC o el correo ya existen, el sistema informa el error; no cree duplicados.
4. Regrese al acceso e inicie sesión con el correo y la contraseña del administrador.

La Clave SOL es un secreto de la empresa: no la reutilice como contraseña personal ni la comparta por correo o mensajería.

### 2.5 Cambiar la contraseña y ver el perfil

- Abra el menú del usuario y elija **Seguridad y Contraseña** (pantalla «Seguridad y Acceso»). Complete **Contraseña Actual**, **Nueva Contraseña** y **Confirmar Nueva Contraseña**. Las políticas de cambio coinciden con las del registro.
- Al actualizarla, **se cierran las demás sesiones activas** en otros navegadores o dispositivos. Vuelva a autenticarse donde corresponda.
- **Mi Perfil** muestra los datos de la cuenta. La sesión se conserva al recargar la página; no la deje abierta en un equipo ajeno.

## 3. Roles y permisos

SYNC-SUNAT usa cinco roles de sistema. La tabla resume su propósito y su alcance previsto por defecto; **los menús visibles se calculan en el servidor y el administrador puede ajustarlos**. Por eso, la referencia definitiva es el menú que muestra su sesión.

| Rol (código) | Perfil | Acceso previsto por defecto |
| --- | --- | --- |
| **Administrador** (`ADMIN`) | Dueño o responsable de la configuración | Todos los módulos y permisos. Gestiona usuarios, permisos, configuración de facturación, credenciales y panel de resiliencia. Sus permisos están protegidos. |
| **Contador** (`CONTADOR`) | Contabilidad y obligaciones tributarias | Contabilidad, compras y cuentas por pagar, gastos, cartera, conciliación SIRE, kardex y reportes. Por defecto consulta facturación, pero no tiene «Emitir Comprobante» ni «Seguridad y Accesos». |
| **Operador de facturación** (`OPERADOR_FACTURACION`) | Emisión y ventas | Emitir facturas, boletas y notas; punto de venta, cotizaciones, pedidos, caja, historial y devoluciones. Consulta existencias y kardex. No administra contabilidad ni configuración. |
| **Operador de aduanas** (`OPERADOR_ADUANAS`) | Importaciones | Cotizaciones, pedidos de importación, tránsito, DAM, landed cost, proveedores exteriores, compras e inventario operativo. No administra configuración aduanera ni contable. |
| **Auditor** (`AUDITOR`) | Revisión y trazabilidad | Acceso de solo lectura a los módulos habilitados; no registra ni modifica operaciones por defecto. |

No existe un rol genérico «Operador»: asigne Operador de facturación o de aduanas según las funciones. La empresa puede habilitar roles propios solo si esa función está activa; de lo contrario, use los cinco roles del sistema.

### 3.1 Ajustar permisos (solo Administrador)

Vaya a **Administración › Permisos por módulo** («Roles y permisos»). Allí encontrará:

- **Módulos:** casillas **Ver** y **Editar** por rol (Facturación, Importaciones, SIRE, Contabilidad, Resiliencia, Inventario y Kardex, Ventas, Compras, Seguridad y Accesos, Experiencia de Usuario). Marque **Guardar permisos**.
- **Acciones:** permisos específicos; algunas acciones exigen además otro permiso. Marque **Guardar acciones**.
- **Menús:** elija el rol y marque qué rutas ve. La visibilidad exige el módulo y sus menús padre; un permiso de menú no concede escritura. Marque **Guardar menús**.

El rol `ADMIN` permanece protegido y no se edita. Si un usuario no ve el cambio, indíquele cerrar sesión y volver a entrar. Un módulo no visible puede deberse a permisos, no a una caída.

### 3.2 Crear usuarios y asignar almacenes (solo Administrador)

1. Vaya a **Administración › Usuarios y almacenes**.
2. En **Crear usuario**, complete Nombre, Correo electrónico, Contraseña (mínimo 8 caracteres en la interfaz) y Rol; pulse **Crear usuario**. Si el correo ya existe, verá «El correo electrónico ya está registrado.»
3. En la fila del usuario cambie su rol, marque o desmarque **Activo** y elija los almacenes permitidos. El administrador conserva acceso a todos los almacenes.
4. Pulse **Guardar**; el sistema confirma «Accesos actualizados.» o muestra el error.

El etiquetado **Lectura** en el menú indica que su rol puede consultar, pero no escribir, en ese módulo. Ante el mensaje «Código 403 · Módulo Restringido», use **Volver a una sección permitida** y solicite el permiso al administrador.

## 4. Navegación y pantalla común

### 4.1 Mapa del menú lateral

El menú izquierdo muestra solo los módulos autorizados y se puede filtrar con **Buscar módulo…**. Sus grupos y entradas son:

- **Configuración Global:** Credenciales de Empresa (solo Administrador).
- **Ventas:** Punto de venta, Cotizaciones, Pedidos, Cierre de caja, Historial de ventas, Devoluciones de venta, Reporte de ventas y margen, Cuentas por cobrar y cobros.
- **Facturación UBL 2.1:** Resumen de facturación, Detracciones, Facturas y Boletas, Clientes y proveedores, Emitir Comprobante, Notas, Anulación y Resúmenes Diarios, Monitor Outbox y CDR, Configuración (solo Administrador).
- **Administración:** Usuarios y almacenes, Permisos por módulo, Panel de resiliencia (solo Administrador).
- **Importaciones:** Panel general; 1. Cotizaciones y Negociación; 2. Pedidos y Órdenes de Compra; 3. Tránsito y arribo; 4. Despacho y DAM; 5. Recojo y almacén (Kardex); Contabilidad y Asientos Aduaneros (PCGE / NIC 2); Proveedores del exterior; Configuración aduanera (solo Administrador).
- **Compras:** Resumen de compras, Registro de compras, Cuentas por pagar, Proveedores, Gastos, Programación de pagos.
- **Inventario y Kardex:** Resumen de inventario, Existencias y Catálogo, Movimientos, Ajustes y toma física, Saldo inicial, Kardex valorizado, Configuración y Costeo.
- **SIRE:** Credenciales SUNAT, Mapeo Contable SIRE, Importar Propuesta, Consulta de periodos, Conciliación y Cruce, Resumen de Cierre, Historial.
- **Contabilidad PCGE — Registros:** Resumen contable, Libro Diario, Cuentas Contables, Períodos Contables, Guía contable, Reglas de contabilización.
- **Contabilidad PCGE — Reportes:** Libro Mayor, Balance de Comprobación, Estado de Resultados, Balance General, Libros Electrónicos (PLE / SIRE).

Algunas funciones existen como ruta pero pueden no aparecer publicadas en el menú de su empresa. Si necesita una de ellas, consulte con el administrador; no manipule direcciones ni permisos por su cuenta.

### 4.2 Barra superior y atajos

- La barra superior muestra la **empresa activa y su RUC**, el buscador global, el indicador de conexión, el contador de operaciones pendientes, el tema claro/oscuro y el menú del usuario. **Confirme siempre la empresa y el RUC antes de registrar.**
- **Buscar** (o `Ctrl+K` / `⌘K`) abre el buscador de módulos y acciones; escriba, elija con las flechas y abra con `Enter`. `Esc` cierra.
- El icono de menú colapsa la barra lateral. El uso típico es con ratón o teclado; los controles admiten `Tab`, `Enter` y `Esc`.

| Atajo | Acción |
| --- | --- |
| `?` | Ver la ayuda de atajos (no funciona mientras escribe) |
| `g` y luego `v` | Punto de venta |
| `g` y luego `h` | Historial de ventas |
| `g` y luego `b` | Cuentas por cobrar y cobros |
| `g` y luego `c` | Compras |
| `g` y luego `g` | Gastos |
| `g` y luego `f` | Facturación |
| `g` y luego `i` | Inventario |
| `g` y luego `a` | Contabilidad |

Los atajos `g…` solo actúan si su rol puede navegar a la ruta. Las pantallas de listado suelen incluir buscador, filtros, botón **Actualizar**, paginación, totales y un mensaje cuando no hay resultados. «Cargando…» indica espera; «No hay…» indica que la consulta terminó sin datos; un aviso rojo indica un error concreto.

## 5. Puesta en marcha: lista de verificación

Antes de registrar operaciones reales de su empresa (en un entorno habilitado para ello), confirme con el administrador y el contador:

1. **Accesos:** usuarios creados, rol correcto, cuentas activas y almacenes asignados.
2. **Configuración Global › Credenciales de Empresa:** Client ID, Client Secret de la aplicación SUNAT y Clave SOL de la empresa; pulse **Guardar Credenciales**. En **SIRE › Credenciales SUNAT** se registran, además, el Client ID/Secret de la aplicación SIRE y la clave SOL. Son secretos: no los exhiba ni los comparta.
3. **Facturación UBL 2.1 › Configuración:** revise el checklist **Estado para emitir** («Listo para emitir» y el detalle de requisitos), los datos del emisor, el certificado digital y las series. En **Series disponibles** debe haber una serie **Activa** por tipo de comprobante; use **Crear o reactivar serie** y **Guardar serie** si falta. En **Precios de venta** defina los precios finales por producto.
4. **Clientes y proveedores:** cree o revise terceros con **Nuevo tercero**; Verifique RUC, razón social, dirección, condición de pago y datos de contacto.
5. **Inventario:** registre productos con **Nuevo Producto (Ficha Técnica)** en Existencias y Catálogo; revise **Configuración y Costeo**. Si inicia operaciones, cargue el **Saldo inicial** una sola vez y con respaldo documental.
6. **Contabilidad:** verifique que existan los periodos del año y que el mes de trabajo esté **ABIERTO**; revise **Cuentas Contables**, **Reglas de contabilización** y la guía contable. Un periodo cerrado no admite asientos nuevos.
7. **Importaciones:** si aplica, registre **Proveedores del exterior** y los datos maestros en **Configuración aduanera**.

## 6. Facturación electrónica

### 6.1 Emitir una factura o boleta

1. Entre a **Facturación UBL 2.1 › Emitir Comprobante**. Si no puede operar, el sistema indicará que la emisión no está disponible por permisos.
2. En **Tipo de comprobante** elija **Factura Electrónica** (`01`) o **Boleta de Venta Electrónica** (`03`). La factura exige RUC válido de 11 dígitos; la boleta admite DNI o documento del comprador. Si selecciona un cliente del buscador, el tipo puede sugerirse automáticamente.
3. Busque o escriba el documento y la razón social del cliente, revise la dirección y los datos fiscales. No invente datos del receptor.
4. Elija el **almacén** y la **serie configurada**. Bajo la serie se muestra el siguiente correlativo. Si no hay serie activa para ese tipo, el sistema lo avisará: no continúe sin configurarla.
5. En **Detalle de bienes y servicios**, agregue cada línea desde el catálogo (por SKU o descripción) o complete descripción, cantidad, valor unitario, afectación (gravada, exonerada, inafecta o gratuita), descuento y detracción cuando correspondan. Revise la liquidación: op. gravada, exonerada, inafecta, IGV (18 %), ICBPER si hay bolsas, descuento global y **Importe total**.
6. En **Facturación y pago** revise la **Fecha de emisión**, la forma de pago (contado o crédito), el medio de pago y, si es crédito, las cuotas. Marque la detracción o retención solo si el caso lo exige y el sistema lo muestra habilitado. Si el pago es al crédito, el cliente debe tener esa condición habilitada.
7. Pulse **Revisar y emitir**. Lea el resumen de confirmación y acepte. Espere el resultado sin repetir la emisión. El mensaje **Comprobante registrado** mostrará el número asignado; también puede aparecer **No se emitió** con la causa.

Si se interrumpe la página, puede existir un **borrador local** en ese navegador: elija **Retomar borrador** solo tras comprobar los datos, o **Descartar borrador**.

### 6.2 Seguimiento, descargas y estados

Consulte **Facturación UBL 2.1 › Facturas y Boletas**. Filtre por cliente, RUC/DNI, serie-correlativo, estado o rango de fechas. En cada fila use **Ver XML**, **Ver CDR**, **Descargar PDF** o **Reintentar CDR** según corresponda. El CDR es la constancia de la respuesta de SUNAT; el XML firmado y el PDF son las representaciones del comprobante.

| Estado visible | Qué significa | Qué hacer |
| --- | --- | --- |
| **En proceso** | El comprobante está registrado y esperando respuesta o sondeo. No es aún aceptado. | Espere y actualice; no lo reemita. |
| **Aceptada** | SUNAT aceptó el comprobante; normalmente con CDR código 0. | Descargue XML, CDR y PDF y archívelos. |
| **Aceptada con observación** | SUNAT aceptó con observaciones. | Revise el detalle del CDR y corrija la causa en futuras emisiones. |
| **Rechazada** | SUNAT no aceptó el comprobante. | Lea el motivo del CDR, corrija y consulte a su contador antes de volver a emitir. No duplique el documento. |
| **Bloqueada en preparación local** | No superó una validación o no pudo prepararse localmente. | Corrija los datos señalados; no se envió a SUNAT. |
| **Sin confirmación** / **Sin resultado confirmado** | No hay certeza del resultado o no proviene de SUNAT. | No reemita; use **Consultar SUNAT** y **Reintentar CDR** cuando estén disponibles y espere la confirmación. |
| **Interrumpida por conexión** | La transmisión falló por red. | Verifique la conexión, consulte el estado y reintente el CDR; no emita otro comprobante. |
| **Anulada** | Se comunicó la baja o se completó la reversión. | Consulte el detalle y no la use como comprobante válido. |

**Reintentar CDR** vuelve a encolar la consulta del comprobante existente; no crea uno nuevo. **Consultar SUNAT** aparece en el detalle cuando el tipo de comprobante lo permite; un resultado «no encontrado» o «incierto» no autoriza a duplicar la emisión. Ante la duda, escale al administrador con el número de serie-correlativo.

### 6.3 Notas de crédito y débito

1. Vaya a **Facturación UBL 2.1 › Notas**. En **Emisión de notas** elija **Nota de Crédito** (`07`) o **Nota de Débito** (`08`).
2. En **Documento afectado** seleccione una factura o boleta **ACEPTADA u OBSERVADA** con saldo disponible. El origen debe existir y estar vinculado.
3. Complete el **Motivo de la nota**. Para otros conceptos, indique el sustento.
4. La nota de crédito no puede superar el saldo disponible ni las cantidades pendientes del documento origen. Una nota parcial usa un motivo acorde; no anule el saldo total si solo devuelve una parte.
5. Revise importes y pulse la acción de emisión. La nota tendrá su propio estado fiscal y se verá en **Notas de crédito** / **Notas de débito**. También puede iniciarla desde el detalle del comprobante de origen.

### 6.4 Anulación y Resúmenes Diarios

En **Facturación UBL 2.1 › Anulación y Resúmenes Diarios** seleccione la fecha.

- La pantalla «Anulación de comprobantes y Resúmenes Diarios» permite preparar la baja de comprobantes y enviar el resumen diario de boletas. Revise el estado SUNAT, el motivo y el tipo de documento antes de confirmar.
- En una baja de nota de crédito se exige motivo y la confirmación de que la nota no fue otorgada al receptor. Una nota vinculada a boleta se tramita en el resumen diario, no como baja de factura.
- No toda anulación procede en todos los estados. Si no está seguro, consulte al contador; no anule un comprobante válido que el cliente conserva.

### 6.5 Operación sin conexión, cola y monitor

- Si el navegador pierde conexión, verá **Sin conexión · datos cacheados**. Algunas operaciones (emisión, asiento contable, alta de tercero o resumen diario) pueden quedar en la cola local; el mensaje «quedó en cola» significa que **no se perdió** y se reintentará al reconectar.
- El contador **N pendiente(s)** de la barra superior abre **Operaciones pendientes**: revise cada ítem, use **Sincronizar ahora** o **Preparar reintento** cuando corresponda. **Descartar** elimina la operación local: úselo solo con soporte y tras confirmar que no se registró. No limpie los datos del sitio ni cambie de navegador mientras haya pendientes.
- **Monitor Outbox y CDR** («Monitor de envíos y Constancia de Recepción»): muestra la cola, envíos pendientes de revisión (DLQ), salud del certificado y acciones **Reintentar**, **Resolver DLQ** y **Reprocesar puente**. Son herramientas de seguimiento: no las use para duplicar emisiones normales. Anote el número y el mensaje antes de escalar.
- **Panel de resiliencia** (solo Administrador): consulta el estado del Circuit Breaker, la cola y las métricas. El **Simulador de Caos SUNAT** («Activar caída 500») es exclusivo de pruebas: con «Caos activo» las emisiones fallarán y quedarán retenidas hasta pulsar **Desactivar caos**. No lo use en operación normal.

### 6.6 Otras funciones de facturación

- **Resumen de facturación:** indicadores del periodo, tasa de aceptación, comprobantes rechazados y accesos rápidos.
- **Detracciones:** muestra la detracción total, lo depositado y el saldo pendiente por comprobante; permite registrar o editar depósitos según los permisos.
- **Reporte de ventas y margen** (también en Ventas): ventas, costo y utilidad por cliente, comprobante y día, con **Exportar CSV**.
- **Clientes y proveedores:** maestro compartido de terceros; «Nuevo tercero» y «Editar tercero» guardan datos fiscales, contactos, direcciones y cuentas.

## 7. Ventas, cobranzas y gastos

### 7.1 Punto de venta

En **Ventas › Punto de venta** elija el tipo de comprobante (Factura o Boleta), el cliente y los productos con **Agregar**. Revise cantidades y el total; seleccione forma y medio de pago. Si es al crédito, indique el vencimiento. Pulse **Cobrar y emitir** (o **Emitir al crédito**) y espere. Con **Ver ticket** puede imprimir o consultar la venta. Si el mensaje indica cobro pendiente, revise el estado del comprobante y del puente en el monitor; no cobre dos veces.

### 7.2 Cotizaciones, pedidos, historial y devoluciones

- **Cotizaciones** y **Pedidos:** use la acción de creación correspondiente, agregue ítems y guarde. Una cotización es una propuesta: no mueve inventario ni genera asiento. Desde la cotización puede usar **Convertir a venta**. Los pedidos confirmados pendientes de comprobante se listan en Pedidos.
- **Historial de ventas:** consulta los comprobantes emitidos desde Ventas; permite buscar por número, cliente o documento y filtrar por fecha.
- **Devoluciones de venta:** elija una venta **aceptada del mes**, indique **Devolución total** o **Devolución por ítem**, seleccione los ítems y pulse **Devolver**. La devolución emite una nota de crédito; verifique su estado en Facturación.
- **Cierre de caja:** muestra ventas, cobros, egresos y el conteo de efectivo del día por medio de pago. Realice el conteo y registre el cierre; los cierres anteriores quedan listados. No sustituye la conciliación bancaria.
- **Cuentas por cobrar y cobros:** revise la cartera y el estado de cuenta por cliente. Para registrar un cobro elija la factura pendiente, el importe, el método y la cuenta de tesorería; el reparto debe sumar el importe cobrado. Los cobros registrados pueden anularse si aún lo permite su estado. El cobro genera el movimiento contable de tesorería.

### 7.3 Gastos

En **Compras › Gastos** (o con el atajo `g` y luego `g`) use **Registrar gasto** para un gasto operativo con IGV y distribución por cuentas; el sistema genera el asiento. Desde la lista puede **Pagar gasto** indicando la cuenta de tesorería y el método, revisar el historial de pagos o **Anular** si el estado lo permite.

## 8. Compras y cuentas por pagar

### 8.1 Registrar una compra nacional

1. Verifique que el proveedor exista en **Clientes y proveedores**; si no, créelo antes. Entre a **Compras › Registro de compras**.
2. Pulse **Nueva Compra Nacional**. Se abre **Registrar Compra Nacional (Operación 02 SUNAT)**.
3. Complete **Proveedor Nacional**: RUC y razón social (puede buscar uno existente). En **Comprobante de Pago y Destino Físico** indique Tipo Doc. (`01 - Factura` o `03 - Boleta`), Serie, Número, Fecha Emisión, Moneda (PEN/USD) y Almacén Destino. Opcionalmente asocie un expediente de importación para gastos locales.
4. En **Mercaderías y Servicios Adquiridos** agregue ítems: SKU/código, descripción, cantidad y costo neto. Si su factura trae precios finales, marque **Los precios del comprobante incluyen IGV** y el sistema separa la base. Agregue observaciones si las necesita.
5. Revise **Valor Compra (Neto)**, **IGV 18% (Crédito Fiscal)** y **Total Factura (CxP)**. Si hay detracción SPOT aplicable, se muestra la retención y el neto al proveedor. Pulse **Registrar Compra y Movimiento**.

Al confirmar, el sistema registra la compra, crea la cuenta por pagar, ingresa el costo al Kardex sin IGV y genera el asiento contable del período. Si el período está cerrado o los datos son inválidos, no se guarda y se informa la causa.

### 8.2 Estado, recepción, pagos y notas

- La lista de **Registro de compras** muestra N.º de compra, proveedor, comprobante, fecha, almacén, total, pagado, saldo, recepción y estado. Filtre por **Todos los estados**, **Por comprar (Exterior)**, **Pendientes de pago**, **Pago parcial** o **Pagadas**.
- Estados de pago: **REGISTRADA** (pendiente), **PAGO_PARCIAL**, **PAGADA** y **ANULADA**. La recepción puede estar **PENDIENTE**, **PARCIAL**, **RECIBIDA** o **CON DIFERENCIAS**.
- En **Recibir mercadería** indique **Recibida** o **Rechazada** y el motivo (Faltante, Dañado, No conforme, Otro). Lo recibido ingresa al stock; lo rechazado queda como diferencia y no ingresa.
- En **Registrar Abono a Proveedor** elija fecha, medio de pago, monto y cuenta de tesorería; el monto no puede exceder el saldo. El estado cambia según lo pagado.
- **Nota de crédito de proveedor:** registre importe y motivo (Faltante, Dañado, Devolución, Descuento posterior, Otro) para reducir el saldo.
- **Anular** solo procede mientras el estado y las reglas lo permitan; confirme con contabilidad porque revierte inventario y asiento.

### 8.3 Cuentas por pagar y programación

- **Cuentas por pagar:** cartera por proveedor y documento, totales, pagado, saldo, vencimiento y estado. **Nueva CxP** registra una obligación sin compra de inventario; genera el asiento correspondiente. No duplique una compra ya registrada.
- **Programación de pagos:** muestra saldo por pagar, cuotas programadas y vencidas. En **Programar pago** indique fecha, importe y notas; con **Vencimiento de la compra** fije la fecha de vencimiento. Una cuota **PROGRAMADO** puede anularse (**Anular cuota**); **PAGADO** refleja su pago. Programar no es pagar.

Las órdenes de compra (aprobar, convertir, anular) existen como función adicional; si no aparecen en su menú, solicite al administrador que verifique su publicación.

## 9. Inventario y Kardex

### 9.1 Existencias, movimientos y kardex

- **Existencias y Catálogo:** consulte stock y valorización; cree productos con **Nuevo Producto (Ficha Técnica)** y revise sus datos. No elimine productos con movimientos.
- **Movimientos:** lista entradas, salidas y transferencias internas por almacén y tipo de operación SUNAT (Tabla 12): 01 venta nacional, 02 compra nacional, 16 saldo inicial, 18 importación DAM, 21/22 transferencia, 28 ajuste físico, 13 mermas, 14 desmedros, 24 devolución de cliente y 25 devolución a proveedor, entre otras. Use los filtros y **Actualizar**.
- **Kardex valorizado:** filtros por producto/SKU, almacén, fechas y operación. Muestra saldo inicial, entradas, salidas, transferencias internas y saldo final.
- **Kardex por producto:** elija el producto y el almacén; compare existencias físicas totales con la valorización perpetua y el saldo en libros, y revise el costo promedio o FIFO. La diferencia entre físico y libros se corrige con un ajuste documentado, no editando filas.

### 9.2 Saldo inicial

Use **Inventario y Kardex › Saldo inicial** solo al comenzar o regularizar el inventario. Seleccione almacén y período (`AAAA-MM`), indique tipo/número de documento de sustento y motivo, y agregue cada producto con cantidad y costo, o use **Cargar archivo CSV** (descargue antes la plantilla si está disponible). El sistema avisa si un SKU no existe en el catálogo: créelo primero. Pulse **Cargar Saldo Inicial Contable (Op. 16)** y revise el resultado. El movimiento queda como operación 16 SUNAT; no use este proceso para compras normales.

### 9.3 Ajustes y toma física

1. En **Ajustes y toma física** pulse **Nuevo ajuste**.
2. Indique almacén, fecha de toma, motivo y referencia documental. El stock en libros es no editable; ingrese el **Conteo Físico Real** de cada SKU o escanéelo.
3. Revise la diferencia y los importes. Pulse **Aplicar ajuste contable y Kardex**.

El ajuste aplicado genera el movimiento formal (operación 28 SUNAT) sin alterar el historial; los estados son **BORRADOR**, **APLICADO** y **ANULADO**. Si se equivoca, no «corrija» con otro ajuste sin evaluación: solicite al contador el reverso que corresponda.

### 9.4 Configuración y costeo

En **Configuración y Costeo** revise el método activo y las reglas NIC 2 / Art. 35 LIR. Puede elegir **Costo Promedio** o **PEPS (FIFO)**, pulsar **Guardar Método** y, cuando el proceso lo pida, **Confirmar y Recalcular**. El recálculo integral cambia la valuación de todo el inventario; hágalo solo con autorización del contador y tras respaldo. No corresponde hacerlo para «cuadrar» una operación aislada.

## 10. Importaciones y aduanas (DAM / DUA)

El módulo sigue un expediente por etapas. Abra **Importaciones › Panel general** para ver el avance y las alertas; los datos maestros de países, puertos, agentes y tributos se gestionan en **Configuración aduanera**, y los proveedores exteriores en **Proveedores del exterior** (**Registrar Proveedor del Exterior**).

1. **Cotizaciones y Negociación.** En **1. Cotizaciones y Negociación** cree una negociación con **Nueva Negociación (RFQ)**, registre ofertas de proveedores, compare proformas e Incoterms y seleccione la alternativa. Una adjudicación queda lista para el paso 2.
2. **Pedidos y Órdenes de Compra.** En **2. Pedidos y Órdenes de Compra** registre el pedido con **Registrar Pedido al Exterior** (o desde la oferta adjudicada). Complete el checklist, y avance con **Avanzar Etapa** → **Confirmar Avance**. Con la orden confirmada use **Generar Expediente de Tránsito (Paso 3)**.
3. **Tránsito y arribo.** En **3. Tránsito y arribo** actualice el expediente, la logística y los documentos; al llegar la carga use **Confirmar Arribo**. El arribo habilita el despacho y debe existir un agente aduanero asignado.
4. **Despacho y DAM.** En **4. Despacho y DAM** cree la declaración desde un expediente arribado. El asistente tiene cuatro pasos: **Cabecera Aduanera**, **Series y Arancel**, **Valoración & Tributos** y **Confirmación & CDA**. Debe incluir al menos una serie con subpartida de 10 dígitos, descripción, cantidad, valor y tributos; los importes y el tipo de cambio deben ser coherentes. Al terminar verá «Declaración Aduanera (DAM) Numerada con Éxito». Después, en la lista de declaraciones, use **Confirmar Canal SUNAT** (Verde, Naranja, Rojo o AUTO de sorteo) y **Confirmar Levante Autorizado** con su sustento. No invente números de DAM, canales ni constancias: use los documentos reales.
5. **Liquidación de tributos (CDA).** Revise **Liquidación y Pago de Tributos (CDA)** para las obligaciones vinculadas a la DAM y su estado (pendiente de pago o pagada). Puede registrar el pago bancario directo (Teledespacho) con entidad, operación y fecha, o **Enviar CDA a Cuentas por Pagar (Compras)** cuando corresponda. No registre un pago sin su constancia.
6. **Recojo y almacén (landed cost).** En **5. Recojo y almacén (Kardex)**, primero confirme el **Acta de Recepción Física** en almacén y luego complete la **Hoja de Costeo Landed Cost**: prorratee fletes, seguros, derechos, IGV/IPM y gastos locales según el criterio elegido; apruebe la hoja para ingresar el costo valorizado al Kardex. El sistema informa si la hoja quedó aprobada o si faltó un paso.
7. **Contabilidad.** En **Contabilidad y Asientos Aduaneros (PCGE / NIC 2)** revise los gastos locales, la base imponible, IGV de importación (16 %), IPM (2 %), percepción y el mapeo de cuentas; guarde el mapeo y use **Sincronizar Asientos con Contabilidad** cuando corresponda.

Consulte el detalle del expediente y el kardex del producto para verificar costos y cantidades. Si una etapa no avanza, revise el requisito pendiente en el panel (arribo, agente, pago del CDA, acta o aprobación del costeo).

## 11. SIRE

**Recuerde el alcance vigente:** integración real y generación de archivos SIRE no habilitadas; el cierre es un registro interno respaldado por el backend y **no cierra el periodo ante SUNAT**.

1. **Configuración.** En **SIRE › Credenciales SUNAT** (solo Administrador) guarde Client ID, Client Secret y Clave SOL de la aplicación SIRE. En **Configuración SIRE** y **Mapeo Contable SIRE** (Administrador) revise los parámetros y cuentas del cruce.
2. **Importar propuesta.** En **Importar Propuesta** ingrese el período fiscal `YYYYMM`, elija el libro **RVIE · Ventas** o **RCE · Compras** y seleccione un archivo `.txt` o `.zip` (máximo 5 MiB; nombre recomendado `LE<RUC>-<RVIE|RCE>-<AAAAMM>.zip` o `.txt`). Pulse **Importar**. El sistema responde «Importación recibida» con un identificador y procesa en segundo plano; no vuelva a subir el archivo mientras el trabajo esté pendiente.
3. **Consulta de periodos.** En **Consulta de periodos** elija el código de libro y pulse **Consultar**. La pantalla muestra el avance y los periodos devueltos. En el alcance de pruebas esta consulta es simulada: no la use como constancia oficial.
4. **Conciliación y Cruce.** En **Conciliación y Cruce** elija el libro. Para RCE puede usar **Cruce RCE vs. Kardex e Importaciones** o **Borrador Manual**. En modo manual complete período, RUC y cada comprobante (tipo, serie, correlativo, base, IGV y total) y pulse **Conciliar**. Revise el resumen y cada fila.
   - **Coincidencia exacta:** coincide.
   - **Diferencia de montos:** mismo documento, importes distintos; identifique la fuente correcta.
   - **Falta en ERP local:** está en la propuesta y no en sus registros.
   - **No lo reconoce SUNAT:** está en sus registros y no en la propuesta.
   - **Llave duplicada · acción manual:** no se elige automáticamente; revise el origen y resuelva.
   - En el cruce RCE–Kardex también verá **Solo en Kardex**, **Solo en SIRE** y **Discrepancia de monto**. Corrija el registro de origen, no solo la pantalla.
5. **Resumen de Cierre e Historial.** En **Resumen de Cierre** revise el porcentaje de cumplimiento, las diferencias de montos y las métricas del período. Al confirmar, el backend registra el cierre interno; no es un cierre fiscal ante SUNAT ni se deshace desde la interfaz. El **Historial** lista los periodos con su libro, estado, cumplimiento y fecha de conciliación.

## 12. Contabilidad PCGE

### 12.1 Asientos y Libro Diario

Las ventas, compras, cobros, gastos, inventario e importaciones generan asientos automáticamente. Para un ajuste manual:

1. Entre a **Contabilidad PCGE › Libro Diario** y pulse **Nuevo asiento**.
2. En **Nuevo asiento contable** indique Fecha contable, Diario, Origen, Concepto (glosa) y Observación si aplica. El número se asigna automáticamente.
3. Agregue líneas con **Agregar línea**: cuenta contable imputable (busque por código o nombre; no se admiten cuentas de mayor con subcuentas para registrar), descripción y importe en Debe o Haber. Debe y Haber deben coincidir y el importe total debe ser mayor que cero.
4. Revise el resumen de Debe/Haber y pulse **Registrar asiento**. Si no hay conexión, el asiento queda en cola local.

![Libro Diario con asientos del período](../pruebas/capturas/10-libro-diario.png)

*Libro Diario: asientos generados por facturación y sus reversos.*

![Nuevo asiento contable](../pruebas/capturas/23-nuevo-asiento.png)

*Alta manual de asiento: cabecera, líneas y control Debe = Haber.*

En la lista puede buscar por número o concepto, filtrar por tipo (Caja y bancos, Compras, Ventas, Operaciones varias) y fechas, y abrir el detalle para ver el indicador **Asiento cuadrado**, su origen y trazabilidad. Los estados son borrador, asentado o anulado; utilice solo asientos asentados para los reportes.

### 12.2 Cuentas, reglas y periodos

- **Cuentas Contables:** catálogo PCGE. Use **Nueva cuenta** o editar para crear subcuentas, cambiar nombre o activar/desactivar; una cuenta debe estar activa y ser imputable para recibir asientos. No desactive cuentas con saldos sin evaluación.
- **Reglas de contabilización:** definen las cuentas de cada operación (venta, compra, gasto, cobro, pago, ajuste, cierre, etc.), el lado Debe/Haber y la base de cálculo. Revise la vista previa, cree una **Nueva regla** o corrija las observadas.
- **Guía contable:** explica el tratamiento sugerido de las operaciones.
- **Períodos Contables:** agrupados por año, con estado **ABIERTO** o **CERRADO**. **Nuevo período** crea el mes; **Cerrar** impide asientos nuevos; **Reabrir** exige un **Motivo de la reapertura** que queda registrado. **Ver asientos** lleva al Libro Diario del período. El **Cierre guiado** de fin de año comprende cerrar enero–noviembre, generar el asiento de cierre y cerrar diciembre; no lo ejecute sin revisar antes los saldos y contar con respaldo.

![Períodos contables por año](../pruebas/capturas/13-periodos.png)

*Cada período muestra su estado, fechas de apertura/cierre y acciones disponibles.*

![Reapertura de período con motivo obligatorio](../pruebas/capturas/25-dialogo-reabrir.png)

*Reabrir un periodo es una excepción justificada y auditada.*

### 12.3 Reportes contables

- **Resumen contable:** indicadores del período, partida doble y accesos a reportes. ![Resumen contable](../pruebas/capturas/11-resumen-contable.png)
- **Libro Mayor:** elija la cuenta y el período; muestra movimientos por cuenta y permite exportar.
- **Balance de Comprobación:** saldos iniciales, movimientos y saldos finales por cuenta; **Descargar CSV**.
- **Estado de Resultados:** ingresos, costo de ventas y gastos; muestra el resultado neto del período.
- **Balance General:** Estado de Situación Financiera por activo, pasivo y patrimonio conforme al PCGE, con el resultado del ejercicio.

![Balance de comprobación](../pruebas/capturas/17-balance-comprobacion.png)

*Balance de Comprobación: los totales deben cuadrar.*

![Estado de Resultados](../pruebas/capturas/18-estado-resultados.png)

*Estado de Resultados del período.*

![Balance General](../pruebas/capturas/19-balance-general.png)

*Estado de Situación Financiera.*

### 12.4 Libros electrónicos (PLE / SIRE)

En **Contabilidad PCGE › Libros Electrónicos (PLE / SIRE)** elija **Período a exportar**. Descargue las tramas disponibles:

- **Libro Diario 5.1**, **Libro Mayor 6.1** e **Inventarios y Balances 3.1**.
- **Registro de Ventas 14.1** y **Registro de Compras 8.1**; puede usar **Validar antes de presentar**, que informa errores, advertencias y número de registros.
- También se muestran libros de inventarios (13.1 y otros según obligatoriedad).

Los archivos se descargan en texto plano `.txt` para que la empresa los revise y presente por los canales correspondientes. Antes de presentar, valide que el período sea el correcto y que los totales coincidan con su contabilidad. Descargar no es presentar.

![Libros Electrónicos PLE](../pruebas/capturas/20-libros-electronicos.png)

*Tarjetas de descarga y validación de libros PLE.*

### 12.5 Auditoría contable

La pantalla **Auditoría contable** (ruta `/accounting/auditoria`, disponible para Administrador, Contador y Auditor según permisos) revisa reglas inválidas, asientos descuadrados, comprobantes aceptados sin asiento o sin costo, y ofrece **Reintentar asiento** o **Contabilizar** cuando corresponde. Si no aparece en el menú, solicite su publicación. No es un informe de cumplimiento tributario ni reemplaza la revisión humana.

![Auditoría contable](../pruebas/capturas/21-auditoria.png)

*Auditoría contable: errores de reglas, mapeos y asientos.*

En la galería de `../pruebas/capturas/` también están disponibles las capturas `12-cuentas-catalogo.png`, `14-guia-contable.png`, `15-reglas.png`, `22-cuentas-busqueda.png`, `24-asiento-buscador-cuentas.png` y `26-nueva-regla.png`.

## 13. Reportes y configuración: referencia rápida

| Necesidad | Dónde | Resultado o acción |
| --- | --- | --- |
| Resumen de facturación y aceptación | Facturación › Resumen de facturación | Indicadores, rechazos y accesos. |
| Ventas y margen | Ventas › Reporte de ventas y margen | Exportar CSV por cliente, comprobante y día. |
| Detracciones y depósitos | Facturación › Detracciones | Saldo pendiente por comprobante. |
| Cartera de clientes | Ventas › Cuentas por cobrar y cobros | Estado de cuenta y cobros. |
| Compras y cuentas por pagar | Compras › Resumen / Cuentas por pagar | Saldos, pagos y programación. |
| Inventario valorizado | Inventario y Kardex › Kardex valorizado | Movimientos y saldo final; kardex por producto. |
| Reportes contables | Contabilidad › Libro Mayor, Balance de Comprobación, Estado de Resultados, Balance General | Consulta y exportación CSV. |
| Libros PLE | Contabilidad › Libros Electrónicos (PLE / SIRE) | Descarga TXT y validación. |
| Gestión de acceso | Administración › Usuarios y almacenes; Permisos por módulo | Crear usuarios, roles, matriz de módulos/acciones/menús. |
| Configuración del emisor | Facturación › Configuración (Administrador) | Entorno, emisor, certificado, series y precios. |
| Resiliencia | Administración › Panel de resiliencia (Administrador) | Estado del circuito, colas y pruebas de caos. |

Accesos directos de solo lectura o funciones de soporte pueden existir fuera del menú según permisos de la empresa. Si una pantalla no muestra datos, verifique primero el filtro de período, luego **Actualizar**, y finalmente los permisos de su rol.

## 14. Errores frecuentes y qué hacer

| Situación o mensaje | Causa probable | Acción recomendada |
| --- | --- | --- |
| «Credenciales de acceso incorrectas o cuenta inactiva» | Correo/contraseña erróneos o usuario inactivo | Verifique y reintente; pida al administrador revisar su estado. |
| Bloqueo por demasiados intentos (429) | Ráfaga de intentos | Espere el tiempo indicado; no pulse repetidamente. |
| «No tiene accesos asignados» / «Código 403 · Módulo Restringido» | Rol sin menú o permiso | Solicite al administrador ajustar permisos; vuelva a una sección permitida. |
| «No se pudieron consultar los permisos» | Servidor dormido o fallo temporal | Espere, use Reintentar; si sigue, informe con hora y usuario. |
| «La factura exige el RUC del cliente» / documento inválido | RUC incompleto o dígito verificador incorrecto | Corrija el documento. Para boleta use DNI/documento; no se consume correlativo si la validación falla. |
| «Configure una serie activa para este tipo de comprobante» | No hay serie vigente del tipo elegido | Administrador: Configuración › serie según tipo, guarde y reintente. |
| «El asiento debe estar cuadrado y tener un monto mayor que cero» | Debe distinto de Haber, sin importes o cuentas vacías | Complete cuentas imputables y cuadre; use cuentas hoja. |
| «El período no admite asientos» / período cerrado | Fecha en mes cerrado | Use un período abierto o solicite reapertura justificada a quien tenga permiso. |
| «Sin conexión: el comprobante/asiento quedó en cola» | Red caída o servidor no disponible | No descarte ni reemita; reconecte, revise pendientes y espere confirmación. |
| Comprobante «En proceso» o «Sin confirmación» | SUNAT aún no responde o respuesta incierta | Actualice, use Consultar SUNAT/Reintentar CDR; no duplique. |
| «El correo electrónico ya está registrado» | Alta duplicada de usuario | Use otro correo o localice al usuario existente. |
| «No se pudo importar la propuesta» | Formato, tamaño o período inválidos | Verifique `.txt/.zip`, ≤ 5 MiB, `YYYYMM` y archivo oficial; revise el detalle. |
| «Faltan SKU en el catálogo» al cargar saldo inicial | Producto inexistente | Créelo en Existencias y Catálogo y vuelva a cargar. |
| No avanza la etapa de importación | Falta arribo, agente, pago CDA, acta o aprobación | Revise el panel general y el detalle del expediente; complete el requisito pendiente. |
| «No se pudo aprobar la hoja de costos…» | Recepción física incompleta o datos de gastos faltantes | Firme el acta de recepción y complete el prorrateo antes de aprobar. |
| Una pantalla no carga o no lista datos | Filtros sin coincidencias, sesión vencida o fallo del servicio | Restablezca filtros, pulse Actualizar, vuelva a iniciar sesión; si persiste, reporte. |

Al reportar un incidente indique: empresa y RUC activo, usuario y rol, módulo, número de comprobante o asiento, fecha/hora y mensaje exacto. No envíe contraseñas, claves SOL, secretos ni el archivo del certificado.

## 15. Seguridad básica y recomendaciones

- **Credenciales personales:** no comparta su contraseña; use una contraseña larga y única, distinta de la Clave SOL y de otros sistemas. Cambie la contraseña inicial de inmediato y ante cualquier sospecha desde **Seguridad y Contraseña**; esto revoca las demás sesiones.
- **Principio de mínimo privilegio:** asigne solo el rol necesario y desactive cuentas de personal que cesa. Revise periódicamente usuarios activos, roles y permisos.
- **Secretos de la empresa:** Client Secret, Clave SOL, contraseña del certificado y archivo `.pfx/.p12` son sensibles. Cárguelos solo desde una red confiable, no los guarde en correos, hojas públicas ni repositorios. No comparta la sesión del Administrador.
- **Equipos compartidos:** cierre sesión y el navegador al terminar; no elija «recordar contraseña» en equipos ajenos. Verifique que la dirección sea exactamente `https://syncsunat.tech/login` y que la conexión use HTTPS.
- **Datos y descargas:** XML, CDR, reportes y respaldos contienen información tributaria. Guarde copias en ubicaciones controladas y con acceso restringido; no descargue información de clientes en equipos o nubes personales.
- **Operaciones delicadas:** anulaciones, notas, ajustes de inventario, cierre o reapertura de periodos, cambio de método de costeo y cierres anuales deben tener sustento y revisión del contador. Verifique dos veces antes de confirmar.
- **Ambiente de pruebas:** utilice únicamente datos sintéticos; no active el simulador de caos fuera de una prueba controlada y desactívelo al terminar. Si detecta un acceso no autorizado, cambie la contraseña, desactive al usuario afectado y avise de inmediato al administrador o soporte.

## 16. Preguntas frecuentes

**¿Por qué no veo un módulo que otro compañero sí ve?**
Porque los menús dependen del rol y de los permisos configurados por la empresa. Revise la etiqueta «Lectura» y pida al administrador que valide su acceso.

**¿Puedo trabajar si se cae internet?**
Algunas operaciones quedan en cola local y se reintentan al reconectar. Otras pantallas requieren conexión. No cierre sesión ni borre datos del sitio mientras haya pendientes; espere y verifique el estado.

**¿Cuándo sé que una factura fue aceptada?**
Cuando la bandeja muestra **Aceptada** y el CDR confirma código 0. «En proceso» o «Sin confirmación» no significan aceptada. Descargue XML, CDR y PDF desde la fila.

**¿Qué hago si SUNAT rechaza o no confirma el comprobante?**
Lea el CDR; si no está confirmado, consulte en SUNAT y reintente la consulta del CDR. Si está rechazado, corrija la causa con su contador antes de emitir otro documento. No reemita sin verificar para evitar duplicados.

**¿Una nota de crédito devuelve el saldo de la factura?**
Sí, reduce el saldo disponible y las cantidades pendientes del documento de origen; la nota tiene su propio estado ante SUNAT. No puede exceder el saldo.

**¿Puedo emitir una factura con DNI o una boleta con RUC?**
La factura usa RUC; la boleta admite DNI o documento del comprador y también puede consignar RUC. Si el sistema sugiere otro tipo al elegir cliente, revise el documento antes de continuar.

**¿Al registrar una compra ya ingresa al inventario y a contabilidad?**
La compra nacional registra el costo en Kardex y genera la cuenta por pagar y el asiento. Para mercadería física revise además la recepción; un rechazo queda como diferencia y no ingresa al stock.

**¿La programación de pagos paga automáticamente?**
No. Programa fechas y cuotas; el pago se registra aparte con el abono al proveedor y el medio de tesorería correspondiente.

**¿El «Resumen de Cierre» SIRE cierra el periodo en SUNAT?**
No. Solo guarda el estado interno confirmado por el backend. La presentación oficial se realiza por los canales de SUNAT y no está integrada en esta edición.

**¿El sistema declara o paga mis impuestos?**
No. Genera comprobantes, asientos, reportes y archivos de apoyo. La revisión, declaración y pago son responsabilidad de la empresa y su contador.

**¿Cómo exporto el Libro Diario para el PLE?**
En Contabilidad › Libros Electrónicos, seleccione el período y use **Descargar Libro Diario 5.1**. Antes de presentarlo valide que el archivo corresponda al período y que los totales estén conformes.

**¿Mi cambio de contraseña cerró otras sesiones?**
Sí. Por seguridad se cierran las demás sesiones abiertas; vuelva a iniciar sesión.

**¿Por qué no aparece una opción que se menciona en el manual?**
Puede requerir un permiso o una funcionalidad habilitada por la empresa. Consulte al administrador y use el menú disponible; no comparta su cuenta para obtener accesos ajenos.

## 17. Glosario breve

| Término | Significado |
| --- | --- |
| **MYPE** | Micro o pequeña empresa. |
| **RUC / DNI** | Registro Único de Contribuyentes / Documento Nacional de Identidad. |
| **SUNAT** | Administración Tributaria peruana. |
| **CPE / UBL 2.1** | Comprobante de Pago Electrónico y estándar XML que lo representa. |
| **CDR** | Constancia de Recepción: respuesta de SUNAT sobre un comprobante. |
| **XML / PDF** | Archivo firmado del comprobante / representación impresa. |
| **Serie-correlativo** | Identificador secuencial del comprobante (por ejemplo, F001-00000001). |
| **IGV / ICBPER** | Impuesto General a las Ventas (18 %) / Impuesto a las Bolsas Plásticas. |
| **Detracción / Retención** | Porcentaje que se deposita en el Banco de la Nación / que el cliente retiene según el régimen. |
| **Nota de crédito / débito** | Documento que reduce o aumenta el importe de un comprobante de origen. |
| **CxP / CxC** | Cuentas por pagar / cuentas por cobrar. |
| **Kardex** | Registro valorizado de entradas, salidas y saldos de inventario. |
| **DAM / DUA** | Declaración Aduanera de Mercancías / antigua denominación Documento Único Administrativo. |
| **CIF** | Costo de la mercancía más flete y seguro internacional (base de valoración aduanera). |
| **Landed cost** | Costo total de importación: mercancía más tributos, flete, seguro y gastos hasta el almacén. |
| **SIRE / RVIE / RCE** | Sistema Integrado de Registros Electrónicos / Registro de Ventas e Ingresos / Registro de Compras e Importaciones. |
| **PLE** | Programa de Libros Electrónicos. Las descargas se generan en `.txt`. |
| **PCGE** | Plan Contable General Empresarial. |
| **Asiento / Libro Diario / Mayor** | Registro de una operación con cargos y abonos / registro cronológico / agrupación por cuenta. |
| **Debe = Haber** | Partida doble: el total de cargos debe igualar el total de abonos. |
| **Outbox / DLQ** | Cola de operaciones pendientes de envío / cola de trabajos que requieren revisión. |
| **Circuit Breaker** | Mecanismo que corta temporalmente llamadas a un servicio que falla y permite reintentar después. |

## 18. Procedencia y verificación de esta edición

Este manual se contrastó con el README del frontend, las rutas protegidas (`src/routes/appRoutes.tsx`, `RoleProtectedRoute.tsx`), el menú lateral (`Sidebar.tsx`), los formularios de acceso, emisión, compras, inventario, SIRE y contabilidad, los permisos de módulo del backend y las pruebas documentadas en `Documentacion/` del informe final. Las capturas incrustadas provienen de `docs/pruebas/capturas/` y los videos E2E de `docs/pruebas/videos/`.

Las pantallas pueden cambiar entre versiones. Si una etiqueta no coincide, priorice la acción equivalente visible y reporte la diferencia al administrador. Este manual no incluye credenciales, contraseñas ni enlaces distintos a la URL de acceso autorizada.

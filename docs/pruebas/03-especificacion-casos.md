# Especificación de casos de prueba · IEEE 829

Cada caso automático lleva su identificador en el nombre de la prueba, así que el
resultado de `npm test` se cruza directo con esta tabla. Los casos manuales se
ejecutan con el procedimiento PR-03.

Prioridad: **A** (bloquea la entrega) · **M** · **B**.

## Casos automáticos del backend (`Backend/tests/`)

| ID | Diseño | Archivo | Entrada | Resultado esperado | Prior. |
|---|---|---|---|---|---|
| CP-BE-01 | DP-05 | `health.test.js` | `GET /api/health` | 200, `{ ok: true }` | A |
| CP-BE-02 | DP-05 | `cors.test.js` | `Origin` publicado, localhost:5173/5174, ajeno, `localhost.evil.com` | Se refleja el origen solo para los permitidos | A |
| CP-BE-03 | DP-05 | `corsDefecto.test.js` | Sin `FRONTEND_URL` | Solo localhost; origen ajeno rechazado | A |
| CP-BE-04 | DP-01 | `validators.test.js` | Contraseñas de 3, 7, 8, 72, 73 caracteres y 37 «ñ» (74 bytes) | < 8 o > 72 bytes → 400 con `campo`; 8 y 72 aceptadas | A |
| CP-BE-05 | DP-04 | `validators.test.js` | Data URL PNG, PDF, HTML, URL externa, > 5 MB | Solo los tipos de la colección y ≤ 5 MB | A |
| CP-BE-06 | DP-02 | `validators.test.js` | Eliminar abono, compra y el propio usuario | 400; otros registros se permiten | A |
| CP-BE-07 | DP-04 | `plantillasCorreo.test.js` | Pedido con productos y saldo | El correo muestra código, saldo y productos | M |
| CP-BE-08 | DP-04 | `plantillasCorreo.test.js` | Nombre de cliente con `<script>` | HTML escapado | A |
| CP-BE-09 | DP-04 | `plantillasCorreo.test.js` | Estado desconocido | La plantilla no falla | B |
| CP-BE-10 | DP-03 | `negocio.test.js` ¹ | Compra en tránsito → recibida → otra vez recibida | El stock sube una sola vez | A |
| CP-BE-11 | DP-03 | `negocio.test.js` ¹ | Cotización → pedido → venta; saltos de estado; dos abonos simultáneos | Transiciones inválidas 400; solo cabe un abono; inventario y saldo cuadran | A |
| CP-BE-12 | DP-03 | `negocio.test.js` ¹ | Pedido que nace en proceso con y sin abono inicial | Se guardan los dos o ninguno | A |
| CP-BE-13 | DP-04 | `negocio.test.js` ¹ | Adjunto inválido; `PUT` sin el campo | 400; el adjunto no se borra ni viaja en `/api/datos` | M |
| CP-BE-14 | DP-02 | `negocio.test.js` ¹ | Roles con solo «Cambiar estado», solo «Editar», sin Usuarios | Cada rol hace únicamente lo que tiene | A |
| CP-BE-15 | DP-01 | `negocio.test.js` ¹ | 9 intentos fallidos | 429 a partir del noveno | A |
| CP-BE-16 | DP-05 | `seguridad.test.js` | Cualquier respuesta | CSP, `nosniff`, `DENY`, `no-referrer`, `no-store`; sin `X-Powered-By` | A |
| CP-BE-17 | DP-01 | `seguridad.test.js` | `/datos`, `/auth/me`, `POST /clientes` sin token; token falso | 401 | A |
| CP-BE-18 | DP-01 | `seguridad.test.js` | JWT con `alg: none` | 401 | A |
| CP-BE-19 | DP-05 | `seguridad.test.js` | Ruta inexistente fuera y dentro de `/api` sin sesión | 404 JSON; 401 bajo `/api` (no se enumeran rutas) | M |
| CP-BE-20 | DP-05 | `seguridad.test.js` | JSON mal formado | 400 `La petición no es válida.` | M |
| CP-BE-21 | DP-05 | `seguridad.test.js` | `/api/health/bd` con base inaccesible | 503, `baseDeDatos: "no disponible"` | A |
| CP-BE-22 | DP-05 | `unidades.test.js` | `HttpError` y códigos 23505, 23503, 23502, 22P02, P0001, cuerpo grande | 400/409/413 con `campo` cuando aplica | A |
| CP-BE-23 | DP-05 | `unidades.test.js` | Error inesperado con SQL en el mensaje | 500 genérico, sin detalle | A |
| CP-BE-24 | DP-04 | `unidades.test.js` | `limpiar`, `escaparHtml`, `sha256`, `codigoPedido` | Salidas exactas | M |
| CP-BE-25 | DP-02 | `unidades.test.js` | `puede`/`tiene` con módulo asignado, sin asignar y `constructor` | Solo módulos propios conceden acceso | A |

¹ Requieren `TEST_DATABASE_URL` hacia una base local (procedimiento PR-02); sin ella
`npm test` los marca como **omitidos**, no como aprobados.

## Casos automáticos del frontend (`Frontend/test/`)

| ID | Diseño | Archivo | Resultado esperado | Prior. |
|---|---|---|---|---|
| CP-FE-01 | DP-04 | `data/adaptador.test.js` | Las tablas se traducen a `id`, `estado` y `""` en lugar de `NULL` | A |
| CP-FE-02 | DP-04 | `data/adaptador.test.js` | El adjunto no viaja de nuevo si no cambió | M |
| CP-FE-03 | DP-03 | `data/adaptador.test.js` | El pedido en proceso lleva su abono inicial en la misma petición | A |
| CP-FE-04 | DP-03 | `domain/abonos.test.js` | Monto obligatorio, > 0 y con 2 decimales como máximo | A |
| CP-FE-05 | DP-03 | `domain/abonos.test.js` | Primer abono ≥ 50%; ninguno supera el saldo | A |
| CP-FE-06 | DP-03 | `domain/pedidos.test.js` | El inventario se descuenta solo desde «en proceso» | A |
| CP-FE-07 | DP-03 | `domain/pedidos.test.js` | Consumo = receta + personalización | A |
| CP-FE-08 | DP-03 | `domain/pedidos.test.js` | Suma líneas del mismo insumo y lista defectuosos | M |
| CP-FE-09 | DP-03 | `domain/pedidos.test.js` | Total = productos + personalización | A |
| CP-FE-10 | DP-04 | `utils/exportar.test.js` | El .xlsx abre en «Detalle» con filtros, totales y «Resumen» | M |
| CP-FE-11 | DP-04 | `utils/formato.test.js` | Fechas dd/mm/aaaa y horas de 12 h | M |
| CP-FE-12 | DP-04 | `utils/formato.test.js` | Códigos PED-, CMP-, AB- con 4 dígitos | M |
| CP-FE-13 | DP-04 | `domain/periodos.test.js` | Rangos de Hoy, Semana, Mes, Año y del periodo anterior | M |
| CP-FE-14 | DP-04 | `domain/periodos.test.js` | Tramos del gráfico (7 días, semanas, meses; febrero de 28 días) | M |
| CP-FE-15 | DP-04 | `domain/periodos.test.js` | Variación porcentual, incluido el periodo anterior en cero | M |

## Casos manuales (procedimiento PR-03)

Datos: semilla y migración 021 (`admin@parceros.ni`, vendedor `mgutierrez@parceros.ni`,
producción `aruiz@parceros.ni`; la contraseña inicial está en el `README.md`).

| ID | Diseño | Pasos | Resultado esperado | Prior. |
|---|---|---|---|---|
| CP-MAN-01 | DP-01 | Entrar con datos correctos; luego con contraseña errónea; marcar «Recordarme» y reabrir el navegador | Entra al dashboard; mensaje genérico de error; la sesión sigue con «Recordarme» | A |
| CP-MAN-02 | DP-01 | `/recuperar` con un correo registrado y uno inexistente; abrir el enlace dos veces | Mismo mensaje en ambos; el enlace sirve una sola vez | A |
| CP-MAN-03 | DP-01 | Mi cuenta → Seguridad: nueva clave de 7 caracteres y luego de 8 | 7 rechazada en el campo; 8 aceptada; se entra con la nueva | A |
| CP-MAN-04 | DP-02 | Crear un rol solo con Clientes («Agregar»); crear un usuario con él y entrar | Solo ve Clientes y el botón «Agregar»; sin editar ni eliminar | A |
| CP-MAN-05 | DP-03 | Crear insumo y proveedor; orden de pedido; marcarla recibida | El stock sube; la orden recibida no vuelve a tránsito | A |
| CP-MAN-06 | DP-03 | Crear categoría, producto con receta y cliente | Aparecen en los buscadores de la cotización | M |
| CP-MAN-07 | DP-03 | Cotización → abono del 50% → terminar → abonar saldo → entregar | Cambia de pestaña en cada etapa; aparece en Ventas desde el primer abono | A |
| CP-MAN-08 | DP-03 | Abono menor al 50%; abono mayor al saldo; anular un abono con motivo | Los dos primeros se rechazan; el anulado solo se consulta | A |
| CP-MAN-09 | DP-04 | Dashboard con Hoy, Semana, Mes y Año, como admin y como vendedor | Los KPI cambian con el periodo; el vendedor solo ve ventas | M |
| CP-MAN-10 | DP-04 | Exportar a Excel desde Ventas con un filtro; descargar una cotización en PDF | El .xlsx respeta el filtro; el PDF tiene los productos y el total | M |
| CP-MAN-11 | DP-06 | Recorrer el landing y enviar el formulario de cotización | Secciones visibles; validación de campos | B |
| CP-MAN-12 | DP-05 | Con la API local, detener PostgreSQL y consultar `/api/health/bd`; reiniciarlo | 503 sin caída del proceso; vuelve a 200 al reiniciar | A |
| CP-MAN-13 | DP-06 | Abrir el sistema a 375 px y a 1280 px en Chrome, Edge y Firefox | A 375 px: cajón lateral, barra inferior y tablas como listas | M |
| CP-MAN-14 | DP-06 | Navegar el login y un formulario solo con teclado; alternar tema; activar «reducir movimiento» | Foco visible y orden lógico; colores legibles en ambos temas; sin animaciones | M |

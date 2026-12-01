# Matriz de trazabilidad de requisitos

Relaciona cada requisito con el módulo que lo implementa, el código donde vive y los
casos de prueba que lo verifican (CMMI **REQM** SP 1.4 · IEEE 829 «características a
probar»). Los casos `CP-BE-xx` y `CP-FE-xx` son automáticos; los `CP-MAN-xx` son
manuales (ver [`../pruebas/03-especificacion-casos.md`](../pruebas/03-especificacion-casos.md)).

Al agregar o cambiar un requisito, el Pull Request actualiza esta matriz (lo pide la
plantilla del PR).

## Requisitos funcionales

| ID | Requisito | Módulo / ruta | Código principal | Casos de prueba |
|---|---|---|---|---|
| RF-01 | Iniciar sesión con correo y contraseña; bloqueo tras 8 intentos fallidos en 15 min | `/login` | `Backend/src/services/auth.service.js`, `pages/auth/Login.jsx` | CP-BE-15, CP-MAN-01 |
| RF-02 | Recuperar la contraseña con enlace de un solo uso (30 min) | `/recuperar` | `auth.service.js`, `pages/auth/Recuperar.jsx` | CP-BE-04, CP-MAN-02 |
| RF-03 | Cambiar la propia contraseña y el perfil | `/app/cuenta` | `auth.controller.js`, `pages/auth/Cuenta.jsx` | CP-BE-04, CP-MAN-03 |
| RF-04 | Gestionar roles con permisos (módulos) y privilegios (acciones) | `/app/roles` | `crud.service.js`, `pages/configuracion/Roles.jsx` | CP-BE-14, CP-BE-25, CP-MAN-04 |
| RF-05 | Gestionar usuarios; nadie elimina su propio usuario | `/app/usuarios` | `crud.validator.js`, `pages/configuracion/Usuarios.jsx` | CP-BE-06, CP-MAN-04 |
| RF-06 | Gestionar insumos, categorías de insumo y existencias | `/app/insumos` | `pages/compras/Insumos.jsx`, migraciones 017 y 020 | CP-BE-10, CP-MAN-05 |
| RF-07 | Gestionar proveedores | `/app/proveedores` | `pages/compras/Proveedores.jsx` | CP-MAN-05 |
| RF-08 | Órdenes de pedido a proveedores: solo la recibida ingresa al inventario, una sola vez; se anulan, no se eliminan | `/app/compras` | `pages/compras/Compras.jsx`, migraciones 014 y 018 | CP-BE-06, CP-BE-10, CP-MAN-05 |
| RF-09 | Productos base con precio y receta de insumos | `/app/productos` | `pages/productos/Productos.jsx`, `domain/usecases/pedidos.js` | CP-FE-07, CP-FE-09, CP-MAN-06 |
| RF-10 | Gestionar clientes | `/app/clientes` | `pages/ventas/Clientes.jsx` | CP-MAN-06 |
| RF-11 | Ciclo cotización → pedido → venta con estados válidos y descuento de inventario | `/app/pedidos` | `pages/ventas/Pedidos.jsx`, `domain/usecases/pedidos.js`, migración 020 | CP-BE-11, CP-BE-12, CP-FE-03, CP-FE-06, CP-FE-08, CP-MAN-07 |
| RF-12 | Abonos: primero ≥ 50%, ninguno supera el saldo; se anulan con motivo | `/app/abonos` | `domain/usecases/abonos.js`, `pages/ventas/Abonos.jsx` | CP-BE-06, CP-BE-11, CP-FE-04, CP-FE-05, CP-MAN-08 |
| RF-13 | Adjuntos (diseño y comprobante) validados: JPG/PNG/WEBP/PDF ≤ 5 MB | Pedidos, Abonos | `crud.validator.js`, `core/utils/archivos.js` | CP-BE-05, CP-BE-13, CP-FE-02 |
| RF-14 | Dashboard con KPI y gráficos por periodo según el rol | `/app` | `pages/dashboard/Dashboard.jsx`, `domain/usecases/periodos.js` | CP-FE-13, CP-FE-14, CP-FE-15, CP-MAN-09 |
| RF-15 | Reporte en Excel por módulo y cotización en PDF | Pedidos, Abonos, Insumos, Compras | `core/utils/exportar.js`, `core/utils/cotizacionPdf.js` | CP-FE-10, CP-MAN-10 |
| RF-16 | Correo de aviso del estado del pedido | API | `utils/plantillasCorreo.js`, `services/correo.service.js` | CP-BE-07, CP-BE-08, CP-BE-09 |
| RF-17 | Sitio público (landing) con contacto y formulario de cotización | `/` | `pages/home/Home.jsx`, `widgets/home/CotizaForm.jsx` | CP-MAN-11 |
| RF-18 | Formatos de fecha, moneda y códigos de documento | Todas | `core/utils/formato.js` | CP-FE-11, CP-FE-12 |

## Requisitos no funcionales (ISO/IEC 25010)

| ID | Requisito | Característica ISO/IEC 25010 | Evidencia | Casos de prueba |
|---|---|---|---|---|
| RNF-01 | Cada escritura exige el privilegio en el servidor | Seguridad · autenticidad, confidencialidad | `crud.controller.js`, `auth.middleware.js` | CP-BE-14, CP-BE-17, CP-BE-25 |
| RNF-02 | Tokens JWT HS256 de 8 h; se rechazan alterados o sin firma | Seguridad · autenticidad | `auth.middleware.js` | CP-BE-17, CP-BE-18 |
| RNF-03 | Contraseñas bcrypt, mínimo 8 caracteres y máximo 72 bytes | Seguridad · confidencialidad | `validators/auth.validator.js` | CP-BE-04 |
| RNF-04 | Cabeceras de seguridad (CSP, nosniff, DENY, no-store) | Seguridad · integridad | `Backend/src/app.js` | CP-BE-16 |
| RNF-05 | CORS cerrado por defecto | Seguridad · confidencialidad | `Backend/src/app.js` | CP-BE-02, CP-BE-03 |
| RNF-06 | Errores traducidos sin filtrar detalles internos | Seguridad · confidencialidad; Usabilidad · protección contra errores | `errors/errorHandler.js` | CP-BE-20, CP-BE-22, CP-BE-23 |
| RNF-07 | Disponibilidad monitoreable del proceso y de la base | Fiabilidad · disponibilidad | `/api/health`, `/api/health/bd` | CP-BE-01, CP-BE-21 |
| RNF-08 | Una conexión caída no detiene la API; cierre ordenado | Fiabilidad · tolerancia a fallos, recuperabilidad | `config/db.js`, `server.js` | CP-MAN-12 |
| RNF-09 | Interfaz adaptable (< 900 px), tema claro/oscuro, `prefers-reduced-motion` | Usabilidad · estética, accesibilidad | `core/themes/globals.css` | CP-MAN-13, CP-MAN-14 |
| RNF-10 | Código sin errores de análisis estático | Mantenibilidad · analizabilidad | `eslint.config.js` (ambos proyectos) | PR-01 |
| RNF-11 | Reglas de negocio del frontend cubiertas ≥ 95% | Mantenibilidad · capacidad de ser probado | `Frontend/vite.config.js` (umbral) | PR-01 |
| RNF-12 | Funciona en navegadores modernos de escritorio y móvil | Compatibilidad · interoperabilidad; Flexibilidad · adaptabilidad | `index.html`, `vite.config.js` | CP-MAN-13 |
| RNF-13 | Paquete inicial ≤ 100 kB gzip; vistas cargadas bajo demanda | Eficiencia de desempeño · utilización de recursos | `presentation/routes/AppRoutes.jsx` | PR-01 (salida de `vite build`) |

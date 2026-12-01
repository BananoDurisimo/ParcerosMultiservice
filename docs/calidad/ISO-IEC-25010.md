# Evaluación de calidad del producto · ISO/IEC 25010

**Producto:** Parceros Multiservice (Frontend React + API Node/Express + PostgreSQL)
**Versión evaluada:** rama `feature/correcciones` integrada con `develop` (`d9e6536`) · 2026-12-01
**Modelo:** ISO/IEC 25010:2023 (calidad del producto). Se indica entre paréntesis el
nombre de la edición 2011 cuando cambió.

## Escala

| Nivel | Significado |
|---|---|
| **Cumple** | Hay implementación y evidencia verificable (código, prueba o medición) |
| **Cumple con observación** | Se cumple, con una limitación conocida registrada como riesgo |
| **No aplica** | La subcaracterística no corresponde al tipo de producto |

## Resultado

| # | Característica | Resultado | Corregido en esta auditoría |
|---|---|---|---|
| 1 | Adecuación funcional | Cumple | Conflicto de integración en Ventas (INC-01) |
| 2 | Eficiencia de desempeño | Cumple | — |
| 3 | Compatibilidad | Cumple | — |
| 4 | Capacidad de interacción (Usabilidad) | Cumple con observación | — |
| 5 | Fiabilidad | Cumple | Manejo de error del pool, cierre ordenado y disponibilidad de BD (INC-05, INC-06, INC-09) |
| 6 | Seguridad | Cumple | Política de contraseñas y permisos con claves heredadas (INC-04, INC-07) |
| 7 | Mantenibilidad | Cumple | Análisis estático, código muerto y cobertura medida (INC-02, INC-03, INC-08) |
| 8 | Flexibilidad (Portabilidad) | Cumple | — |
| 9 | Protección (Safety) | No aplica | — |

## Detalle por subcaracterística

### 1. Adecuación funcional

| Subcaracterística | Cómo se cumple | Evidencia |
|---|---|---|
| Completitud funcional | Los 18 requisitos funcionales están implementados y trazados | [`matriz-trazabilidad.md`](../requisitos/matriz-trazabilidad.md) |
| Corrección funcional | Reglas de negocio validadas en el servidor y en la base (triggers, migración 020); cálculo de totales, abonos e inventario probado | CP-BE-10 a CP-BE-15, CP-FE-03 a CP-FE-09 |
| Pertinencia funcional | Cotización, pedido y venta son un solo registro en pestañas; cada rol ve solo sus módulos | `pages/ventas/Pedidos.jsx`, `datos.service.js` |

### 2. Eficiencia de desempeño

| Subcaracterística | Cómo se cumple | Evidencia |
|---|---|---|
| Comportamiento temporal | Una sola carga `GET /api/datos`; los adjuntos se descargan solo al abrirlos | `datos.service.js`, `DataContext.jsx` (`resolverArchivo`) |
| Utilización de recursos | 15 vistas con `React.lazy`; paquete inicial 84 kB gzip; sin librerías de UI ni de gráficos | `AppRoutes.jsx`, salida de `vite build` |
| Capacidad | Índices y restricciones de concurrencia en la base | migración `020_integridad_concurrencia_rendimiento.sql` |

### 3. Compatibilidad

| Subcaracterística | Cómo se cumple | Evidencia |
|---|---|---|
| Coexistencia | Frontend (GitHub Pages) y API (Render) se despliegan por separado | `README.md` · Despliegue |
| Interoperabilidad | API REST JSON documentada; Excel (.xlsx) y PDF estándar | `Backend/README.md`, `core/utils/exportar.js` |

### 4. Capacidad de interacción (Usabilidad)

| Subcaracterística | Cómo se cumple | Evidencia |
|---|---|---|
| Reconocimiento de adecuación | Landing público con la oferta y dashboard por rol | `pages/home/Home.jsx`, `Dashboard.jsx` |
| Capacidad de aprendizaje | Mensajes en línea por campo; estado vacío en tablas | `core/widgets/ui/Form.jsx`, `DataTable.jsx` |
| Operabilidad | Cambio de estado desde la fila, búsqueda, filtros, orden y paginación | `EstadoCell.jsx`, `DataTable.jsx` |
| Protección contra errores del usuario | Validación de todos los campos; confirmación al eliminar; anular en lugar de borrar | `ConfirmDialog.jsx`, `crud.validator.js` |
| Compromiso del usuario (Estética) | Sistema de diseño propio, tema claro/oscuro sin parpadeo | `core/themes/globals.css`, `index.html` |
| Inclusividad / Accesibilidad | `lang="es"`, textos alternativos, `aria-*` en 23 componentes, `prefers-reduced-motion` | `index.html`, `globals.css` |
| Asistencia al usuario | Toasts y notificaciones según el estado real | `ToastContext.jsx`, `TopBar.jsx` |
| Auto-descripción | Etiquetas y ayudas en los formularios | `Form.jsx` |

**Observación:** no hay una auditoría WCAG 2.1 AA formal (contraste y navegación con
teclado se verifican a mano en CP-MAN-14). Registrado como riesgo R-05.

### 5. Fiabilidad

| Subcaracterística | Cómo se cumple | Evidencia |
|---|---|---|
| Ausencia de fallos (Madurez) | 35 casos automáticos en verde; lint sin errores | [`08-informe-resumen.md`](../pruebas/08-informe-resumen.md) |
| Disponibilidad | `/api/health` (proceso) y `/api/health/bd` (base, 200/503) para monitoreo | `routes/index.js`, CP-BE-01, CP-BE-21 |
| Tolerancia a fallos | El pool registra y descarta conexiones caídas sin detener el proceso; promesas no manejadas quedan registradas; transacciones con `ROLLBACK` | `config/db.js`, `server.js` |
| Recuperabilidad | Cierre ordenado ante `SIGTERM` (termina peticiones, cierra el pool, máximo 10 s); migraciones idempotentes al arrancar | `server.js`, `config/migrate.js` |

### 6. Seguridad

| Subcaracterística | Cómo se cumple | Evidencia |
|---|---|---|
| Confidencialidad | Cada rol recibe solo las colecciones de sus módulos; respuestas sin hash ni adjuntos; CORS cerrado por defecto | `datos.service.js`, `crud.controller.js`, CP-BE-02, CP-BE-03 |
| Integridad | Privilegios en el servidor; consultas parametrizadas; adjuntos validados por tipo y tamaño; CSP | CP-BE-05, CP-BE-14, CP-BE-16 |
| No repudio | Cada escritura registra al usuario responsable (`app.user_id`) en una transacción | `config/db.js` (`conUsuario`) |
| Responsabilidad | Registro de autoría por triggers de la base | migraciones 001 y 020 |
| Autenticidad | JWT HS256 con secreto ≥ 32 caracteres; bcrypt (costo 12); contraseñas de 8 caracteres a 72 bytes; bloqueo por fuerza bruta | CP-BE-04, CP-BE-15, CP-BE-17, CP-BE-18 |
| Resistencia | Correo de recuperación sin revelar usuarios; tiempo constante con hash señuelo; límite de 3 correos | `auth.service.js` |

### 7. Mantenibilidad

| Subcaracterística | Cómo se cumple | Evidencia |
|---|---|---|
| Modularidad | Capas separadas: backend (routes/controllers/services/models) y frontend (core/data/domain/presentation) | `README.md` · Estructura por capas |
| Reusabilidad | `CrudPage`, `DataTable`, `Form` y gráficos compartidos por todos los módulos | `core/widgets/` |
| Analizabilidad | ESLint en ambos proyectos con cero errores y cero advertencias | `eslint.config.js`, `npm run lint` |
| Capacidad de ser modificado | Alias por capa; reglas de negocio sin React en `domain/` | `vite.config.js`, `jsconfig.json` |
| Capacidad de ser probado | Casos con identificador; cobertura medida; umbral del 95% en `domain/` | `npm run test:cobertura`, [`metricas.md`](../procesos/metricas.md) |

### 8. Flexibilidad (Portabilidad)

| Subcaracterística | Cómo se cumple | Evidencia |
|---|---|---|
| Adaptabilidad | Diseño adaptable (cajón lateral y barra inferior < 900 px); configuración por variables de entorno | `globals.css`, `.env.example` |
| Escalabilidad | API sin estado (JWT); límite conocido del bloqueo de intentos en memoria (riesgo R-04) | `auth.service.js` |
| Instalabilidad | `npm install` y `npm start` (aplica migraciones); `engines.node >= 20` | `package.json` |
| Reemplazabilidad | Base estándar PostgreSQL; correo por API intercambiable | `correo.service.js` |

### 9. Protección (Safety)

No aplica: el sistema administra pedidos, ventas e inventario; un fallo no pone en
riesgo personas, bienes físicos ni el ambiente.

## Control del documento

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0 | 2026-12-01 | Primera evaluación y corrección de los incumplimientos encontrados |

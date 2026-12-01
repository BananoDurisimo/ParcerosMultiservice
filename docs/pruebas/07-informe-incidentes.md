# Informe de incidentes de prueba · IEEE 829

Cada evento inesperado de una ejecución se registra aquí y, desde ahora, también como
GitHub Issue con la plantilla «Incidente de prueba» (`.github/ISSUE_TEMPLATE/incidente.md`).

**Severidad:** Crítica (impide usar el sistema o pierde datos) · Alta (falla una regla de
negocio o de seguridad) · Media (falla con alternativa) · Baja (calidad interna, sin efecto visible).

## Resumen

| ID | Título | Severidad | Característica ISO/IEC 25010 | Estado |
|---|---|---|---|---|
| INC-01 | Conflicto de integración en la pestaña Ventas | Alta | Adecuación funcional | Cerrado |
| INC-02 | Código muerto detectado por ESLint | Baja | Mantenibilidad | Cerrado |
| INC-03 | Dependencias incompletas en `useCallback` | Media | Fiabilidad | Cerrado |
| INC-04 | Política de contraseñas débil y sin límite de bcrypt | Alta | Seguridad | Cerrado |
| INC-05 | Una conexión inactiva caída detiene la API | Alta | Fiabilidad | Cerrado |
| INC-06 | Sin forma de monitorear la disponibilidad de la base | Media | Fiabilidad | Cerrado |
| INC-07 | `puede()`/`tiene()` aceptan nombres heredados del prototipo | Media | Seguridad | Cerrado |
| INC-08 | Comentario de CORS contrario al comportamiento | Baja | Mantenibilidad | Cerrado |
| INC-09 | El cierre del servidor no esperaba las peticiones en curso | Media | Fiabilidad | Cerrado |
| INC-10 | Reglas de negocio sin ejecutar por falta de PostgreSQL local | Alta | Fiabilidad · madurez | Abierto |
| INC-11 | CP-BE-19 esperaba 404 donde la API responde 401 | Baja | — (defecto del caso) | Cerrado |

## Detalle

### INC-01 · Conflicto de integración en la pestaña Ventas
- **Ejecución:** RP-01. **Ítem:** `Frontend/src/presentation/pages/ventas/Pedidos.jsx`.
- **Esperado:** integrar `develop` sin perder cambios. **Obtenido:** conflicto: la rama
  retiraba los KPI y agregaba el filtro de cliente con buscador; `develop` cambiaba la
  definición de venta (`calc_vendido`, desde el primer abono) y los filtros de estado.
- **Resolución:** se conservan ambas intenciones: sin KPI, filtro con buscador, venta
  desde el primer abono y filtro con los cuatro estados.

### INC-02 · Código muerto detectado por ESLint
- **Ejecución:** RP-03. **Obtenido:** imports sin uso (`ESTADOS_PEDIDO`, `toISO` en
  `DataContext.jsx`), variable `insumos` en `DetalleRegistro.jsx`, parámetro `actual` en
  `Abonos.jsx`, expresión regular con caracteres de control sin justificar en `exportar.js`.
- **Resolución:** se retiró el código muerto; la expresión regular se documentó (es
  intencional: XML no admite caracteres de control).

### INC-03 · Dependencias incompletas en `useCallback`
- **Ejecución:** RP-03. **Obtenido:** `create` y `update` de `DataContext.jsx` usaban
  `cuerpo` sin declararlo como dependencia; `cuerpo` se recreaba en cada render.
- **Resolución:** `cuerpo` pasa a `useCallback([sid])` y se declara en ambas dependencias.

### INC-04 · Política de contraseñas débil y sin límite de bcrypt
- **Ejecución:** revisión de seguridad. **Obtenido:** mínimo de 6 caracteres; sin
  máximo, aunque bcrypt ignora lo que pasa de 72 bytes (dos claves distintas podían ser
  equivalentes).
- **Resolución:** mínimo 8 caracteres y máximo 72 bytes en el servidor
  (`auth.validator.js`) y en los formularios (Mi cuenta, Recuperar, Usuarios). El login
  ya no exige longitud, para que las claves anteriores sigan sirviendo. Caso CP-BE-04.

### INC-05 · Una conexión inactiva caída detiene la API
- **Ejecución:** revisión de fiabilidad. **Obtenido:** el `Pool` de `pg` no tenía manejador
  de `'error'`; un reinicio de PostgreSQL con conexiones inactivas termina el proceso.
- **Resolución:** `pool.on('error')` registra y descarta la conexión
  (`config/db.js`); se registran las promesas rechazadas sin manejar (`server.js`). CP-MAN-12.

### INC-06 · Sin forma de monitorear la disponibilidad de la base
- **Obtenido:** `/api/health` responde 200 aunque la base no esté disponible.
- **Resolución:** nuevo `GET /api/health/bd` (200 o 503). Caso CP-BE-21.

### INC-07 · `puede()`/`tiene()` aceptan nombres heredados del prototipo
- **Obtenido:** `tiene()` usaba `in`, que es verdadero para `constructor`; `puede()` lanzaba
  `TypeError` con ese nombre. Hoy los módulos vienen del modelo y no del usuario, así que
  no era explotable, pero sí un defecto latente.
- **Resolución:** se usan solo claves propias (`Object.hasOwn`). Caso CP-BE-25.

### INC-08 · Comentario de CORS contrario al comportamiento
- **Obtenido:** `config/env.js` decía «Sin valor se permite todo», pero desde PR #31 el
  valor por defecto es cerrado.
- **Resolución:** comentario corregido.

### INC-09 · El cierre del servidor no esperaba las peticiones en curso
- **Obtenido:** ante `SIGTERM` se cerraba el pool sin esperar a `server.close()`; una
  petición en curso podía perder su conexión a la base.
- **Resolución:** cierre ordenado: primero el servidor, luego el pool, con un límite de 10 s.

### INC-10 · Reglas de negocio sin ejecutar por falta de PostgreSQL local
- **Ejecución:** RP-06, RP-09. **Obtenido:** CP-BE-10 a 15 aparecen como omitidos.
- **Impacto:** los cambios de esta entrega no tocan las reglas de negocio de la base, pero
  la regresión de esas reglas queda sin evidencia en este ciclo.
- **Acción:** ejecutar PR-02 en un equipo con PostgreSQL antes del merge a `develop`.
  Riesgo R-02.

### INC-11 · CP-BE-19 esperaba 404 donde la API responde 401
- **Ejecución:** RP-05. **Obtenido:** `GET /api/no-existe` sin sesión responde 401.
- **Análisis:** comportamiento correcto (no permite enumerar rutas sin sesión); el defecto
  estaba en el caso. **Resolución:** el caso verifica 404 fuera de `/api` y 401 dentro.

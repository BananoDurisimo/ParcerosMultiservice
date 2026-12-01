# Historial de cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y
versionado semántico. Cada versión es una **línea base** de configuración (CMMI CM):
al publicarla se etiqueta en Git (`git tag vX.Y.Z`) y se registra su informe de
transmisión en `docs/pruebas/05-informe-transmision-items.md`.

## [Sin publicar]

### Agregado
- Documentación de calidad, pruebas y procesos en `docs/`: evaluación ISO/IEC 25010,
  los ocho documentos IEEE 829, áreas de proceso CMMI, riesgos, métricas y matriz de
  trazabilidad de requisitos.
- `CONTRIBUTING.md`, plantilla de Pull Request y plantillas de Issue (incidente de prueba
  y requisito).
- Puerta de calidad `node scripts/verificar.mjs` (lint, pruebas y compilación).
- ESLint en Backend y Frontend (`npm run lint`) y cobertura (`npm run test:cobertura`).
- `GET /api/health/bd`: disponibilidad de PostgreSQL (200 o 503).
- 13 casos automáticos nuevos (CP-BE-16 a 25, CP-FE-13 a 15); todos los casos llevan
  su identificador del plan de pruebas.
- Workflow `ci.yml` (disparo manual mientras Actions siga bloqueado).

### Cambiado
- Contraseñas nuevas: mínimo 8 caracteres y máximo 72 bytes (límite de bcrypt). El
  inicio de sesión ya no exige longitud, así que las claves anteriores siguen sirviendo.
- Cierre ordenado de la API ante `SIGTERM`/`SIGINT`.
- Cotizaciones, Pedidos y Ventas sin tarjetas KPI; filtro de cliente con buscador.

### Corregido
- Una conexión inactiva caída de PostgreSQL ya no detiene la API.
- `puede()`/`tiene()` ignoran nombres heredados del prototipo.
- Código muerto y dependencias de `useCallback` incompletas en el frontend.

## [1.0.0] · 2026-11-26 · línea base inicial

Estado de `develop` en `d9e6536`, tras los Pull Request #1 a #31.

### Agregado
- Sitio público, sistema de gestión con roles, permisos y privilegios (PR #1, #3, #4).
- Conexión del frontend con la API REST y PostgreSQL (PR #5).
- Abonos libres, prendas defectuosas y categorías de insumo (PR #10, #11).
- Anulación de abonos con motivo (PR #16); catálogo de tallas XS a 6XL (PR #19).
- Recuperación de contraseña y avisos del pedido por correo (PR #21, #22).
- Órdenes de pedido, ventas por abono y reportes en Excel (PR #26).
- Datos de ejemplo de la empresa (PR #28); menú lateral animado (PR #29).

### Cambiado
- Separación en `Backend/` y `Frontend/` con encarpetado por capas (PR #23).
- Software declarado privativo con las licencias de terceros publicadas (PR #24).
- Retiro completo del módulo Movimientos (PR #28).

### Corregido
- Una compra recibida no vuelve a «en tránsito» (PR #15).
- Auditoría técnica: permisos y reglas de negocio validados en el servidor y la base (PR #27).
- CORS cerrado por defecto cuando falta `FRONTEND_URL` (PR #31).

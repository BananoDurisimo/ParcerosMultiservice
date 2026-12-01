# Informe de transmisión de ítems de prueba · IEEE 829

Identifica qué versión se entrega a pruebas. Se agrega una entrada por cada entrega
(normalmente, cada Pull Request hacia `develop`).

## TI-2026-12-01

| Campo | Valor |
|---|---|
| Identificador | TI-2026-12-01 |
| Transmitido por | Equipo de Desarrollo VP |
| Fecha | 2026-12-01 |
| Rama | `feature/correcciones` (integra `develop` hasta `d9e6536`, PR BananoDurisimo/ParcerosMultiservice#31) |
| Ítems | API 1.0.0 (`Backend/`), Frontend 1.0.0 (`Frontend/`), migraciones 001–021 |
| Ubicación | Repositorio `BananoDurisimo/ParcerosMultiservice` |
| Estado | Listo para pruebas: integración resuelta, lint sin errores |
| Cambios respecto de la entrega anterior | Integración de `develop` (menú lateral, datos de la empresa, retiro de Movimientos, CORS cerrado, auditoría de reglas de negocio); retiro de los KPI de Cotizaciones, Pedidos y Ventas; política de contraseñas de 8 caracteres; `/api/health/bd`; manejo de errores del pool y cierre ordenado; ESLint; 13 casos automáticos nuevos (CP-BE-16 a 25, CP-FE-13 a 15) |
| Documentación | `docs/` completa (este conjunto IEEE 829, ISO/IEC 25010, CMMI) |
| Incidentes conocidos al entregar | INC-10 (abierto, de entorno) |
| Aprobación | |

<!-- Plantilla para la siguiente entrega:

## TI-AAAA-MM-DD

| Campo | Valor |
|---|---|
| Identificador | TI-AAAA-MM-DD |
| Transmitido por | |
| Fecha | |
| Rama y commit | |
| Ítems | |
| Estado | |
| Cambios respecto de la entrega anterior | |
| Incidentes conocidos al entregar | |
| Aprobación | |
-->

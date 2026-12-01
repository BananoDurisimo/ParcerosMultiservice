# Medición y análisis · CMMI MA

Cada indicador responde a un objetivo de calidad (ISO/IEC 25010) y tiene una fuente
reproducible. Se mide al cierre de cada ciclo de pruebas y se anota en la tabla de
seguimiento.

## Indicadores

| ID | Indicador | Objetivo / característica | Fuente | Umbral |
|---|---|---|---|---|
| M-01 | Casos automáticos que pasan / ejecutados | Fiabilidad · madurez | `node scripts/verificar.mjs` | 100% |
| M-02 | Casos automáticos omitidos | Fiabilidad · madurez | Salida de `npm test` (Backend) | 0 antes del merge si se tocan reglas de negocio |
| M-03 | Cobertura de líneas en `Frontend/src/domain/` | Mantenibilidad · capacidad de ser probado | `npm run test:cobertura` (Frontend) | ≥ 95% (bloqueante) |
| M-04 | Cobertura de líneas del backend sin base de datos | Mantenibilidad · capacidad de ser probado | `npm run test:cobertura` (Backend) | ≥ 65% |
| M-05 | Errores y advertencias de ESLint | Mantenibilidad · analizabilidad | `npm run lint` | 0 |
| M-06 | Requisitos sin caso de prueba | Adecuación funcional · completitud | Matriz de trazabilidad | 0 |
| M-07 | Incidentes abiertos por severidad | Calidad del producto | Informe de incidentes / Issues | 0 Críticos y 0 Altos por defecto del producto |
| M-08 | Tamaño del paquete inicial (gzip) | Eficiencia · utilización de recursos | Salida de `npm run build` (`index-*.js`) | ≤ 100 kB |
| M-09 | PR fusionados sin revisión | CMMI PPQA / CM | Historial de GitHub | 0 |

## Seguimiento

| Fecha | M-01 | M-02 | M-03 | M-04 | M-05 | M-06 | M-07 | M-08 | Observación |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | 34/34 (100%) | 6 | 100% | 69,9% | 0 | 0 | 0 C · 1 A (INC-10, entorno) | 84,1 kB | Línea base tras la auditoría |

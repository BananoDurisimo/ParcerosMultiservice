# Informe resumen de pruebas · IEEE 829

## 1. Identificador

**IR-2026-12-01**, sobre el plan PP-PARCEROS-001 y la entrega TI-2026-12-01.

## 2. Resumen

Se integró `develop` en `feature/correcciones`, se evaluó el producto contra ISO/IEC
25010 y se corrigieron los incumplimientos. La puerta de calidad automática (PR-01)
pasa completa. Quedan pendientes la ejecución de las reglas de negocio contra
PostgreSQL (PR-02) y los casos manuales (PR-03), que requieren un equipo con base de datos.

## 3. Variaciones respecto del plan

- PR-02 no se ejecutó: no hay PostgreSQL en el equipo de la auditoría (INC-10).
- PR-03 no se ejecutó completo en este ciclo; se debe correr antes del merge a `develop`.

## 4. Evaluación de cobertura

| Alcance | Casos | Ejecutados | Pasan | Fallan | Omitidos |
|---|---|---|---|---|---|
| Backend automáticos | 25 | 19 | 19 | 0 | 6 (CP-BE-10 a 15) |
| Frontend automáticos | 15 | 15 | 15 | 0 | 0 |
| Manuales | 14 | 0 | — | — | 14 (pendientes de PR-03) |
| **Total** | **54** | **34** | **34** | **0** | **20** |

Cobertura de código (RP-08):

| Proyecto | Líneas | Ramas | Funciones | Nota |
|---|---|---|---|---|
| Backend (sin base de datos) | 69,9% | 87,4% | 37,6% | Los servicios que escriben en la base se cubren con PR-02 |
| Frontend · lógica (`domain`, `data/mappers`, `core/utils`) | 58,5% | 73,7% | 67,6% | `domain/` al 100% (umbral 95% cumplido) |

Trazabilidad: los 18 RF y 13 RNF tienen al menos un caso asignado
([`matriz-trazabilidad.md`](../requisitos/matriz-trazabilidad.md)).

## 5. Resumen de resultados

- 11 incidentes registrados: 10 cerrados, 1 abierto (INC-10, de entorno).
- Análisis estático: 0 errores y 0 advertencias en ambos proyectos.
- Compilación de producción correcta; paquete inicial de 84 kB gzip.

## 6. Evaluación

Los ítems de TI-2026-12-01 **cumplen** los criterios 1 y 4 de aprobación del plan
(puerta de calidad en verde, sin incidentes críticos o altos abiertos por defecto del
producto). Los criterios 2 y 3 quedan **condicionados** a ejecutar PR-02 y PR-03 antes
del merge a `develop`.

## 7. Resumen de actividades

| Actividad | Fecha |
|---|---|
| Integración de `develop` y resolución de conflictos | 2026-12-01 |
| Auditoría ISO/IEC 25010 y correcciones | 2026-12-01 |
| Nuevos casos automáticos (13) e identificadores en los existentes | 2026-12-01 |
| Documentación IEEE 829 y CMMI | 2026-12-01 |

## 8. Aprobaciones

| Rol | Nombre | Fecha | Firma |
|---|---|---|---|
| Líder de pruebas | | | |
| Líder del proyecto | | | |

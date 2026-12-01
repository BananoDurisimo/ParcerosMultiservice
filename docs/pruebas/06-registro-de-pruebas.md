# Registro de pruebas · IEEE 829

Bitácora cronológica de las ejecuciones. Una fila por ejecución; los fallos remiten a
su incidente.

**Entorno de referencia (RP-2026-12-01):** Windows 11 Home 10.0.26200 · Node.js 24.22.1 ·
npm del proyecto · sin PostgreSQL local · ítems de TI-2026-12-01.

| ID | Fecha | Proc. | Ítem / commit | Actividad | Resultado | Incidente |
|---|---|---|---|---|---|---|
| RP-01 | 2026-12-01 | — | integración de `develop` | `git pull origin develop` sobre `feature/correcciones` | Conflicto en `Pedidos.jsx` | INC-01 |
| RP-02 | 2026-12-01 | PR-01 | merge `a228007` | `npm test` y `vite build` tras resolver el conflicto | Backend 9 ✔ · 1 omitida; Frontend 12 ✔; compilación ✔ | — |
| RP-03 | 2026-12-01 | PR-01 | `a228007` + ESLint | Primer análisis estático | Backend 0 errores; Frontend 5 errores y 2 advertencias | INC-02, INC-03 |
| RP-04 | 2026-12-01 | PR-01 | auditoría | Lint tras las correcciones | 0 errores, 0 advertencias en ambos | — |
| RP-05 | 2026-12-01 | PR-01 | auditoría | Suite del backend con los casos nuevos | 18 ✔ · 1 ✖ (CP-BE-19) · 1 omitida | INC-11 |
| RP-06 | 2026-12-01 | PR-01 | auditoría | Repetición tras ajustar CP-BE-19 | Backend 19 ✔ · 0 ✖ · 1 omitida (CP-BE-10 a 15) | INC-10 |
| RP-07 | 2026-12-01 | PR-01 | auditoría | `node scripts/verificar.mjs` completo | 5/5 pasos PASA (lint ×2, pruebas ×2, build) | — |
| RP-08 | 2026-12-01 | PR-01 | auditoría | `npm run test:cobertura` en ambos | Backend 69,9% líneas · Frontend (lógica) 58,5% líneas, `domain/` 100% | — |
| RP-09 | 2026-12-01 | PR-02 | auditoría | Reglas de negocio contra PostgreSQL | **No ejecutado**: no hay PostgreSQL local | INC-10 |

<!-- Siguiente fila: | RP-10 | AAAA-MM-DD | PR-0x | rama/commit | actividad | resultado | INC-xx o — | -->

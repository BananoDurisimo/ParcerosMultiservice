# Plan de pruebas · IEEE 829

## 1. Identificador del plan

**PP-PARCEROS-001**, versión 1.0, 2026-12-01.

## 2. Introducción

Define el alcance, el enfoque, los recursos y el cronograma de las pruebas de
Parceros Multiservice: el sitio público, el sistema de gestión (React) y la API REST
(Node.js + PostgreSQL). Referencias:

- IEEE 829 (documentación de pruebas), ISO/IEC 25010 (modelo de calidad), CMMI-DEV
  (VER y VAL).
- [`../requisitos/matriz-trazabilidad.md`](../requisitos/matriz-trazabilidad.md): requisitos RF/RNF.
- [`../calidad/ISO-IEC-25010.md`](../calidad/ISO-IEC-25010.md): evaluación de calidad.

## 3. Ítems de prueba

| Ítem | Versión | Ubicación |
|---|---|---|
| API REST (`parceros-multiservice-api`) | 1.0.0 | `Backend/src/` |
| Esquema de base de datos y triggers | migraciones 001–021 | `Backend/src/models/migrations/` |
| Frontend (`parceros-multiservice-frontend`) | 1.0.0 | `Frontend/src/` |

La versión exacta de cada ejecución se registra en el informe de transmisión
([`05-informe-transmision-items.md`](05-informe-transmision-items.md)).

## 4. Características a probar

Todos los requisitos RF-01 a RF-18 y RNF-01 a RNF-13 de la matriz de trazabilidad,
agrupados en los diseños de prueba DP-01 a DP-06
([`02-especificacion-diseno.md`](02-especificacion-diseno.md)).

## 5. Características que no se prueban

| Característica | Motivo |
|---|---|
| Entrega real de correos por Brevo | Servicio externo; se prueba la plantilla (CP-BE-07 a 09), no el envío |
| Infraestructura de Render y GitHub Pages | Responsabilidad del proveedor; se verifica con `/api/health` tras el despliegue |
| Carga y estrés (cientos de usuarios simultáneos) | Uso interno de una sola empresa; riesgo R-06 |
| Componentes React con pruebas automáticas de interfaz | Se cubren con procedimientos manuales CP-MAN; riesgo R-03 |

## 6. Enfoque

| Nivel | Técnica | Herramienta | Quién |
|---|---|---|---|
| Análisis estático | Reglas recomendadas + hooks de React | ESLint 9 | Automático (PR-01) |
| Unitario | Caja blanca sobre reglas de negocio, validadores, utilidades y errores | `node --test`, Vitest | Automático (PR-01) |
| Integración | API real sobre HTTP (cabeceras, autenticación, CORS, errores) | `node --test` + `fetch` | Automático (PR-01) |
| Integración con base de datos | Reglas de negocio de extremo a extremo contra PostgreSQL local | `tests/negocio.test.js` | Automático (PR-02) |
| Sistema / aceptación | Caja negra por casos de uso, en navegador | Manual (CP-MAN) | QA del equipo (PR-03) |
| Regresión | Toda la suite automática en cada Pull Request | `node scripts/verificar.mjs` | Autor y revisor |

**Medición:** cobertura con `npm run test:cobertura` en ambos proyectos. Umbral
obligatorio: 95% de líneas y funciones en `Frontend/src/domain/`.

## 7. Criterios de aprobación y rechazo de ítems

Un ítem **pasa** cuando:

1. `node scripts/verificar.mjs` termina con «Todo pasa» (lint sin errores ni advertencias,
   pruebas en verde, compilación correcta).
2. Si el cambio toca abonos, estados de pedido, inventario o anulaciones,
   `tests/negocio.test.js` (CP-BE-10 a 15) corre **sin omitirse** y pasa.
3. Los casos manuales de los módulos afectados pasan.
4. No quedan incidentes abiertos de severidad Crítica o Alta.

Un ítem **falla** si cualquiera de las condiciones anteriores no se cumple.

## 8. Criterios de suspensión y reanudación

- **Suspender** si la compilación falla, si la API no arranca (`/api/health` no
  responde) o si un incidente Crítico impide continuar con los casos que dependen de él.
- **Reanudar** cuando el incidente está corregido y la verificación PR-01 vuelve a
  pasar; se repiten todos los casos del diseño afectado.

## 9. Entregables de prueba

Este plan y los documentos 02 a 08 de esta carpeta; los scripts de prueba en
`Backend/tests/` y `Frontend/test/`; los informes de cobertura (`coverage/`, no
versionados); los incidentes en GitHub Issues (plantilla «Incidente de prueba»).

## 10. Tareas de prueba

| Tarea | Depende de | Responsable |
|---|---|---|
| Mantener la matriz de trazabilidad | Requisito nuevo o cambiado | Autor del PR |
| Escribir o ajustar los casos automáticos | Cambio de código | Autor del PR |
| Ejecutar PR-01 (y PR-02 si aplica) | Código listo | Autor del PR |
| Revisar el PR con la lista de verificación | PR abierto | Revisor |
| Ejecutar PR-03 (manual) antes de una entrega | Merge a `develop` | QA del equipo |
| Registrar resultados e incidentes | Cada ejecución | Quien ejecuta |
| Emitir el informe resumen | Fin del ciclo | Líder de pruebas |

## 11. Necesidades del entorno

| Elemento | Requisito |
|---|---|
| Node.js | 20 o superior (probado con 24.22.1) |
| PostgreSQL | 14 o superior, base **local** `parceros_test` migrada y con semilla (solo PR-02) |
| Navegadores | Chrome, Edge y Firefox recientes; Chrome móvil (o emulación a 375 px) |
| Variables | `JWT_SECRET` ≥ 32 caracteres; `TEST_DATABASE_URL` para PR-02 |
| Datos | Semilla (`npm run seed`) y migración 021 (usuarios por rol) |

## 12. Responsabilidades

| Rol | Responsabilidad |
|---|---|
| Autor del cambio | Pruebas automáticas, PR-01, trazabilidad |
| Revisor | Aprobar el PR solo con la puerta de calidad en verde |
| QA del equipo | Casos manuales, registro e incidentes |
| Líder de pruebas | Este plan, el informe resumen y el seguimiento de riesgos |

## 13. Personal y capacitación

Equipo de Desarrollo VP (proyecto formativo SENA). Capacitación requerida: Node
test runner, Vitest, ESLint y este conjunto de documentos IEEE 829
(lectura de `docs/README.md`).

## 14. Cronograma

| Momento | Pruebas |
|---|---|
| Cada commit (local) | `npm test` del proyecto tocado |
| Cada Pull Request | PR-01; PR-02 si toca reglas de negocio |
| Antes de cada entrega a `develop` | PR-03 sobre los módulos afectados |
| Fin de cada trimestre académico | Regresión completa (PR-01, PR-02, PR-03) e informe resumen |

## 15. Riesgos y contingencias

Ver [`../procesos/riesgos.md`](../procesos/riesgos.md). Los que afectan a las pruebas:
R-01 (GitHub Actions bloqueado: la verificación es local), R-02 (`negocio.test.js` se
omite sin base local) y R-03 (sin pruebas automáticas de interfaz).

## 16. Aprobaciones

| Rol | Nombre | Fecha | Firma |
|---|---|---|---|
| Líder de pruebas | | | |
| Líder del proyecto | | | |
| Instructor SENA | | | |

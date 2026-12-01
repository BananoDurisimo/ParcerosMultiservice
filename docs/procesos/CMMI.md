# Procesos del proyecto · CMMI-DEV

**Objetivo de madurez:** nivel 2 (Gestionado) completo, más las áreas de ingeniería del
nivel 3 (Definido) que el equipo ya practica. Representación por etapas, CMMI-DEV v1.3
(los nombres entre paréntesis son las áreas de práctica de CMMI v2.0).

## Nivel 2 · Gestionado

| Área de proceso | Práctica en el proyecto | Evidencia | Estado |
|---|---|---|---|
| **REQM** · Gestión de requisitos (Requirements Development and Management) | Requisitos RF/RNF con identificador; trazabilidad bidireccional requisito ↔ código ↔ caso de prueba; los cambios entran por Issue con la plantilla «Requisito» y se reflejan en la matriz dentro del mismo PR | [`../requisitos/matriz-trazabilidad.md`](../requisitos/matriz-trazabilidad.md), `.github/ISSUE_TEMPLATE/requisito.md` | Cumple |
| **PP** · Planificación del proyecto (Planning) | Plan de pruebas con tareas, responsables y cronograma; riesgos identificados | [`../pruebas/01-plan-de-pruebas.md`](../pruebas/01-plan-de-pruebas.md), [`riesgos.md`](riesgos.md) | Cumple |
| **PMC** · Monitoreo y control (Monitor and Control) | Métricas revisadas al cierre de cada ciclo; incidentes con estado hasta su cierre | [`metricas.md`](metricas.md), [`../pruebas/07-informe-incidentes.md`](../pruebas/07-informe-incidentes.md) | Cumple |
| **SAM** · Gestión de acuerdos con proveedores (Supplier Agreement Management) | No hay desarrollo subcontratado. Servicios de terceros (Render, GitHub Pages, Brevo) en sus términos estándar; licencias de dependencias publicadas | `Frontend/src/core/constants/licencias.js` | No aplica |
| **MA** · Medición y análisis (Managing Performance and Measurement) | Indicadores definidos con fuente, frecuencia y umbral | [`metricas.md`](metricas.md) | Cumple |
| **PPQA** · Aseguramiento de la calidad del proceso y del producto (Process Quality Assurance) | Revisión obligatoria de PR con lista de verificación; puerta de calidad automática; auditorías registradas | `.github/pull_request_template.md`, `scripts/verificar.mjs`, [`../calidad/ISO-IEC-25010.md`](../calidad/ISO-IEC-25010.md) | Cumple |
| **CM** · Gestión de configuración (Configuration Management) | Git con ramas `feature/*`, `fix/*`, `docs/*` hacia `develop`; Conventional Commits; PR con revisión; línea base por versión en el CHANGELOG; migraciones de base versionadas y numeradas; dependencias fijadas con `package-lock.json` | [`../../CONTRIBUTING.md`](../../CONTRIBUTING.md), [`../../CHANGELOG.md`](../../CHANGELOG.md), `Backend/src/models/migrations/` | Cumple |

## Nivel 3 · Definido (áreas de ingeniería)

| Área de proceso | Práctica en el proyecto | Evidencia | Estado |
|---|---|---|---|
| **RD** · Desarrollo de requisitos | Requisitos derivados de los casos de uso del negocio; reglas de negocio explícitas en el README | `README.md` · Seguridad y reglas; `scripts/casos_uso/` | Cumple |
| **TS** · Solución técnica | Arquitectura por capas documentada; decisiones registradas en los comentarios de cada módulo y en los PR | `README.md` · Estructura por capas | Cumple |
| **PI** · Integración del producto | Integración continua local: PR hacia `develop`, verificación previa, despliegue automático desde `develop` | `CONTRIBUTING.md`, `Frontend/scripts/hooks/pre-push` | Cumple |
| **VER** · Verificación | Revisión por pares; análisis estático; pruebas unitarias y de integración; IEEE 829 completo | `docs/pruebas/`, `eslint.config.js` | Cumple |
| **VAL** · Validación | Casos manuales de aceptación por rol (CP-MAN) sobre el sistema en el navegador | [`../pruebas/03-especificacion-casos.md`](../pruebas/03-especificacion-casos.md) | Cumple con observación ¹ |
| **RSKM** · Gestión de riesgos | Registro con probabilidad, impacto, mitigación y responsable | [`riesgos.md`](riesgos.md) | Cumple |
| **DAR** · Análisis de decisiones y resolución | Alternativas evaluadas y justificadas en los PR y README (p. ej. despliegue por hook en lugar de Actions, datos en PostgreSQL) | `README.md` · Despliegue | Cumple |
| OPF, OPD, OT, IPM | Procesos organizacionales: fuera del alcance de un equipo de proyecto formativo | — | No aplica |

¹ El procedimiento existe; su ejecución completa queda pendiente para este ciclo (INC-10, R-02).

## Ciclo de trabajo definido

```
Issue (requisito o incidente)
  → rama desde develop (feature/*, fix/*, docs/*)
  → código + pruebas con identificador + matriz de trazabilidad
  → node scripts/verificar.mjs  (PR-01; PR-02 si toca reglas de negocio)
  → Pull Request con la plantilla (lista de verificación PPQA)
  → revisión de un compañero y aprobación
  → merge a develop  → despliegue (Render + GitHub Pages)
  → registro de pruebas + CHANGELOG
```

## Control del documento

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0 | 2026-12-01 | Definición de los procesos y evaluación inicial |

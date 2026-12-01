# Documentación de calidad, pruebas y procesos

Parceros Multiservice se evalúa contra tres referentes. Cada uno tiene su carpeta y
todos se enlazan entre sí por identificadores (`RF-xx`, `RNF-xx`, `CP-xx`, `INC-xx`).

| Referente | Qué es | Dónde está |
|---|---|---|
| **ISO/IEC 25010** (norma) | Modelo de calidad del producto de software | [`calidad/ISO-IEC-25010.md`](calidad/ISO-IEC-25010.md) |
| **IEEE 829** (estándar) | Documentación de pruebas de software | [`pruebas/`](pruebas/) (8 documentos) |
| **CMMI-DEV** (modelo) | Madurez de los procesos de desarrollo | [`procesos/CMMI.md`](procesos/CMMI.md) |

## Mapa de documentos

```
docs/
├─ README.md                               este índice
├─ calidad/
│  └─ ISO-IEC-25010.md                     evaluación por característica y subcaracterística
├─ requisitos/
│  └─ matriz-trazabilidad.md               requisito → módulo → código → caso de prueba
├─ pruebas/                                IEEE 829
│  ├─ 01-plan-de-pruebas.md                Plan de pruebas (Test Plan)
│  ├─ 02-especificacion-diseno.md          Especificación del diseño de pruebas
│  ├─ 03-especificacion-casos.md           Especificación de casos de prueba
│  ├─ 04-especificacion-procedimientos.md  Especificación de procedimientos de prueba
│  ├─ 05-informe-transmision-items.md      Informe de transmisión de ítems
│  ├─ 06-registro-de-pruebas.md            Registro (log) de pruebas
│  ├─ 07-informe-incidentes.md             Informe de incidentes
│  └─ 08-informe-resumen.md                Informe resumen de pruebas
└─ procesos/                               CMMI
   ├─ CMMI.md                              áreas de proceso y evidencias
   ├─ riesgos.md                           registro de riesgos (RSKM)
   └─ metricas.md                          medición y análisis (MA)
```

Documentos de proceso en la raíz del repositorio:

- [`CONTRIBUTING.md`](../CONTRIBUTING.md): flujo de ramas, commits, revisión y puerta de calidad.
- [`CHANGELOG.md`](../CHANGELOG.md): historial de versiones (línea base de configuración).
- [`.github/pull_request_template.md`](../.github/pull_request_template.md) y
  [`.github/ISSUE_TEMPLATE/`](../.github/ISSUE_TEMPLATE/): plantillas de revisión, incidentes y requisitos.

## Verificación en un comando

```bash
node scripts/verificar.mjs
```

Ejecuta ESLint, las pruebas de backend y frontend y la compilación de producción, y
termina con un resumen PASA/FALLA. Es el procedimiento **PR-01** del plan de pruebas.

## Control del documento

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0 | 2026-12-01 | Creación: auditoría de cumplimiento ISO/IEC 25010, IEEE 829 y CMMI |

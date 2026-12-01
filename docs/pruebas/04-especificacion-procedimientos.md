# Especificación de procedimientos de prueba · IEEE 829

## PR-01 · Verificación automática (puerta de calidad)

- **Propósito:** ejecutar el análisis estático, todas las pruebas automáticas sin base de
  datos y la compilación. Obligatorio en cada Pull Request.
- **Casos:** CP-BE-01 a 09, CP-BE-16 a 25, CP-FE-01 a 15; RNF-10, RNF-11, RNF-13.
- **Requisitos:** Node ≥ 20; `npm install` en `Backend/` y en `Frontend/`.

| Paso | Acción |
|---|---|
| 1. Preparar | `git pull` de la rama; `npm install` en ambos proyectos si cambió algún `package-lock.json` |
| 2. Iniciar | Desde la raíz: `node scripts/verificar.mjs` |
| 3. Medir | Opcional: `npm run test:cobertura` en cada proyecto (informe en `coverage/`) |
| 4. Verificar | El resumen final dice «Todo pasa» y el código de salida es 0 |
| 5. Registrar | Anotar fecha, commit y resultado en [`06-registro-de-pruebas.md`](06-registro-de-pruebas.md) |
| 6. Contingencia | Si un paso falla: no abrir ni aprobar el PR; registrar el incidente en GitHub Issues (plantilla «Incidente de prueba») y en [`07-informe-incidentes.md`](07-informe-incidentes.md) |

## PR-02 · Reglas de negocio contra PostgreSQL

- **Propósito:** ejecutar CP-BE-10 a 15 de extremo a extremo. Obligatorio si el cambio toca
  abonos, estados de pedido, inventario, anulaciones, permisos o migraciones.
- **Requisitos:** PostgreSQL local. La prueba se niega a correr contra un servidor remoto.

| Paso | Acción (en `Backend/`) |
|---|---|
| 1. Preparar | `createdb parceros_test` |
| 2. Migrar | `TEST_DATABASE_URL=postgresql://postgres@127.0.0.1:5432/parceros_test npm run migrate` |
| 3. Sembrar | `TEST_DATABASE_URL=… npm run seed` |
| 4. Ejecutar | `TEST_DATABASE_URL=… npm run test:negocio` |
| 5. Verificar | Ninguna línea dice `﹣ reglas de negocio` (omitida); todas las subpruebas en ✔ |
| 6. Registrar | Igual que PR-01 |

## PR-03 · Pruebas manuales de sistema y aceptación

- **Propósito:** ejecutar CP-MAN-01 a 14 en el navegador antes de cada entrega.
- **Requisitos:** API local con la semilla (o la publicada en Render, solo en lectura) y
  frontend con `npm run dev`.

| Paso | Acción |
|---|---|
| 1. Preparar | Levantar la API (`Backend/`: `npm run dev`) y el frontend (`Frontend/`: `npm run dev`); abrir `http://localhost:5173` |
| 2. Ejecutar | Seguir los pasos de cada caso CP-MAN de [`03-especificacion-casos.md`](03-especificacion-casos.md), en orden de prioridad (A primero) |
| 3. Medir | Por caso: Pasa / Falla / Bloqueado, con captura de pantalla si falla |
| 4. Suspender | Si un caso A falla y bloquea a los siguientes del mismo diseño (criterio 8 del plan) |
| 5. Restaurar | Anular o inactivar los registros de prueba creados; nunca usar la base de Render para escribir |
| 6. Registrar | Resultados en el registro de pruebas; fallos en el informe de incidentes |

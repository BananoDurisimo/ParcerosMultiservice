# Guía de contribución

Proceso de trabajo del equipo (CMMI nivel 2: CM, PPQA, REQM). Aplica a todo cambio
de código, base de datos o documentación.

## 1. Partir de un Issue

Todo cambio nace de un Issue con su plantilla:

- **Requisito** (`requisito.md`): funcionalidad nueva o cambio de una existente. Se le
  asigna un ID `RF-xx` o `RNF-xx` en la [matriz de trazabilidad](docs/requisitos/matriz-trazabilidad.md).
- **Incidente de prueba** (`incidente.md`): un defecto (IEEE 829). Se le asigna `INC-xx`.

## 2. Ramas

`develop` es la rama de integración y de despliegue: **nunca** se hace commit directo en ella.

| Prefijo | Uso | Ejemplo |
|---|---|---|
| `feat/` | Funcionalidad nueva | `feat/catalogo-tallas` |
| `fix/` | Corrección de un incidente | `fix/cors-por-defecto` |
| `docs/` | Solo documentación | `docs/pruebas-negocio` |
| `refactor/` | Cambio interno sin cambio de comportamiento | `refactor/separar-frontend-backend` |
| `feature/` | Rama de trabajo continuo de un integrante | `feature/correcciones` |

```bash
git checkout develop && git pull
git checkout -b feat/nombre-corto
```

## 3. Commits

[Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/) en español:
`tipo: descripción en minúsculas`. Tipos: `feat`, `fix`, `docs`, `refactor`, `test`,
`perf`, `chore`. Un commit = un cambio coherente.

```
fix: cerrar CORS por defecto cuando falta FRONTEND_URL
```

## 4. Antes de abrir el Pull Request

1. Pruebas: todo cambio de lógica agrega o ajusta casos con su identificador
   (`CP-BE-xx`, `CP-FE-xx`) y los anota en
   [`docs/pruebas/03-especificacion-casos.md`](docs/pruebas/03-especificacion-casos.md).
2. Trazabilidad: si cambia un requisito, actualizar la matriz.
3. Base de datos: los cambios de esquema van en una migración nueva y numerada
   (`Backend/src/models/migrations/0NN_descripcion.sql`); nunca se edita una migración ya publicada.
4. **Puerta de calidad** (procedimiento PR-01), desde la raíz:

   ```bash
   node scripts/verificar.mjs
   ```

   Debe terminar en «Todo pasa». Si el cambio toca abonos, estados del pedido,
   inventario, anulaciones, permisos o migraciones, correr también PR-02
   (`npm run test:negocio` con `TEST_DATABASE_URL` local) y confirmar que **no** sale omitida.
5. Agregar la entrada en `CHANGELOG.md` bajo «Sin publicar».

## 5. Pull Request y revisión

- Siempre hacia `develop`, con la plantilla completa.
- Al menos **un compañero** revisa y aprueba; nadie fusiona su propio PR sin revisión.
- El revisor verifica la lista de la plantilla y no aprueba con la puerta de calidad en rojo.
- Preferir *Squash and merge* para ramas con commits de trabajo.

## 6. Después del merge

- La API se despliega sola en Render y el sitio con el hook `pre-push` (ver `README.md`).
- Comprobar `GET /api/health` y `GET /api/health/bd` en producción.
- Anotar la ejecución en [`docs/pruebas/06-registro-de-pruebas.md`](docs/pruebas/06-registro-de-pruebas.md).

## 7. Versiones (línea base)

Al cerrar una entrega: mover «Sin publicar» del `CHANGELOG.md` a una versión nueva,
registrar el informe de transmisión y etiquetar:

```bash
git tag -a v1.1.0 -m "Entrega 1.1.0"
git push origin v1.1.0
```

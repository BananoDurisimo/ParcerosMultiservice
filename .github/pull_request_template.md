## Qué cambia y por qué

<!-- Resumen del cambio. Enlazar el Issue: "Cierra #NN". -->

**Requisitos / incidentes:** <!-- RF-xx, RNF-xx, INC-xx -->

## Cómo se probó

<!-- Casos ejecutados (CP-BE-xx, CP-FE-xx, CP-MAN-xx) y resultado. -->

## Lista de verificación (CMMI PPQA · IEEE 829)

- [ ] `node scripts/verificar.mjs` termina en «Todo pasa» (lint, pruebas y compilación)
- [ ] Si toca abonos, estados del pedido, inventario, anulaciones, permisos o migraciones:
      `npm run test:negocio` con base local, **sin** omitirse
- [ ] Pruebas nuevas o ajustadas con su identificador, anotadas en `docs/pruebas/03-especificacion-casos.md`
- [ ] Matriz de trazabilidad actualizada si cambió un requisito
- [ ] Cambios de esquema en una migración nueva (ninguna migración publicada fue editada)
- [ ] Sin secretos ni datos personales reales en el código
- [ ] Entrada en `CHANGELOG.md` bajo «Sin publicar»
- [ ] README o `docs/` actualizados si cambió el comportamiento o la configuración

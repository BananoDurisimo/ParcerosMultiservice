# Registro de riesgos · CMMI RSKM

Probabilidad (P) e impacto (I) de 1 (bajo) a 3 (alto); exposición = P × I. Se revisa
al cierre de cada ciclo de pruebas.

| ID | Riesgo | P | I | Exp. | Mitigación | Contingencia | Responsable | Estado |
|---|---|---|---|---|---|---|---|---|
| R-01 | GitHub Actions bloqueado por facturación: no hay CI en el servidor | 3 | 2 | 6 | `node scripts/verificar.mjs` obligatorio antes del PR; workflow `ci.yml` listo en disparo manual | Reactivar el disparador `pull_request` de `ci.yml` cuando Actions vuelva | Líder del proyecto | Abierto |
| R-02 | Las reglas de negocio (CP-BE-10 a 15) se omiten sin PostgreSQL local y un verde parcial se toma por completo | 2 | 3 | 6 | El resumen de `npm test` muestra la prueba omitida; PR-02 obligatorio si el cambio toca reglas de negocio; casilla en la plantilla del PR | Ejecutar PR-02 en otro equipo antes del merge | Autor del PR | Abierto |
| R-03 | Sin pruebas automáticas de interfaz: regresiones visuales | 2 | 2 | 4 | Casos manuales CP-MAN en cada entrega; la lógica vive en `domain/` (100% cubierta) | Agregar Testing Library para los componentes críticos | Líder de pruebas | Abierto |
| R-04 | El bloqueo de intentos de login vive en memoria: no se comparte entre instancias y se pierde al reiniciar | 1 | 2 | 2 | Render corre una sola instancia | Llevar el contador a PostgreSQL si se escala | Backend | Aceptado |
| R-05 | Sin auditoría formal WCAG 2.1 AA | 2 | 2 | 4 | CP-MAN-14 (teclado, contraste, movimiento reducido) | Auditoría con Lighthouse/axe antes de la entrega final | Frontend | Abierto |
| R-06 | Sin pruebas de carga | 1 | 2 | 2 | Uso interno de una sola empresa; índices de la migración 020 | Prueba de carga básica si crece el número de usuarios | Backend | Aceptado |
| R-07 | Adjuntos en columnas `TEXT` (data URL) aumentan el tamaño de la base | 2 | 2 | 4 | Límite de 5 MB y descarga bajo demanda | Migrar a un servicio de archivos (pendiente del Backend/README) | Backend | Abierto |
| R-08 | La primera petición a Render tras inactividad tarda (arranque en frío) | 3 | 1 | 3 | Splash de carga en el frontend; `/api/health` para despertar el servicio | Plan de pago de Render sin suspensión | Líder del proyecto | Aceptado |

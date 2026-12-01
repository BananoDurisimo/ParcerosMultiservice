# Especificación del diseño de pruebas · IEEE 829

Cada diseño agrupa las características que se prueban juntas, el enfoque que
refina el plan ([`01-plan-de-pruebas.md`](01-plan-de-pruebas.md)) y los casos que lo
componen.

## DP-01 · Autenticación y sesión

- **Características:** RF-01, RF-02, RF-03, RNF-02, RNF-03.
- **Enfoque:** particiones de equivalencia y valores límite sobre la contraseña (7, 8,
  72 y 73 bytes; caracteres multibyte); tokens válidos, alterados, sin firma y
  ausentes; intentos fallidos hasta el bloqueo.
- **Casos:** CP-BE-04, CP-BE-15, CP-BE-17, CP-BE-18, CP-MAN-01, CP-MAN-02, CP-MAN-03.
- **Criterio de aprobación:** todos los casos pasan; ninguna respuesta revela si un
  correo está registrado.

## DP-02 · Autorización por rol

- **Características:** RF-04, RF-05, RNF-01.
- **Enfoque:** tabla de decisión rol × módulo × acción (Agregar, Editar, Cambiar
  estado, Anular, Eliminar); prueba negativa con nombres heredados del prototipo.
- **Casos:** CP-BE-06, CP-BE-14, CP-BE-25, CP-MAN-04.
- **Criterio de aprobación:** el servidor rechaza con 403 toda acción sin privilegio,
  aunque la interfaz la permita.

## DP-03 · Reglas de negocio de ventas e inventario

- **Características:** RF-06, RF-08, RF-09, RF-11, RF-12.
- **Enfoque:** transición de estados (cotización → en proceso → falta pago /
  completado → entregado); valores límite del abono (49,99% / 50% del total, saldo
  exacto); concurrencia (dos abonos a la vez).
- **Casos:** CP-BE-10, CP-BE-11, CP-BE-12, CP-FE-03 a CP-FE-09, CP-MAN-05 a CP-MAN-08.
- **Criterio de aprobación:** el inventario y el saldo cuadran después de cada transición.

## DP-04 · Datos, adjuntos y reportes

- **Características:** RF-13, RF-14, RF-15, RF-16, RF-18.
- **Enfoque:** tipos MIME permitidos y prohibidos, tamaño límite (5 MB); escape de HTML
  en correos; estructura del .xlsx; fechas límite de periodos (fin de mes, año).
- **Casos:** CP-BE-05, CP-BE-07, CP-BE-08, CP-BE-09, CP-BE-13, CP-FE-01, CP-FE-02,
  CP-FE-10 a CP-FE-15, CP-MAN-09, CP-MAN-10.

## DP-05 · Seguridad y fiabilidad de la API

- **Características:** RNF-04 a RNF-08.
- **Enfoque:** inspección de cabeceras; orígenes CORS permitidos y rechazados
  (incluido `localhost.evil.com`); errores de PostgreSQL por código; base no disponible.
- **Casos:** CP-BE-01, CP-BE-02, CP-BE-03, CP-BE-16, CP-BE-19 a CP-BE-23, CP-MAN-12.

## DP-06 · Interfaz, compatibilidad y mantenibilidad

- **Características:** RF-17, RNF-09 a RNF-13.
- **Enfoque:** revisión en 375 px y 1280 px, tema claro y oscuro, navegación con
  teclado; análisis estático y cobertura como pruebas de mantenibilidad.
- **Casos:** CP-MAN-11, CP-MAN-13, CP-MAN-14; procedimiento PR-01.

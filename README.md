# Parceros Multiservice

Sistema de gestión de **Parceros Multiservice** (proyecto formativo SENA). El
repositorio tiene dos partes:

| Carpeta | Qué es | Stack |
|---|---|---|
| `Frontend/` | Sitio público y sistema de gestión | React 18 + Vite + React Router |
| `Backend/` | API REST con auditoría y permisos por rol | Node.js + Express + PostgreSQL |

El frontend no usa librerías de UI ni de gráficos: el sistema de diseño (colores,
tipografía, iconografía, componentes y gráficos SVG) está hecho a mano según la guía
de estilos del equipo. La API está documentada en [`Backend/README.md`](Backend/README.md).

---

## Sitio publicado

- Frontend: **https://bananodurisimo.github.io/ParcerosMultiservice/**
- API: **https://parceros-multiservice-api.onrender.com** (Render; la primera
  petición tras un rato inactiva puede tardar en responder)

## Cómo ejecutarlo

Por defecto el frontend usa la API publicada en Render, así que basta con:

```bash
cd Frontend
npm install
npm run dev      # http://localhost:5173
```

Para trabajar contra una API local, levante `Backend/` (ver su README) y copie
`Frontend/.env.example` como `Frontend/.env`:

```
VITE_API_URL=http://localhost:3000
```

Otros comandos, dentro de `Frontend/`: `npm run build` (compila a `dist/`),
`npm run preview`, `npm test` (pruebas con Vitest) y `npm run deploy` (publica el
sitio, ver abajo). Las pruebas del backend se ejecutan con `npm test` dentro de
`Backend/`.

## Despliegue

**La rama de despliegue es `develop`**: todo lo que llega a `develop` se publica
solo, el frontend en GitHub Pages y la API en Render. `develop` es además la rama
por defecto del repositorio, así que los Pull Request apuntan a ella.

| Parte | Dónde vive | Cómo se publica desde `develop` |
|---|---|---|
| Frontend | GitHub Pages (rama `gh-pages`) | Hook `Frontend/scripts/hooks/pre-push` en cada push a `develop` |
| API | Render, servicio `parceros-multiservice-api` | Auto-deploy de Render al llegar un commit a `develop` (carpeta `Backend/`, campo *Root Directory* del servicio); `npm start` aplica las migraciones pendientes. Requiere `JWT_SECRET` de al menos 32 caracteres en las variables del servicio |

Flujo de trabajo: crear una rama desde `develop`, abrir el PR hacia `develop` y
hacer merge. Si el merge se hace en GitHub (no desde el equipo), el hook no corre:
la API se despliega igual, pero el sitio hay que publicarlo con `git pull` y
`npm run deploy` (en `Frontend/`) desde `develop`.

El sitio vive en GitHub Pages y se sirve desde el subdirectorio
`/ParcerosMultiservice/`, por eso `vite.config.js` fija `base` en la compilación
y el router usa ese mismo valor como `basename`. Como Pages no reescribe rutas,
el despliegue copia `index.html` a `404.html`: así recargar `/app/pedidos`
carga la aplicación en lugar de dar error.

Hay tres caminos, todos ya configurados:

| | Cuándo se usa | Qué hace |
|---|---|---|
| `Frontend/scripts/hooks/pre-push` | Automático, en cada push a `develop` | Publica desde tu equipo, enganchado al mismo push |
| `npm run deploy` (en `Frontend/`) | Manual, desde tu equipo | Compila y empuja `dist/` a la rama `gh-pages` |
| `.github/workflows/deploy.yml` | Manual, desde la pestaña Actions | Compila y publica con GitHub Actions |

El despliegue automático es un hook de Git, no un workflow: `npm install` en
`Frontend/` apunta `core.hooksPath` a `Frontend/scripts/hooks/` (script `prepare`), y desde ahí cada push a
`develop` compila y publica el sitio. Si la publicación falla, el push de `develop`
sigue su curso y basta con ejecutar `npm run deploy` después. Para saltarse el
hook en un push puntual: `git push --no-verify`.

Los equipos instalados antes de separar `Backend/` y `Frontend/` tienen
`core.hooksPath` en `scripts/hooks/`: ahí quedó un puente que reenvía cada push al
hook de `Frontend/scripts/hooks/`, así que no hace falta reinstalar nada.

> **Nota:** el workflow de Actions quedó en disparo manual porque la cuenta tiene
> Actions bloqueado por facturación: cada push dejaba un run fallido y su correo
> de error, sin publicar nada. Por eso el despliegue automático se hace con el
> hook. Cuando Actions vuelva a estar disponible, se puede devolver el disparador
> `push` del workflow, quitar el hook y cambiar Settings > Pages a "GitHub
> Actions" como origen, porque hoy Pages sirve la rama `gh-pages`.

## Acceso

Los datos viven en PostgreSQL, no en el frontend. El único usuario inicial lo crea
`npm run seed` en `Backend/`:

| Correo | Contraseña | Rol |
|---|---|---|
| admin@parceros.ni | Cambiar123! | Administrador |
| mgutierrez@parceros.ni · jlopez@parceros.ni | Cambiar123! | Vendedor (migración 021) |
| aruiz@parceros.ni | Cambiar123! | Producción (migración 021) |

Cambie la contraseña en el primer ingreso (Mi cuenta → Seguridad). Los demás roles
y usuarios se crean desde Configuración → Roles y Usuarios.

---

## Vistas incluidas

**Web**

| Ruta | Vista |
|---|---|
| `/` | Home (landing público: eslogan, carrusel, empresa, Instagram, FAQ, contacto y footer) |
| `/login` | Inicio de sesión |
| `/recuperar` | Recuperación de contraseña (y `?token=…` para restablecerla) |
| `/app` | Dashboard con KPIs y gráficos |
| `/app/roles` | Roles y permisos |
| `/app/usuarios` | Usuarios |
| `/app/insumos` | Insumos y control de existencias |
| `/app/proveedores` | Proveedores |
| `/app/compras` | Órdenes de pedido de insumos a proveedores (con número de factura) |
| `/app/categorias-producto` | Categorías de producto (tipo de prenda) |
| `/app/productos` | Productos base (prenda + talla + tela) con precio de venta y receta de insumos |
| `/app/clientes` | Clientes |
| `/app/pedidos` | Cotizaciones · Pedidos · Ventas (pestañas sobre el mismo registro) |
| `/app/abonos` | Abonos y saldos |
| `/app/cuenta` | Mi cuenta (perfil, seguridad, preferencias, actividad) |

**Mobile** — el layout es responsive; por debajo de 900px el sidebar se convierte en
drawer y aparece la barra inferior con los 5 accesos definidos en la guía:
Inicio, Órdenes, Abonos, Pedidos y Cuenta. Las tablas se transforman en listas.

---

## Funcionalidad implementada

- **Modo claro / oscuro** en todas las vistas (incluido el landing y el login).
  Se guarda en `localStorage`, respeta `prefers-color-scheme` y no parpadea al recargar.
  Se cambia desde la topbar, el sidebar o Cuenta → Preferencias.
- **Roles con permisos y privilegios**: cada rol tiene los módulos a los que entra
  (permisos) y las acciones que puede hacer en cada uno (privilegios: agregar, editar,
  ver detalle, cambiar estado, anular, eliminar, ver/descargar diseño o comprobante). Los
  botones de cada pantalla aparecen solo si el rol tiene el privilegio.
- **Registro, consulta, edición, cambio de estado y eliminación** en todos los módulos.
  Eliminar pide confirmación y se impide cuando otros registros dependen de la fila (un
  cliente con pedidos, un rol con usuarios…): en esos casos se inactiva, y las órdenes de
  pedido y los abonos además se pueden anular. Un registro anulado solo se consulta.
- **Llaves foráneas con buscador** en todos los formularios (cliente, proveedor, insumo,
  rol, pedido) y validación de todos los campos al confirmar.
- **Cotizaciones, pedidos y ventas** son el mismo registro: la cotización guarda insumos,
  descripción e imagen del diseño; el primer abono (50% o total) la pasa a pedido en
  proceso; al terminarlo queda en «falta pago» o «completado» según el saldo. Abonar es
  vender: desde su primer abono el registro aparece en Ventas, donde se cobra el saldo y se
  registra la entrega.
- **Estados editables desde el listado**: cada estado (y el rol del usuario o el método
  de pago del abono) se cambia directamente en la fila de la tabla o de la lista móvil,
  sin abrir el detalle ni el formulario. Componente `ui/EstadoCell.jsx`.
- **Validación de campos** con mensajes en línea (requeridos, correo, teléfono,
  numéricos, caracteres especiales) más notificación de error.
- **Notificaciones**: toasts de éxito / error / alerta / validación / información
  y campana en la topbar alimentada por el estado real (stock bajo, saldos pendientes,
  compras en tránsito).
- **Tablas** con búsqueda, filtros desplegables, ordenamiento por columna,
  paginación ("Mostrando 1-8 de 42 …") y estado vacío.
- **Dashboard según el rol**: el Administrador y el Gerente ven todo; el Vendedor solo los
  indicadores de ventas y el Almacenista solo los de compras. Indicadores y gráficos
  alimentados por los datos reales del `DataContext` y recalculados con el selector de
  periodo Hoy · Semana · Mes · Año:

  | # | Gráfico | Tipo | Qué muestra |
  |---|---|---|---|
  | 1 | Ventas / Compras | Línea de área con tooltip | Tendencia del periodo |
  | 2 | Pedidos por estado | Barras verticales | Carga de trabajo por etapa |
  | 3 | Compras por tipo de insumo | Dona | En qué se gasta el presupuesto |
  | 4 | Recaudo por método de pago | Dona | Cómo pagan los clientes |
  | 5 | Insumos con menores existencias | Barras horizontales con umbral | Riesgo de desabasto |

  Los KPI (ventas, compras, abonos por cobrar y pedidos activos) muestran su
  variación real contra el periodo anterior, no un porcentaje fijo. Todo está hecho
  a mano en SVG/CSS, sin librerías de gráficos.
- **Animaciones**: entrada de páginas y tarjetas escalonada, contador animado en los KPI,
  trazado progresivo de las líneas del gráfico, transiciones de modales, drawer, toasts,
  hover en filas y botones. Todo respeta `prefers-reduced-motion`.
- **Productos base y recetas**: un producto es una prenda en una talla y una tela
  (p. ej. «Jersey XL Drift») con su precio de venta y la receta de insumos de una unidad.
  En la cotización o el pedido se agregan productos (se cobra su precio) y el sistema
  calcula solo los insumos de la receta, que descuentan inventario sin cobrarse aparte;
  la personalización (estampados, colores…) se agrega como insumos con su precio.
- **Reporte en Excel por módulo** (cotizaciones, pedidos, ventas, abonos, insumos y
  órdenes de pedido; privilegio «Exportar»): «Exportar a Excel» descarga un libro con la
  hoja «Detalle» (encabezado, filtros de columna y totales) y la hoja «Resumen»
  (indicadores y agrupaciones). Usa lo que muestra la tabla (búsqueda y filtros aplicados)
  y se genera en el navegador, sin librerías (`core/utils/exportar.js`). La cotización se
  sigue descargando en PDF.
- **Trazabilidad del pedido** en línea de tiempo con los cinco estados de la ficha.

---

## Estructura por capas

El repositorio separa las dos aplicaciones en `Backend/` y `Frontend/`, cada una con
su `package.json`, sus pruebas y su README.

### Backend (`Backend/`)

```
Backend/
├─ src/
│  ├─ config/         Configuración global: variables de entorno (env.js), conexión
│  │                  a PostgreSQL (db.js), migraciones (migrate.js) y datos iniciales (seed.js)
│  ├─ controllers/    Manejo de las solicitudes (request/response) de cada ruta
│  ├─ services/       Lógica de negocio: sesión, lectura de datos, escritura de cada
│  │                  colección y envío de correos
│  ├─ models/         Modelo de cada colección (tabla, llave, campos, permisos) y el
│  │                  esquema de la base de datos en migrations/
│  ├─ routes/         Definición de los endpoints (/api/auth, /api/datos, /api/{coleccion})
│  ├─ middlewares/    Autenticación con JWT y permisos por rol
│  ├─ utils/          Utilidades y plantillas HTML de los correos
│  ├─ errors/         Error HTTP propio y traducción de los errores de PostgreSQL
│  ├─ validators/     Validación de los datos de entrada
│  ├─ app.js          Configuración de Express (CORS, JSON, rutas, errores)
│  └─ server.js       Punto de entrada del servidor
├─ tests/             Pruebas unitarias y de integración (node --test)
└─ .env.example · .gitignore · package.json · README.md
```

### Frontend (`Frontend/`)

```
Frontend/
├─ src/
│  ├─ core/                 Recursos compartidos por toda la aplicación
│  │  ├─ constants/         Catálogos (estados, colores), privilegios,
│  │  │                     menú (nav.js), países y datos de contacto
│  │  ├─ errors/            ErrorApi (error de la API con su campo)
│  │  ├─ network/           cliente.js: HTTP contra la API con el token de la sesión
│  │  ├─ themes/            globals.css: tokens de color claro / oscuro, tipografía y componentes
│  │  ├─ utils/             Formato (dinero, fechas, códigos), archivos adjuntos,
│  │  │                     reporte en Excel y PDF de la cotización
│  │  └─ widgets/           Componentes reutilizables: CrudPage, Icon, Logo, Splash,
│  │                        ui/ (DataTable, Modal, Form, EstadoCell…) y charts/ (SVG)
│  ├─ data/                 Capa de datos
│  │  ├─ datasources/       Remota (parcerosApi.js: endpoints) y local (sesionLocal.js: token)
│  │  ├─ models/            Llave de cada colección, tabla que le corresponde y estado vacío
│  │  ├─ repositories/      datosRepository y authRepository (fuente + mapeador)
│  │  └─ mappers/           adaptador.js: tablas de la BD ↔ colecciones del frontend
│  ├─ domain/               Reglas de negocio sin React
│  │  ├─ entities/ · repositories/ · exceptions/
│  │  └─ usecases/          Pedidos (consumo de inventario, líneas, totales), abonos
│  │                        (monto) y periodos del dashboard
│  ├─ presentation/         Capa de presentación
│  │  ├─ blocs/             Estado global: AuthContext, DataContext, ThemeContext,
│  │  │                     ToastContext, AppProviders y hooks
│  │  ├─ pages/             Una carpeta por macroproceso: home, auth, dashboard,
│  │  │                     configuracion, compras, productos y ventas
│  │  ├─ widgets/           Componentes de cada macroproceso y el layout (Sidebar, TopBar…)
│  │  ├─ routes/            AppRoutes (mapa de rutas)
│  │  └─ themes/
│  ├─ main.jsx              Punto de entrada de la aplicación
│  └─ app.jsx               Composición: proveedores + rutas + splash
├─ test/                    Pruebas (Vitest): data/, domain/, presentation/ y utils/
├─ assets/                  Imágenes y video (logo, fotos del landing)
├─ public/ · scripts/       Archivos públicos de Vite y scripts de publicación
└─ index.html · vite.config.js · jsconfig.json · package.json
```

**Reglas de dependencia:** `presentation` usa `domain`, `data` y `core`; `data` usa
`core`; `domain` solo usa constantes y utilidades de `core`; `core` no depende de las
demás capas (salvo `network`, que lee el token de la sesión local).

### Alias de importación

Para no encadenar `../../..`, cada capa tiene su alias (definidos en `vite.config.js`
y en `jsconfig.json` para el autocompletado del editor):

| Alias | Carpeta |
|---|---|
| `@core/…` · `@data/…` · `@domain/…` · `@presentation/…` | `src/core` · `src/data` · `src/domain` · `src/presentation` |
| `@assets/…` | `assets` |
| `@/…` | `src` |

```jsx
import DataTable from '@core/widgets/ui/DataTable.jsx';
import { totalLineas } from '@domain/usecases/pedidos.js';
```

### Relación con la API

`DataContext` es el único punto que toca los datos: carga todo con `GET /api/datos`
y crea, edita o elimina con `POST/PUT/DELETE /api/{coleccion}` mediante los
repositorios de `data/`, que usan `core/network/cliente.js`. `adaptador.js` traduce las
tablas de la base de datos (`id_cliente`, `activo`, `id_estado_pedido`…) a las
colecciones que usan las páginas (`id`, `estado`…), por eso las vistas no conocen el
esquema SQL. El token de sesión se guarda en `sessionStorage` y se envía como
`Authorization: Bearer`; si la API responde 401, la sesión se cierra. Con
«Recordarme» el token se guarda en `localStorage` y la sesión sigue al reabrir el
navegador hasta que venza (8 horas).

## Seguridad y reglas que valida el servidor

La interfaz valida para guiar al usuario; quien decide es la API (y, donde importa
la concurrencia, la base de datos). Están cubiertas por `Backend/tests/negocio.test.js`.

**Acceso**

- Lectura: `GET /api/datos` entrega a cada rol solo las colecciones de sus módulos;
  sin Usuarios ni Roles, cada quien recibe solo su propio usuario y su rol.
- Escritura: crear exige «Agregar»; modificar, «Editar»; eliminar, «Eliminar».
  Quien solo tiene «Cambiar estado» o «Anular» cambia únicamente el estado, y quien
  solo tiene «Editar» no lo cambia.
- Las respuestas de escritura devuelven solo la llave del registro: nunca el hash
  de la contraseña ni el adjunto.
- Inicio de sesión: 8 intentos fallidos por correo e IP bloquean 15 minutos; la
  recuperación de contraseña envía como máximo 3 correos en ese lapso.
- `JWT_SECRET` es obligatorio y de al menos 32 caracteres: sin él la API no arranca.
- Los adjuntos se validan en el servidor: imagen JPG, PNG o WEBP (o PDF en el
  comprobante) de máximo 5 MB.

**Negocio**

- El pedido que nace en proceso se guarda con su abono inicial en la misma
  transacción (`abono_inicial`): los dos o ninguno.
- Abonos: el primero, al menos el 50% del total; ninguno pasa el saldo, tampoco si
  llegan dos a la vez. El monto de un abono registrado no se edita.
- El abono mueve la etapa del pedido dentro de su misma transacción: el primero
  inicia la cotización (si hay existencias) y el que salda un pedido en «falta
  pago» lo completa. Anular un abono de un pedido completado lo devuelve a «falta
  pago»; no se anulan los de una venta entregada ni el único vigente de un pedido
  en producción.
- Estados del pedido: solo cotización → en proceso → falta pago / completado →
  entregado; completar y entregar exigen saldo cero (migración 020).
- Las líneas del pedido solo cambian en cotización o en proceso, y el total no
  puede quedar por debajo de lo abonado.

Las pruebas de reglas de negocio escriben datos: solo corren si `TEST_DATABASE_URL`
apunta a una base **local** ya migrada y con la semilla.

```bash
TEST_DATABASE_URL=postgresql://postgres:CLAVE@localhost:5432/parceros_test npm test
```

## Calidad, pruebas y procesos

El proyecto se evalúa contra **ISO/IEC 25010** (calidad del producto), documenta sus
pruebas según **IEEE 829** y sigue un proceso alineado con **CMMI-DEV** nivel 2. Todo
está en [`docs/`](docs/README.md); el flujo de trabajo, en [`CONTRIBUTING.md`](CONTRIBUTING.md),
y los cambios por versión, en [`CHANGELOG.md`](CHANGELOG.md).

Antes de abrir un Pull Request, desde la raíz:

```bash
node scripts/verificar.mjs   # ESLint + pruebas de Backend y Frontend + compilación
```

## Licencia

Software privativo: © 2026 Equipo de Desarrollo VP, todos los derechos reservados
(ver [`LICENSE`](LICENSE)). Parceros Multiservice tiene licencia de uso interno; que el
repositorio sea visible no autoriza copiar, modificar ni distribuir el código. Las
licencias de las herramientas de terceros se muestran en `/licencias` (sitio público)
y `/app/licencias` (sistema); su listado vive en `Frontend/src/core/constants/licencias.js`.

---

Equipo de Desarrollo VP · © 2026 Parceros Multiservice

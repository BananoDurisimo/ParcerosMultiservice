import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware.js';
import auth from './auth.routes.js';
import datos from './datos.routes.js';
import crud from './crud.routes.js';
import { baseDisponible } from '../config/db.js';

/* Todas las rutas cuelgan de /api. Salvo health y auth, exigen sesion. */
const router = Router();

/* Vida del proceso (no toca la base) y disponibilidad de la base de datos,
   para monitorear el servicio sin iniciar sesion. */
router.get('/health', (_, res) => res.json({ ok: true, service: 'parceros-multiservice-api' }));
router.get('/health/bd', async (_, res) => {
  const ok = await baseDisponible();
  res.status(ok ? 200 : 503).json({ ok, service: 'parceros-multiservice-api', baseDeDatos: ok ? 'disponible' : 'no disponible' });
});
router.use('/auth', auth);
router.use('/', requireAuth, datos);
router.use('/', requireAuth, crud);

export default router;

import app from './app.js';
import { env } from './config/env.js';
import { pool } from './config/db.js';

/* Sin un secreto propio cualquiera podria firmar tokens: el servidor no arranca. */
if ((env.jwtSecret || '').length < 32 || env.jwtSecret.startsWith('cambia-este-secreto')) {
  console.error('JWT_SECRET debe ser un valor propio de al menos 32 caracteres (ver .env.example).');
  process.exit(1);
}

const server = app.listen(env.port, () => console.log(`API disponible en http://localhost:${env.port}/api`));

/* Cierre ordenado: deja de aceptar conexiones, termina las peticiones en curso
   y cierra el pool. Si algo se queda colgado, sale a los 10 segundos. */
let cerrando = false;
const cerrar = async (senal) => {
  if (cerrando) return;
  cerrando = true;
  console.log(`${senal} recibido: cerrando el servidor…`);
  setTimeout(() => process.exit(1), 10_000).unref();
  server.close(async () => {
    await pool.end().catch(() => {});
    process.exit(0);
  });
};
process.on('SIGINT', () => cerrar('SIGINT'));
process.on('SIGTERM', () => cerrar('SIGTERM'));

/* Un error no previsto queda registrado (fiabilidad · tolerancia a fallos). */
process.on('unhandledRejection', (e) => console.error('Promesa rechazada sin manejar:', e));

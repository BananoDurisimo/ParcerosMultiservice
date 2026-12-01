import test from 'node:test';
import assert from 'node:assert/strict';

/*
 * Seguridad y fiabilidad de la API sin base de datos (ISO/IEC 25010).
 * Casos CP-BE-16 a CP-BE-21 del plan de pruebas (docs/pruebas/).
 */
process.env.JWT_SECRET ||= 'secreto-solo-para-pruebas-0123456789abcdef';
/* Una base inexistente: /api/health/bd debe responder 503 sin colgarse. */
process.env.DATABASE_URL = 'postgresql://nadie:nada@127.0.0.1:1/no_existe';
process.env.DB_SSL = 'false';

const { default: app } = await import('../src/app.js');
const { pool } = await import('../src/config/db.js');

const server = app.listen();
await new Promise((r) => server.once('listening', r));
const base = `http://127.0.0.1:${server.address().port}/api`;
test.after(async () => {
  await new Promise((r) => server.close(r));
  await pool.end().catch(() => {});
});

test('CP-BE-16 cabeceras de seguridad en todas las respuestas', async () => {
  const r = await fetch(`${base}/health`);
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(r.headers.get('x-frame-options'), 'DENY');
  assert.equal(r.headers.get('referrer-policy'), 'no-referrer');
  assert.match(r.headers.get('content-security-policy'), /default-src 'none'/);
  assert.equal(r.headers.get('cache-control'), 'no-store');
  assert.equal(r.headers.get('x-powered-by'), null);
});

test('CP-BE-17 sin token o con token inválido la API responde 401', async () => {
  for (const ruta of ['/datos', '/auth/me', '/clientes']) {
    const metodo = ruta === '/clientes' ? 'POST' : 'GET';
    assert.equal((await fetch(base + ruta, { method: metodo })).status, 401, `${metodo} ${ruta} sin token`);
  }
  const r = await fetch(`${base}/datos`, { headers: { Authorization: 'Bearer token.falso.invalido' } });
  assert.equal(r.status, 401);
  assert.equal((await r.json()).message, 'Token inválido o vencido.');
});

test('CP-BE-18 un token firmado con otro secreto o con alg "none" se rechaza', async () => {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const sinFirma = `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ sub: 1 })}.`;
  assert.equal((await fetch(`${base}/datos`, { headers: { Authorization: `Bearer ${sinFirma}` } })).status, 401);
});

test('CP-BE-19 ruta desconocida: 404 en JSON, y 401 bajo /api sin sesión (no se enumeran rutas)', async () => {
  const r = await fetch(base.replace(/\/api$/, '/no-existe'));
  assert.equal(r.status, 404);
  assert.equal((await r.json()).message, 'Ruta no encontrada.');
  assert.equal((await fetch(`${base}/no-existe`)).status, 401);
});

test('CP-BE-20 un JSON mal formado responde 400 sin exponer detalles', async () => {
  const r = await fetch(`${base}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"correo":' });
  assert.equal(r.status, 400);
  assert.deepEqual(await r.json(), { message: 'La petición no es válida.' });
});

test('CP-BE-21 /api/health/bd informa 503 cuando la base no responde', async () => {
  const r = await fetch(`${base}/health/bd`);
  assert.equal(r.status, 503);
  const cuerpo = await r.json();
  assert.equal(cuerpo.ok, false);
  assert.equal(cuerpo.baseDeDatos, 'no disponible');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { manejarErrores } from '../src/errors/errorHandler.js';
import { HttpError } from '../src/errors/HttpError.js';
import { codigoPedido, escaparHtml, limpiar, sha256 } from '../src/utils/helpers.js';
import { puede, tiene } from '../src/middlewares/auth.middleware.js';

/*
 * Pruebas unitarias de utilidades, permisos y traduccion de errores.
 * Casos CP-BE-22 a CP-BE-25 del plan de pruebas (docs/pruebas/).
 */

/** Respuesta falsa de Express que guarda el estado y el cuerpo. */
const respuesta = () => {
  const r = { statusCode: 200, body: null };
  r.status = (s) => { r.statusCode = s; return r; };
  r.json = (b) => { r.body = b; return r; };
  return r;
};
const traducir = (err, method = 'POST') => {
  const res = respuesta();
  manejarErrores(err, { method }, res, () => {});
  return res;
};

test('CP-BE-22 errores de la API y de PostgreSQL se traducen a HTTP', () => {
  assert.deepEqual(traducir(new HttpError(403, 'No.')).body, { message: 'No.' });
  assert.deepEqual(traducir(new HttpError(400, 'Mal.', 'correo')).body, { campo: 'correo', message: 'Mal.' });
  const dup = traducir({ code: '23505', detail: 'Key (documento)=(123) already exists.' });
  assert.equal(dup.statusCode, 409);
  assert.equal(dup.body.campo, 'documento');
  assert.equal(traducir({ code: '23503' }, 'DELETE').statusCode, 409);
  assert.match(traducir({ code: '23503' }, 'DELETE').body.message, /desactivarlo/);
  assert.equal(traducir({ code: '23502', column: 'nombre' }).body.campo, 'nombre');
  assert.equal(traducir({ code: '22P02' }).statusCode, 400);
  assert.equal(traducir({ code: 'P0001', message: 'Regla de negocio.' }).body.message, 'Regla de negocio.');
  assert.equal(traducir({ type: 'entity.too.large' }).statusCode, 413);
});

test('CP-BE-23 un error inesperado responde 500 sin filtrar detalles internos', () => {
  const original = console.error;
  console.error = () => {};
  try {
    const r = traducir(new Error('select * from usuario: conexión rechazada'));
    assert.equal(r.statusCode, 500);
    assert.deepEqual(r.body, { message: 'Error interno del servidor.' });
  } finally {
    console.error = original;
  }
});

test('CP-BE-24 utilidades: limpieza de entrada, escape HTML y huellas', () => {
  assert.deepEqual(limpiar(['a', 'b', 'c'], { a: '  hola ', b: '', d: 'fuera' }), { a: 'hola', b: null });
  assert.equal(escaparHtml('<script>"x"&\'y\'</script>'), '&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;');
  assert.equal(escaparHtml(null), '');
  assert.equal(sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.equal(codigoPedido(42), 'PED-0042');
});

test('CP-BE-25 permisos: puede() exige la acción en el módulo y tiene() el módulo', () => {
  const user = { acciones: { Clientes: ['Agregar', 'Editar'], Reportes: [] } };
  assert.equal(puede(user, ['Clientes'], ['Editar']), true);
  assert.equal(puede(user, ['Clientes'], ['Eliminar']), false);
  assert.equal(puede(user, ['Pedidos'], ['Agregar']), false);
  assert.equal(tiene(user, ['Reportes']), true);
  assert.equal(tiene(user, ['Usuarios']), false);
  /* Un nombre heredado del prototipo no concede nada. */
  assert.equal(puede(user, ['constructor'], ['Agregar']), false);
});

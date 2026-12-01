import { HttpError } from '../errors/HttpError.js';

/*
 * Politica de contraseñas (ISO/IEC 25010 · seguridad; NIST SP 800-63B):
 * al menos 8 caracteres y como maximo 72 bytes, porque bcrypt ignora lo que
 * pase de 72 bytes y dos claves distintas terminarian siendo la misma.
 */
export const CLAVE_MINIMO = 8;
export const CLAVE_MAXIMO_BYTES = 72;

/** La contraseña nueva debe tener entre 8 caracteres y 72 bytes. */
export const validarClave = (clave, campo, mensaje = `La contraseña debe tener al menos ${CLAVE_MINIMO} caracteres.`) => {
  const texto = String(clave ?? '');
  if (texto.length < CLAVE_MINIMO) throw new HttpError(400, mensaje, campo);
  if (Buffer.byteLength(texto, 'utf8') > CLAVE_MAXIMO_BYTES) {
    throw new HttpError(400, `La contraseña no puede superar ${CLAVE_MAXIMO_BYTES} caracteres.`, campo);
  }
};

export const validarCambioClave = ({ nueva = '' }) =>
  validarClave(nueva, 'nueva', `La nueva contraseña debe tener al menos ${CLAVE_MINIMO} caracteres.`);

export const validarRestablecer = ({ nueva = '' }) => validarClave(nueva, 'nueva');

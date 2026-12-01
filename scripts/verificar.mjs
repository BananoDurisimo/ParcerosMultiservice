#!/usr/bin/env node
/*
 * Puerta de calidad del proyecto: analisis estatico, pruebas y compilacion de
 * Backend/ y Frontend/ en un solo comando. Es el procedimiento PR-01 del plan
 * de pruebas (docs/pruebas/04-especificacion-procedimientos.md) y debe pasar
 * antes de abrir o aprobar un Pull Request hacia develop (CONTRIBUTING.md).
 *
 *   node scripts/verificar.mjs            # todo
 *   node scripts/verificar.mjs --rapido   # sin compilar el frontend
 *
 * Sale con codigo 1 si algun paso falla, para que sirva en hooks o en CI.
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const rapido = process.argv.includes('--rapido');

const pasos = [
  ['Backend', 'Análisis estático (ESLint)', 'npm run lint'],
  ['Backend', 'Pruebas unitarias e integración', 'npm test'],
  ['Frontend', 'Análisis estático (ESLint)', 'npm run lint -- --max-warnings 0'],
  ['Frontend', 'Pruebas unitarias (Vitest)', 'npm test'],
  ...(rapido ? [] : [['Frontend', 'Compilación de producción', 'npm run build']]),
];

const resultados = [];
for (const [carpeta, nombre, comando] of pasos) {
  const cwd = join(raiz, carpeta);
  if (!existsSync(join(cwd, 'node_modules'))) {
    console.error(`\n✖ ${carpeta}: faltan las dependencias. Ejecute "npm install" en ${carpeta}/.`);
    process.exit(1);
  }
  console.log(`\n━━ ${carpeta} · ${nombre} ━━ (${comando})`);
  const inicio = Date.now();
  const { status } = spawnSync(comando, { cwd, stdio: 'inherit', shell: true });
  resultados.push({ carpeta, nombre, ok: status === 0, segundos: ((Date.now() - inicio) / 1000).toFixed(1) });
}

console.log('\nResumen de la verificación');
console.log('─'.repeat(64));
for (const r of resultados) {
  console.log(`${r.ok ? '✔ PASA ' : '✖ FALLA'}  ${r.carpeta.padEnd(9)} ${r.nombre.padEnd(34)} ${r.segundos.padStart(6)} s`);
}
console.log('─'.repeat(64));
const fallos = resultados.filter((r) => !r.ok).length;
console.log(fallos ? `${fallos} paso(s) fallaron: registre el incidente (docs/pruebas/07-informe-incidentes.md).` : 'Todo pasa: el cambio cumple la puerta de calidad.');
process.exit(fallos ? 1 : 0);

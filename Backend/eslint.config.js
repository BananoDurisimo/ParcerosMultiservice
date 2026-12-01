import js from '@eslint/js';
import globals from 'globals';

/*
 * Analisis estatico del backend (ISO/IEC 25010 · mantenibilidad; CMMI · VER).
 * Se ejecuta con `npm run lint` y forma parte de `node scripts/verificar.mjs`.
 */
export default [
  { ignores: ['node_modules/**', 'coverage/**'] },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: { ecmaVersion: 2024, sourceType: 'module', globals: { ...globals.node } },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrors: 'none' }],
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'no-var': 'error',
      'prefer-const': 'error',
    },
  },
];

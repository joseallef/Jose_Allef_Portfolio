import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import jest from 'eslint-plugin-jest';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['.next/**', 'out/**', 'build/**', 'coverage/**', 'next-env.d.ts']),
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    // O TypeScript já verifica identificadores não declarados
    files: ['**/*.{ts,tsx}'],
    rules: { 'no-undef': 'off' },
  },
  {
    files: ['*.config.js', 'jest.setup.js'],
    languageOptions: { globals: { module: 'writable', require: 'readonly' } },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    files: ['**/*.{test,spec}.{js,jsx,ts,tsx}'],
    ...jest.configs['flat/recommended'],
  },
  {
    rules: {
      'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }],
      '@next/next/no-img-element': 'off',
    },
  },
]);

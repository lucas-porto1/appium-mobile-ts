import eslint from '@eslint/js';
import { configs as wdio } from 'eslint-plugin-wdio';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['node_modules/', 'reports/', 'apps/'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.mjs'],
    languageOptions: {
      globals: {
        Buffer: 'readonly',
        console: 'readonly',
        fetch: 'readonly',
        process: 'readonly',
      },
    },
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    ...wdio['flat/recommended'],
    files: ['screens/**/*.ts', 'support/**/*.ts', 'tests/**/*.ts', 'wdio.conf.ts'],
  },
);

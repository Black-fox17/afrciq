import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

/**
 * Fast, lightweight ESLint config — avoids slow type-aware linting in CI
 * while strictly enforcing zero `any`, zero unauthorized `unknown`, and zero unsafe casts.
 * Full type checking is handled by `pnpm typecheck` (tsc --noEmit).
 */
export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.next/**',
      '**/.turbo/**',
      '**/next-env.d.ts',
      '**/*.config.mjs',
      '**/*.config.ts',
      '**/*.config.js',
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      // Zero `any` policy
      '@typescript-eslint/no-explicit-any': 'error',

      // Zero unsafe type assertions or compiler suppressions
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { assertionStyle: 'never' },
      ],
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-ignore': true,
          'ts-expect-error': true,
          'ts-nocheck': true,
          'ts-check': false,
        },
      ],

      // Zero `unknown` outside the single boundary parser
      'no-restricted-syntax': [
        'error',
        {
          selector: 'TSUnknownKeyword',
          message:
            'The `unknown` type is banned outside packages/contracts/src/boundary-parser.ts. Define explicit domain types or parse external input via Zod.',
        },
      ],

      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    // The sole authorized boundary where raw untrusted input enters the system
    files: ['packages/contracts/src/boundary-parser.ts'],
    rules: {
      'no-restricted-syntax': 'off',
    },
  },
);

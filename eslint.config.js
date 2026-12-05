import js from '@eslint/js';
import globals from 'globals';

export default [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.node },
        },
        rules: {
            // warn rather than error, as half-finished days are the norm; _-prefixed args are intentional
            'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
        },
    },
    {
        files: ['**/*.test.js'],
        languageOptions: {
            globals: { ...globals.vitest },
        },
    },
];

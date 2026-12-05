import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        globals: true,
        include: ['**/*.test.js'],
        exclude: ['node_modules/**'],
        coverage: {
            enabled: true,
            provider: 'v8',
            reporter: ['html'],
        },
    },
});

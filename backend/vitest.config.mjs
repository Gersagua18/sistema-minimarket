import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'node',
        globals: true,
        fileParallelism: false,
        testTimeout: 15000,
        coverage: {
            provider: 'v8',
            include: ['src/**/*.js'],
            reportOnFailure: true,
            reporter: ['text', 'json-summary', 'html'],
            reportsDirectory: './coverage'
        }
    }
});

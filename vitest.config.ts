import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src')
    }
  },
  test: {
    coverage: {
      include: ['src/**/*.ts'],
      provider: 'v8',
      reporter: ['html', 'lcov']
    },
    fsModuleCache: true,
    include: ['tests/**/*.spec.ts'],
    isolate: true
  }
});

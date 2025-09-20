import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/integration/**/*.test.ts'],
    testTimeout: 10000, // Integration tests may take longer
    setupFiles: ['tests/integration/setup.ts']
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@/kb-keeper': resolve(__dirname, './src/kb-keeper'),
      '@/tests': resolve(__dirname, './tests')
    }
  }
});
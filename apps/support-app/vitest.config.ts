import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@support': path.resolve(__dirname, 'src'),
      '@esprit/ui': path.resolve(__dirname, '../../packages/ui/src'),
      '@esprit/core': path.resolve(__dirname, '../../packages/core/src'),
      '@esprit/core/mocks': path.resolve(__dirname, '../../packages/core/src/mocks')
    }
  },
  test: {
    globals: true,
    environment: 'jsdom'
  }
});

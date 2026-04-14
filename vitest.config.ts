import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.ts',
  },
  resolve: {
    alias: [
      { find: 'Core', replacement: '/src/Core' },
      { find: 'samples', replacement: '/src/samples' },
      { find: 'projects', replacement: '/src/projects' },
    ],
  },
});

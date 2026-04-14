import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: 'Core', replacement: '/src/Core' },
      { find: 'samples', replacement: '/src/samples' },
      { find: 'projects', replacement: '/src/projects' },
    ],
  },
});

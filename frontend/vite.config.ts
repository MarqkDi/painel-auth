import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(rootDir, 'src'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        index: path.resolve(rootDir, 'index.html'),
        register: path.resolve(rootDir, 'register.html'),
        dashboard: path.resolve(rootDir, 'dashboard.html'),
      },
    },
  },
});

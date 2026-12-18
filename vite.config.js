import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Adarsh's portfolio — Vite + React + plain CSS (no UI libraries).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: ['index.html', 'prototypes/fence-planner/index.html', 'products/fence-planner/index.html'],
    },
  },
});

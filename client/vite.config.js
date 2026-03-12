import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forward /api requests to the Express backend during development
      // so the frontend can use relative paths (/api/scrape) in all environments
      '/api': 'http://localhost:3001',
    },
  },
});

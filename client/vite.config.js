import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The proxy keeps API and images same-origin in development, so cookies just work.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:5000', '/uploads': 'http://localhost:5000', '/socket.io': { target: 'http://localhost:5000', ws: true } },
  },
  preview: { port: 5173, proxy: { '/api': 'http://localhost:5000', '/uploads': 'http://localhost:5000', '/socket.io': { target: 'http://localhost:5000', ws: true } } },
});

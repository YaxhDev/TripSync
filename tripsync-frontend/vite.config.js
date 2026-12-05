import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Dev proxy -> Spring Boot on :8080 (backend has no CORS config, proxy avoids it).
const target = process.env.VITE_API_URL || 'http://localhost:8080';
export default defineConfig({
  plugins: [react()],
  server: { port: 3000, proxy: { '/auth': target, '/api': target } },
});

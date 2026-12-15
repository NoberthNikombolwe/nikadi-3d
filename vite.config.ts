import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // keep small images as separate cacheable files instead of base64 inside the JS
    assetsInlineLimit: 0,
  },
  server: {
    port: 3000,
    open: true,
  },
});

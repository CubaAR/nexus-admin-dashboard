import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Keep static assets deployable under a domain root on Vercel and Netlify.
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replaceAll('\\', '/');
          if (
            normalized.includes('/node_modules/recharts/') ||
            normalized.includes('/node_modules/victory-vendor/') ||
            normalized.includes('/node_modules/d3-')
          ) {
            return 'vendor-charts';
          }
          if (normalized.includes('/node_modules/lucide-react/')) {
            return 'vendor-icons';
          }
          return undefined;
        },
      },
    },
  },
});

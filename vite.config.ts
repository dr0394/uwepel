import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Domain und Robots-Vorgabe für Canonical, Sitemap und robots.txt (keine .env nötig).
// Für eine Testadresse: VITE_SITE_URL=… VITE_ROBOTS="noindex, nofollow" npm run build
process.env.VITE_SITE_URL ??= 'https://www.taxlaw-pel.de';
process.env.VITE_ROBOTS ??= 'index, follow';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});

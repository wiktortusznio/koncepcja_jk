// @ts-check
import { defineConfig } from 'astro/config';

// KONCEPCJA – brak docelowej domeny.
// Na GitHub Pages workflow ustawia SITE i BASE_PATH (np. /koncepcja_jk/).
// Lokalnie (npm run dev / build) strona działa pod "/".
export default defineConfig({
  site: process.env.SITE || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});

// @ts-check
import { defineConfig } from 'astro/config';

// KONCEPCJA – brak docelowej domeny. `site` ustawić dopiero w wersji produkcyjnej.
export default defineConfig({
  trailingSlash: 'always',
  build: { format: 'directory' },
});

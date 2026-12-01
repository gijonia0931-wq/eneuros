import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SERIE } from './src/youtube.ts';

export default defineConfig({
  site: 'https://eneuros.es',
  // La sección de YouTube no entra en el mapa del sitio hasta que tenga vídeos.
  integrations: [sitemap({ filter: (page) => SERIE.length > 0 || !page.includes('/como-ganan-dinero-realmente/') })],
});

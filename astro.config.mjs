// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://domina-algoritmos.pages.dev',
  markdown: { processor: satteri({}) },
  integrations: [mdx(), sitemap()],
  // La barra de desarrollo tapa el pie de página
  devToolbar: { enabled: false },
  vite: { worker: { format: 'es' } },
});

// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { SIN_GOOGLE, SITIO } from './src/data/sitio.ts';

export default defineConfig({
  site: SITIO,
  markdown: { processor: satteri({}) },
  integrations: [mdx(), sitemap({ filter: (url) => !SIN_GOOGLE.includes(new URL(url).pathname.replace(/\/$/, '')) })],
  // La barra de desarrollo tapa el pie de página
  devToolbar: { enabled: false },
  vite: { worker: { format: 'es' } },
});

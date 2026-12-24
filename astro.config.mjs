import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const rawSite = process.env.SITE_URL || 'https://baba-doener-nienburg.de';
const site = rawSite.replace(/\/+$/, '');

let base = process.env.BASE_PATH || '/';
if (!base.startsWith('/')) base = '/' + base;
if (base.length > 1 && base.endsWith('/')) base = base.slice(0, -1);

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

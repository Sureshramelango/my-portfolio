// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://0xramsec.com',
  integrations: [sitemap()],
  redirects: {
    '/contact': '/about#contact',
  },
});
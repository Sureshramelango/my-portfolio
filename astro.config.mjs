// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sureshramelango.com',
  integrations: [sitemap()],
  redirects: {
    '/contact': '/about#contact',
  },
});
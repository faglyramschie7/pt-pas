import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.pas-pt.com',
  trailingSlash: 'always',
  adapter: node({
    mode: 'standalone',
  }),
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.includes('/api/') &&
        !page.endsWith('/services/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://arvintogu.com',
  // Set only by the GitHub Pages workflow. Cloudflare serves from the root.
  base: process.env.BASE_PATH || '/',
});

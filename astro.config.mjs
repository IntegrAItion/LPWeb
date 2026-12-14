
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://integraition.github.io',
  base: process.env.SITE_BASE ?? '/',
});

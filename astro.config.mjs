
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://lp4agents.com',
  base: process.env.SITE_BASE ?? '/',
});

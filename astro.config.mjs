// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import sentry from '@sentry/astro';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://jeevanantham.site',
  output: 'static',
  adapter: vercel(),
  integrations: [
    tailwind(),
    sitemap(),
    ...(import.meta.env.SENTRY_DSN ? [sentry({ dsn: import.meta.env.SENTRY_DSN, environment: import.meta.env.MODE })] : []),
  ],
});

import { defineConfig } from 'astro/config';

// Vercel provides the live address at build time, so link previews keep
// working when a custom domain is added later.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  site: host ? `https://${host}` : 'http://localhost:4321',
});

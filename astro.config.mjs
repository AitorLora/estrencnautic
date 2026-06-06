// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// IMPORTANT: production domain — used for canonical URLs, hreflang and sitemap.
const SITE = 'https://www.estrencnautic.com';

export default defineConfig({
  site: SITE,
  // Static output → deploys to Cloudflare Pages as plain HTML/CSS/JS.
  output: 'static',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'de', 'it'],
    routing: {
      // Spanish (default) lives at "/", the rest at "/en", "/de", "/it".
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es-ES', en: 'en', de: 'de', it: 'it' },
      },
    }),
  ],
});

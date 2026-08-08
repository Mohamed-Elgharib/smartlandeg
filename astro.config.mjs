// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://smartland.com.eg',

  // English is served from the root (/products), Arabic and French from a
  // prefix (/ar/products, /fr/products). Only `en` has pages today; adding a
  // locale means adding src/pages/<locale>/ and a block in src/i18n/ui.ts.
  i18n: {
    locales: ['en', 'ar', 'fr'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },

  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', ar: 'ar', fr: 'fr' } } })],

  vite: { plugins: [tailwindcss()] },
});

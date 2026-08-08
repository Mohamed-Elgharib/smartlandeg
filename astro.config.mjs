// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * GitHub Pages serves a project repo from a subpath (/website/), where Netlify
 * serves from the root. The difference is driven by an env var set only in the
 * Pages workflow, so a Pages build never changes what Netlify ships.
 *
 * Anything that builds a URL must go through `withBase()` in src/i18n/utils.ts;
 * Astro only rewrites the asset paths it generates itself.
 */
const ghPages = process.env.GITHUB_PAGES === 'true';

// The workflow always passes GITHUB_PAGES_BASE, derived from the repo name.
// This fallback only applies to a manual local `GITHUB_PAGES=true` build, and
// must match the repo name or every asset 404s.
const repoName = process.env.GITHUB_PAGES_BASE ?? '/smartlandeg';

export default defineConfig({
  site: ghPages ? 'https://mohamed-elgharib.github.io' : 'https://smartland.com.eg',
  base: ghPages ? repoName : undefined,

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

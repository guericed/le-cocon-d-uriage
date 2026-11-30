// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL } from './src/site.ts';

// hreflang codes without region (the audience is also Swiss, Austrian and Belgian).
const locales = { fr: 'fr', en: 'en', de: 'de', it: 'it', es: 'es', nl: 'nl' };

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  // One small stylesheet (~7 kB gzip): inlined to save a render-blocking request before the LCP.
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'fr',
    locales: Object.keys(locales),
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales },
      filter: (page) => !page.includes('/mentions-legales'),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Instrument Serif',
      cssVariable: '--font-instrument-serif',
      weights: ['400'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Instrument Sans',
      cssVariable: '--font-instrument-sans',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  env: {
    schema: {
      // Cookieless Umami analytics: the script is only added when this is set at build time.
      PUBLIC_UMAMI_WEBSITE_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      // Set to "1" by Vercel during its builds: /_vercel/speed-insights/script.js only exists there.
      VERCEL: envField.string({ context: 'server', access: 'public', optional: true }),
    },
  },
  image: { responsiveStyles: true },
  vite: { plugins: [tailwindcss()] },
});

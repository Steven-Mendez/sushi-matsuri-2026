// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://sushi-matsuri-2026.vercel.app',

  // Japanese at the root (/), Spanish at /es/.
  // To add a language: add it here, in the sitemap and in src/i18n/ui.ts,
  // and create src/pages/<locale>/index.astro.
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ja',
        locales: {
          ja: 'ja',
          es: 'es',
        },
      },
    }),
  ],
});

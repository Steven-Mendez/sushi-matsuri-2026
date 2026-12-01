// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://sushi-matsuri-2026.vercel.app',

  // Japonés en la raíz (/), español en /es/.
  // Para sumar un idioma: agregarlo aquí, en el sitemap y en src/i18n/ui.ts,
  // y crear src/pages/<locale>/index.astro.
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

// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const jpFallbacks = [
  'Hiragino Kaku Gothic ProN',
  'Hiragino Sans',
  'Yu Gothic',
  'Meiryo',
  'sans-serif',
];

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

  // These files are subsets holding only the characters the site uses; the full fonts live in
  // src/assets/fonts/source/ and are subset with `pnpm fonts:subset` (runs on every build).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Harucraft',
      cssVariable: '--font-harucraft',
      fallbacks: jpFallbacks,
      options: {
        variants: [
          { src: ['./src/assets/fonts/harucraft-std-heavy.woff2'], weight: 800, style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Folk',
      cssVariable: '--font-folk',
      fallbacks: jpFallbacks,
      options: {
        variants: [
          { src: ['./src/assets/fonts/folk-pro-heavy.woff2'], weight: 800, style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Seurat',
      cssVariable: '--font-seurat',
      fallbacks: jpFallbacks,
      options: {
        variants: [
          { src: ['./src/assets/fonts/seurat-pro-db.woff2'], weight: 600, style: 'normal' },
        ],
      },
    },
  ],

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

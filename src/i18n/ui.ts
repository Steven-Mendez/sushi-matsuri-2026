export const defaultLocale = 'ja';
export const locales = ['ja', 'es'] as const;

export type Locale = (typeof locales)[number];

// Textos de la interfaz por idioma. `ja` define las claves disponibles.
export const ui = {
  ja: {
    'site.title': 'Sushi Matsuri 2026',
    'site.description': '',
  },
  es: {
    'site.title': 'Sushi Matsuri 2026',
    'site.description': '',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLocale];

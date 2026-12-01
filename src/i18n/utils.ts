import { defaultLocale, locales, ui, type Locale, type UIKey } from './ui';

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Normalizes Astro's current language to a supported one. */
export function getLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** Returns a `t(key)` function for the given language, falling back to the default language. */
export function useTranslations(locale: string | undefined) {
  const lang = getLocale(locale);
  return function t(key: UIKey): string {
    const dict: Partial<Record<UIKey, string>> = ui[lang];
    return dict[key] || ui[defaultLocale][key];
  };
}

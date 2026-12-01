import { defaultLocale, locales, ui, type Locale, type UIKey } from './ui';

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Returns a `t(key)` function for the given language, falling back to the default language. */
export function useTranslations(locale: string | undefined) {
  const lang = isLocale(locale) ? locale : defaultLocale;
  return function t(key: UIKey): string {
    const dict: Partial<Record<UIKey, string>> = ui[lang];
    return dict[key] || ui[defaultLocale][key];
  };
}

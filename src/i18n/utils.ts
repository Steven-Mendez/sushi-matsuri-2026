import { defaultLocale, locales, ui, type Locale, type UIKey } from './ui';

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Normaliza el idioma actual de Astro a uno soportado. */
export function getLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** Devuelve una función `t(key)` para el idioma dado, con respaldo al idioma por defecto. */
export function useTranslations(locale: string | undefined) {
  const lang = getLocale(locale);
  return function t(key: UIKey): string {
    const dict: Partial<Record<UIKey, string>> = ui[lang];
    return dict[key] || ui[defaultLocale][key];
  };
}

export const locales = ["en", "ha", "ar", "fr", "zh"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Each language's name written in that language (shown in the switcher). */
export const localeNames: Record<Locale, string> = {
  en: "English",
  ha: "Hausa",
  ar: "العربية",
  fr: "Français",
  zh: "中文",
};

/** Short label shown on the desktop switcher button. */
export const localeShort: Record<Locale, string> = {
  en: "EN",
  ha: "HA",
  ar: "AR",
  fr: "FR",
  zh: "中文",
};

export const localeDirection: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  ha: "ltr",
  ar: "rtl",
  fr: "ltr",
  zh: "ltr",
};

/** Used for Open Graph and the <html lang> attribute. */
export const localeRegion: Record<Locale, string> = {
  en: "en_US",
  ha: "ha_NG",
  ar: "ar_AE",
  fr: "fr_FR",
  zh: "zh_CN",
};

export const htmlLang: Record<Locale, string> = {
  en: "en",
  ha: "ha",
  ar: "ar",
  fr: "fr",
  zh: "zh-Hans",
};

export const LOCALE_COOKIE = "NEXT_LOCALE";

export function hasLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Prefix an internal path with the language, e.g. ("fr", "/about#x") → "/fr/about#x". */
export function localizedHref(lang: Locale, path: string) {
  if (path === "/" || path === "") return `/${lang}`;
  if (path.startsWith("/#") || path.startsWith("/?")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Replace {placeholders} in a translated string. */
export function fmt(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
}

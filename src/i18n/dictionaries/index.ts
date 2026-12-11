import "server-only";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "./en";

// Each language is loaded on demand, so a visitor only downloads their own language.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./en").then((m) => m.default),
  ha: () => import("./ha").then((m) => m.default),
  ar: () => import("./ar").then((m) => m.default),
  fr: () => import("./fr").then((m) => m.default),
  zh: () => import("./zh").then((m) => m.default),
};

export const getDictionary = async (locale: Locale) => dictionaries[locale]();

export type { Dictionary };

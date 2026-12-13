import "server-only";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, locales, localeRegion, type Locale } from "@/i18n/config";
import { seo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export type LangParams = { params: Promise<{ lang: string }> };

/** Read and validate the language from the URL. Unknown languages → 404. */
export async function getLang(params: LangParams["params"]): Promise<Locale> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return lang;
}

/** Canonical URL + hreflang alternates for a page path like "/about". */
export function pageMetadata(
  lang: Locale,
  path: string,
  title: string | undefined,
  description: string,
): Metadata {
  const suffix = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l === "zh" ? "zh-Hans" : l] = `/${l}${suffix}`;
  languages["x-default"] = `/en${suffix}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: `/${lang}${suffix}`, languages },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: localeRegion[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeRegion[l]),
      url: `/${lang}${suffix}`,
      ...(title ? { title } : {}),
      description,
      images: [{ ...seo.ogImage, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      ...(title ? { title } : {}),
      description,
      images: [seo.ogImage.url],
    },
  };
}

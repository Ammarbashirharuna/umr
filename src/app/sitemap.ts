import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { siteConfig } from "@/lib/site";

const pages = ["", "/about", "/services", "/contact"];
// Set when the site is built, so Google sees when content last changed.
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) =>
    locales.map((lang) => ({
      url: `${siteConfig.url}/${lang}${page}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l === "zh" ? "zh-Hans" : l, `${siteConfig.url}/${l}${page}`]),
        ),
      },
    })),
  );
}

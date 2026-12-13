import type { Locale } from "@/i18n/config";
import { htmlLang, locales, localizedHref } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { seo } from "@/lib/seo";
import { services, siteConfig } from "@/lib/site";

/**
 * Structured data (schema.org JSON-LD) — tells Google who the company is,
 * what it offers, and how pages relate. Invisible to visitors.
 */

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the JSON can never close the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const abs = (path: string) => `${siteConfig.url}${path}`;

/** Company + website — on every page. */
export function OrganizationSchema({ lang, t }: { lang: Locale; t: Dictionary }) {
  const languages = ["English", "Hausa", "Arabic", "French", "Chinese"];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": ORG_ID,
            name: siteConfig.name,
            alternateName: siteConfig.shortName,
            url: siteConfig.url,
            logo: { "@type": "ImageObject", url: abs("/icon.png"), width: 512, height: 512 },
            image: abs(seo.ogImage.url),
            description: t.meta.description,
            email: siteConfig.email,
            ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
            address: { "@type": "PostalAddress", addressCountry: seo.countryCode },
            areaServed: "Worldwide",
            knowsLanguage: languages,
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "sales",
                email: siteConfig.email,
                ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
                availableLanguage: languages,
                areaServed: "Worldwide",
              },
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: t.services.eyebrow,
              itemListElement: services.map((s) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: t.services.items[s.slug].title,
                  description: t.services.items[s.slug].text,
                  url: abs(localizedHref(lang, `/services#${s.slug}`)),
                  provider: { "@id": ORG_ID },
                },
              })),
            },
            ...(seo.sameAs.length ? { sameAs: seo.sameAs } : {}),
          },
          {
            "@type": "WebSite",
            "@id": SITE_ID,
            name: siteConfig.name,
            url: siteConfig.url,
            inLanguage: locales.map((l) => htmlLang[l]),
            publisher: { "@id": ORG_ID },
          },
        ],
      }}
    />
  );
}

/** Home › Page trail for inner pages. */
export function BreadcrumbSchema({
  lang,
  homeLabel,
  name,
  path,
}: {
  lang: Locale;
  homeLabel: string;
  name: string;
  path: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: homeLabel, item: abs(localizedHref(lang, "/")) },
          { "@type": "ListItem", position: 2, name, item: abs(localizedHref(lang, path)) },
        ],
      }}
    />
  );
}

/** Frequently asked questions. */
export function FaqSchema({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: htmlLang[lang],
        mainEntity: t.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}

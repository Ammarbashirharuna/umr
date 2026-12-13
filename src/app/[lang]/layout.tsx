import type { Metadata, Viewport } from "next";
// Self-hosted fonts (no Google Fonts request). Montserrat covers Latin incl. Hausa letters (ɓ ɗ ƙ ƴ);
// Noto Kufi Arabic is only downloaded when Arabic text is on the page.
import "@fontsource-variable/montserrat";
import "@fontsource-variable/noto-kufi-arabic";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { OrganizationSchema } from "@/components/StructuredData";
import { htmlLang, localeDirection, locales, localeShort, localeNames } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLang, pageMetadata, type LangParams } from "@/i18n/server";
import { siteConfig } from "@/lib/site";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await getLang(params);
  const t = await getDictionary(lang);
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t.meta.title, template: `%s | ${siteConfig.name}` },
    ...pageMetadata(lang, "/", undefined, t.meta.description),
    openGraph: {
      ...pageMetadata(lang, "/", t.meta.title, t.meta.description).openGraph,
    },
    // Optional: Google Search Console "HTML tag" verification code (Vercel env var)
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
      : {}),
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & LangParams>) {
  const lang = await getLang(params);
  const t = await getDictionary(lang);

  return (
    <html lang={htmlLang[lang]} dir={localeDirection[lang]}>
      <body suppressHydrationWarning className="antialiased">
        <OrganizationSchema lang={lang} t={t} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-green focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-brand-black"
        >
          {t.common.skipToContent}
        </a>
        <Header
          lang={lang}
          t={{ nav: t.nav, common: t.common, language: t.language }}
          languages={locales.map((l) => ({ code: l, name: localeNames[l], short: localeShort[l] }))}
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer lang={lang} t={t} />
        <WhatsAppButton label={t.common.whatsappAria} message={t.common.whatsappMessage} />
      </body>
    </html>
  );
}

import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { navLinks, services, siteConfig } from "@/lib/site";
import { telLink, whatsappLink } from "@/lib/contact";

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-brand-white/70 transition hover:text-brand-green sm:min-h-9";
const headingClass = "text-xs font-semibold uppercase tracking-[0.2em] text-brand-green";

export default function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const wa = whatsappLink(t.common.whatsappMessage);

  return (
    <footer className="relative overflow-hidden border-t border-brand-white/10 bg-brand-black">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-5 pb-10 pt-16 sm:px-6 md:grid-cols-12 md:pt-20 lg:px-8">
        <div className="col-span-2 md:col-span-4">
          <Image src="/umr-logo.png" alt={t.common.logoAlt} width={719} height={320} className="h-11 w-auto" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-brand-white/65">{t.footer.tagline}</p>
          <Link
            href={localizedHref(lang, "/contact#quote")}
            className="group mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-white/20 px-5 text-sm font-semibold transition hover:border-brand-green hover:text-brand-green"
          >
            {t.common.requestQuote}
            <Arrow />
          </Link>
        </div>

        <div className="md:col-span-2">
          <h2 className={headingClass}>{t.footer.company}</h2>
          <ul className="mt-4">
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link href={localizedHref(lang, link.href)} className={linkClass}>
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className={headingClass}>{t.footer.services}</h2>
          <ul className="mt-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={localizedHref(lang, `/services#${s.slug}`)} className={linkClass}>
                  {t.services.items[s.slug].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-3">
          <h2 className={headingClass}>{t.footer.contact}</h2>
          <ul className="mt-4">
            <li>
              <a href={`mailto:${siteConfig.email}`} className={`${linkClass} break-all`} dir="ltr">
                {siteConfig.email}
              </a>
            </li>
            {siteConfig.phone && (
              <li>
                <a href={telLink(siteConfig.phone)} className={linkClass} dir="ltr">
                  {siteConfig.phone}
                </a>
              </li>
            )}
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {t.footer.whatsapp}
                </a>
              </li>
            )}
            <li className="flex min-h-11 items-center text-sm text-brand-white/70 sm:min-h-9">{t.location}</li>
          </ul>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden px-5" dir="ltr">
        <p className="text-outline mx-auto max-w-7xl translate-y-[18%] text-center text-[24vw] font-black leading-none tracking-tighter md:text-[17vw] 2xl:text-[15rem]">
          UMR
        </p>
      </div>

      <div className="relative border-t border-brand-white/10 bg-brand-black">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-6 text-xs text-brand-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {siteConfig.year} {siteConfig.name}. {t.footer.rights}
          </p>
          <p>{t.footer.strap}</p>
        </div>
      </div>
    </footer>
  );
}

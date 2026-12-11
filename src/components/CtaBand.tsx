import Link from "next/link";
import Arrow from "@/components/Arrow";
import Reveal from "@/components/Reveal";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { whatsappLink } from "@/lib/contact";

export default function CtaBand({ lang, t }: { lang: Locale; t: Dictionary }) {
  const wa = whatsappLink(t.common.whatsappMessage);

  return (
    <section className="bg-brand-black px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] bg-brand-green px-6 py-12 text-brand-black sm:rounded-[2rem] sm:px-12 sm:py-16 lg:px-20 lg:py-24">
        {/* Logo-style arrow arc, kept in the far corner so it never touches the text */}
        <svg
          viewBox="0 0 600 300"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -end-40 hidden w-[640px] max-w-none opacity-15 rtl:-scale-x-100 md:block lg:-bottom-12 lg:-end-16"
        >
          <path d="M20 280 C 140 80, 360 30, 560 120" stroke="#000" strokeWidth="14" strokeLinecap="round" />
          <path d="M500 70 L565 122 L492 158" stroke="#000" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <div className="relative max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-black/70">{t.cta.eyebrow}</p>
          <h2 className="mt-5 text-[clamp(1.9rem,1.1rem+3.4vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight">
            {t.cta.title}
          </h2>
          <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-brand-black/80 sm:mt-6 sm:text-lg">
            {t.cta.text}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Link
              href={localizedHref(lang, "/contact#quote")}
              className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-brand-black px-8 text-base font-semibold text-brand-white transition hover:bg-brand-white hover:text-brand-black sm:text-sm"
            >
              {t.common.requestQuote}
              <Arrow />
            </Link>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-brand-black px-8 text-base font-semibold transition hover:bg-brand-black hover:text-brand-white sm:text-sm"
              >
                {t.common.chatWhatsApp}
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

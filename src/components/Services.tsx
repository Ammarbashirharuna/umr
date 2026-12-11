import Link from "next/link";
import Arrow from "@/components/Arrow";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { services } from "@/lib/site";

export default function Services({ lang, t }: { lang: Locale; t: Dictionary }) {
  const s = t.services;

  return (
    <section className="relative border-b border-brand-white/10 bg-brand-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-8">
          <Reveal>
            <SectionHeading eyebrow={s.eyebrow} title={s.title} muted={s.muted} />
          </Reveal>
          <Reveal delay={100}>
            <Link
              href={localizedHref(lang, "/services")}
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-white"
            >
              {s.viewAll}
              <Arrow />
            </Link>
          </Reveal>
        </div>

        <ul className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const item = s.items[service.slug];
            return (
              <Reveal as="li" key={service.slug} delay={(i % 3) * 80}>
                <Link
                  href={localizedHref(lang, `/services#${service.slug}`)}
                  className="card-glow group flex h-full flex-col rounded-3xl border border-brand-white/10 bg-brand-panel p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent active:scale-[0.99] sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green transition group-hover:bg-brand-green group-hover:text-brand-black">
                      <Icon name={service.icon} className="h-7 w-7" />
                    </span>
                    <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-brand-white/30">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold tracking-tight sm:mt-8 sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-brand-white/70 sm:mt-4 sm:text-base">
                    {item.text}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-white/60 transition group-hover:text-brand-green sm:mt-8">
                    {t.common.learnMore}
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            );
          })}

          {/* Call-to-action tile */}
          <Reveal as="li" delay={160}>
            <Link
              href={localizedHref(lang, "/contact#quote")}
              className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-brand-green p-6 text-brand-black transition duration-300 hover:-translate-y-1 active:scale-[0.99] sm:p-8"
            >
              <svg
                viewBox="0 0 300 160"
                fill="none"
                aria-hidden="true"
                className="absolute -end-6 -top-4 w-56 opacity-25 transition-transform duration-500 rtl:-scale-x-100 sm:w-64"
              >
                <path d="M10 150 C 70 40, 180 15, 280 60" stroke="#000" strokeWidth="10" strokeLinecap="round" />
                <path d="M245 30 L283 62 L240 84" stroke="#000" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="relative max-w-[70%] text-xs font-bold uppercase tracking-[0.2em] text-brand-black/70">
                {s.ctaEyebrow}
              </p>
              <div className="relative">
                <p className="text-2xl font-extrabold leading-tight sm:text-3xl">{s.ctaTitle}</p>
                <span className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-black px-5 text-sm font-semibold text-brand-white">
                  {t.common.getQuote}
                  <Arrow />
                </span>
              </div>
            </Link>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}

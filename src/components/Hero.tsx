import Link from "next/link";
import Arrow from "@/components/Arrow";
import Icon from "@/components/Icon";
import TradeGlobe from "@/components/TradeGlobe";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { IconName } from "@/lib/site";

const highlightIcons: IconName[] = ["search", "check", "ship"];

export default function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  const h = t.hero;

  return (
    <section className="relative overflow-hidden border-b border-brand-white/10 bg-brand-black">
      {/* Background texture */}
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,black,transparent)]"
      />
      <div aria-hidden="true" className="glow-green absolute -start-60 top-1/3 h-[560px] w-[560px] opacity-60" />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col px-5 sm:px-6 md:min-h-0 lg:min-h-[calc(100svh-5rem)] lg:px-8">
        <div className="relative grid flex-1 items-center gap-8 pb-10 pt-10 sm:pb-14 sm:pt-14 lg:grid-cols-12 lg:py-16">
          {/* Globe: a large backdrop on phones/tablets, its own column on desktop */}
          <div
            className="animate-fade-up delay-2 pointer-events-none absolute -end-[42%] -top-[4%] aspect-square w-[118%] max-w-[640px] opacity-45 sm:-end-[24%] sm:top-0 sm:w-[78%] sm:opacity-55 md:-end-[14%] md:w-[66%] lg:pointer-events-auto lg:relative lg:end-auto lg:top-auto lg:order-last lg:col-span-4 lg:-me-28 lg:-ms-6 lg:w-auto lg:max-w-none lg:opacity-100 xl:-me-40"
          >
            <TradeGlobe
              className="h-full w-full"
              labels={{ origin: t.globe.origin, cities: t.globe.cities, aria: t.globe.aria }}
            />
          </div>
          {/* Keeps text readable over the globe on small screens */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/70 to-transparent rtl:bg-gradient-to-l lg:hidden"
          />

          {/* Text */}
          <div className="relative z-10 lg:col-span-8">
            <p className="animate-fade-up inline-flex max-w-full items-center gap-3 rounded-full border border-brand-white/15 bg-brand-black/60 py-1.5 pe-4 ps-1.5 text-xs font-medium text-brand-white/85 backdrop-blur">
              <span className="whitespace-nowrap rounded-full bg-brand-green px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-black">
                {h.badge}
              </span>
              <span className="truncate">
                {h.badgeText}
                <span className="hidden sm:inline"> · {h.badgeTextLong}</span>
              </span>
            </p>

            <h1 className="animate-fade-up delay-1 mt-7 text-[clamp(2.1rem,0.95rem+5.6vw,3.9rem)] font-extrabold leading-[1.06] tracking-tight sm:mt-8 lg:text-[min(5vw,4.5rem)] xl:text-[min(5vw,4.25rem)]">
              <span className="block">{h.line1}</span>{" "}
              <span className="block text-brand-green">
                {h.line2Lead}{" "}
                <span className="relative inline-block whitespace-nowrap">
                  {h.line2Mark}
                  {/* Logo arrow underline */}
                  <svg
                    viewBox="0 0 300 30"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="absolute -bottom-[0.18em] start-0 h-[0.26em] w-full rtl:-scale-x-100"
                  >
                    <path
                      className="draw-arc"
                      pathLength={1}
                      d="M3 26 C 80 6, 200 2, 296 12"
                      stroke="#22b53a"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="animate-fade-up delay-2 mt-8 max-w-xl text-base leading-relaxed text-brand-white/75 sm:mt-10 sm:text-lg">
              {h.intro}
            </p>

            <div className="animate-fade-up delay-3 mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
              <Link
                href={localizedHref(lang, "/contact#quote")}
                className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-brand-green px-8 text-base font-semibold text-brand-black shadow-[0_10px_40px_-10px_rgba(34,181,58,0.8)] transition hover:bg-brand-white sm:text-sm"
              >
                {t.common.requestQuote}
                <Arrow />
              </Link>
              <Link
                href={localizedHref(lang, "/services")}
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-brand-white/25 bg-brand-black/40 px-8 text-base font-semibold text-brand-white backdrop-blur transition hover:border-brand-green hover:text-brand-green sm:text-sm"
              >
                {h.exploreServices}
              </Link>
            </div>

            <ul className="animate-fade-up delay-4 mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium uppercase tracking-widest text-brand-white/60 sm:mt-10">
              <li className="flex items-center gap-2">
                <Icon name="ship" className="h-4 w-4 text-brand-green" /> {h.modes.sea}
              </li>
              <li className="flex items-center gap-2">
                <Icon name="plane" className="h-4 w-4 text-brand-green" /> {h.modes.air}
              </li>
              <li className="flex items-center gap-2">
                <Icon name="truck" className="h-4 w-4 text-brand-green" /> {h.modes.door}
              </li>
            </ul>
          </div>
        </div>

        {/* Highlights strip */}
        <dl className="animate-fade-up delay-5 relative grid border-t border-brand-white/10 md:grid-cols-3">
          {h.highlights.map((item, i) => (
            <div
              key={item.title}
              className="flex gap-4 border-b border-brand-white/10 py-6 last:border-b-0 md:border-b-0 md:border-s md:px-6 md:py-8 md:first:border-s-0 md:first:ps-0 lg:px-8"
            >
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                <Icon name={highlightIcons[i]} className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-widest text-brand-white">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-brand-white/65">{item.text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

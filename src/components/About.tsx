import Link from "next/link";
import Arrow from "@/components/Arrow";
import Reveal from "@/components/Reveal";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export default function About({ lang, t }: { lang: Locale; t: Dictionary }) {
  const a = t.about;

  return (
    <section className="relative border-b border-brand-white/10 bg-brand-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-28">
        <Reveal className="lg:col-span-4">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-green">
            <span className="h-px w-8 bg-brand-green" aria-hidden="true" />
            {a.eyebrow}
          </p>
          <p dir="ltr" aria-hidden="true" className="text-outline mt-8 hidden text-[9rem] font-black leading-none tracking-tighter lg:block">
            UMR
          </p>
        </Reveal>

        <div className="lg:col-span-8">
          <Reveal>
            <h2 className="text-[clamp(1.75rem,1.1rem+2.6vw,3rem)] font-bold leading-[1.15] tracking-tight">
              {a.title} <span className="text-brand-white/50">{a.muted}</span>
            </h2>
          </Reveal>

          <Reveal delay={100} className="mt-8 grid gap-6 text-base leading-relaxed text-brand-white/75 sm:mt-10 md:grid-cols-2 md:gap-8">
            <p>{a.p1}</p>
            <p>{a.p2}</p>
          </Reveal>

          <Reveal
            delay={150}
            className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-brand-white/10 bg-brand-white/10 sm:mt-14 sm:grid-cols-3"
          >
            {a.pillars.map((p) => (
              <div key={p.label} className="flex items-center gap-5 bg-brand-black p-5 sm:block sm:p-7">
                <p className="w-12 shrink-0 text-5xl font-extrabold leading-none text-brand-green sm:w-auto sm:text-6xl">
                  {p.value}
                </p>
                <p className="text-sm leading-snug text-brand-white/70 sm:mt-4">{p.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={200}>
            <Link
              href={localizedHref(lang, "/about")}
              className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-white sm:mt-10"
            >
              {a.link}
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

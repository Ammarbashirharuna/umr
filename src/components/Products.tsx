import Link from "next/link";
import Arrow from "@/components/Arrow";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { productCategories } from "@/lib/site";

export default function Products({ lang, t }: { lang: Locale; t: Dictionary }) {
  const p = t.products;

  return (
    <section className="relative overflow-hidden border-b border-brand-white/10 bg-brand-ink">
      <div aria-hidden="true" className="glow-green absolute -end-40 top-20 h-[500px] w-[500px] opacity-50" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionHeading eyebrow={p.eyebrow} title={p.title} muted={p.muted} />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-brand-white/70">{p.text}</p>
          </Reveal>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-brand-white/10 bg-brand-white/10 sm:mt-14 lg:grid-cols-4">
          {productCategories.map((c, i) => {
            const item = p.items[c.key];
            return (
              <Reveal as="li" key={c.key} delay={(i % 4) * 70} className="bg-brand-ink">
                <div className="group relative h-full min-w-0 p-4 transition-colors duration-300 hover:bg-brand-green min-[400px]:p-5 sm:p-8">
                  <Icon
                    name={c.icon}
                    className="h-8 w-8 text-brand-green transition-colors duration-300 group-hover:text-brand-black sm:h-9 sm:w-9"
                  />
                  <h3 className="mt-6 hyphens-auto break-words text-[15px] font-semibold leading-snug tracking-tight transition-colors group-hover:text-brand-black sm:mt-10 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 hyphens-auto break-words text-xs leading-relaxed text-brand-white/65 transition-colors group-hover:text-brand-black/75 sm:text-sm">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-8 text-center sm:mt-10">
          <Link
            href={localizedHref(lang, "/contact#quote")}
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-white"
          >
            {p.more}
            <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

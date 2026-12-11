import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { reasons } from "@/lib/site";

export default function WhyUs({ t }: { t: Dictionary }) {
  const w = t.why;

  return (
    <section className="relative border-b border-brand-white/10 bg-brand-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionHeading eyebrow={w.eyebrow} title={w.title} muted={w.muted} text={w.text} />
            </Reveal>
          </div>
        </div>

        <ul className="space-y-4 sm:space-y-5 lg:col-span-7">
          {reasons.map((r, i) => {
            const item = w.items[r.key];
            return (
              <Reveal as="li" key={r.key} delay={i * 80}>
                <div className="card-glow group flex gap-5 rounded-3xl border border-brand-white/10 bg-brand-panel/60 p-6 transition duration-300 hover:border-transparent sm:gap-6 sm:p-9">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-green/40 text-brand-green transition group-hover:bg-brand-green group-hover:text-brand-black">
                    <Icon name={r.icon} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-brand-white/70 sm:mt-3 sm:text-base">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { Dictionary } from "@/i18n/dictionaries/en";

export default function Faq({ t }: { t: Dictionary }) {
  const f = t.faq;

  return (
    <section className="border-b border-brand-white/10 bg-brand-ink">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-28">
        <Reveal className="lg:col-span-4">
          <SectionHeading eyebrow={f.eyebrow} title={f.title} muted={f.muted} />
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          <div className="border-t border-brand-white/10">
            {f.items.map((item, i) => (
              <details key={item.q} className="group border-b border-brand-white/10" open={i === 0}>
                <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-5 py-5 text-start text-base font-semibold tracking-tight transition hover:text-brand-green sm:py-6 sm:text-xl">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="faq-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-white/15 text-xl font-light transition duration-300"
                  >
                    +
                  </span>
                </summary>
                <p className="faq-body max-w-2xl pb-7 pe-4 text-[15px] leading-relaxed text-brand-white/70 sm:pe-14 sm:text-base">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

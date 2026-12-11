import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { Dictionary } from "@/i18n/dictionaries/en";

export default function Process({ t }: { t: Dictionary }) {
  const p = t.process;

  return (
    <section className="relative overflow-hidden border-b border-brand-white/10 bg-brand-black">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading eyebrow={p.eyebrow} title={p.title} muted={p.muted} />
        </Reveal>

        <Reveal className="relative mt-12 sm:mt-16 lg:mt-20">
          {/* Horizontal line (desktop) */}
          <div aria-hidden="true" className="absolute inset-x-0 top-7 hidden h-px bg-brand-white/10 lg:block">
            <div className="process-line h-full w-full bg-gradient-to-r from-brand-green via-brand-green to-brand-lime rtl:bg-gradient-to-l" />
          </div>
          {/* Vertical line (phones & tablets) */}
          <div aria-hidden="true" className="absolute bottom-7 start-7 top-7 w-px bg-brand-white/10 lg:hidden">
            <div className="process-line-y h-full w-full bg-gradient-to-b from-brand-green to-brand-lime" />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-8">
            {p.steps.map((step, i) => (
              <li key={step.title} className="flex gap-6 lg:block">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-brand-green/50 bg-brand-black text-lg font-bold text-brand-green shadow-[0_0_0_8px_#000]">
                  {i + 1}
                </span>
                <div className="pt-3 lg:pt-0">
                  <h3 className="text-lg font-semibold tracking-tight lg:mt-7">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-brand-white/70 lg:mt-3 lg:text-sm">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

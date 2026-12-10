import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { processSteps } from "@/lib/site";

export default function Process() {
  return (
    <section className="relative overflow-hidden border-b border-brand-white/10 bg-brand-black">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="Five clear steps."
            muted="No surprises along the way."
          />
        </Reveal>

        <Reveal className="relative mt-20">
          {/* Connecting line (desktop) */}
          <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-brand-white/10 lg:block">
            <div className="process-line h-full w-full bg-gradient-to-r from-brand-green via-brand-green to-brand-lime" />
          </div>

          <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {processSteps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-brand-green/50 bg-brand-black text-lg font-bold text-brand-green shadow-[0_0_0_8px_#000]">
                  {i + 1}
                </span>
                <h3 className="mt-7 text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-white/60">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

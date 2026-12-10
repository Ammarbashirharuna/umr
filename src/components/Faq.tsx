import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section className="border-b border-brand-white/10 bg-brand-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12 lg:py-32">
        <Reveal className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title="Questions," muted="answered." />
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          <div className="border-t border-brand-white/10">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-brand-white/10" open={i === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-7 text-left text-lg font-semibold tracking-tight transition hover:text-brand-green sm:text-xl">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-white/15 text-xl font-light transition duration-300"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-8 pr-12 text-base leading-relaxed text-brand-white/60">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

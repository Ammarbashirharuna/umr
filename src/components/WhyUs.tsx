import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { reasons } from "@/lib/site";

export default function WhyUs() {
  return (
    <section className="relative border-b border-brand-white/10 bg-brand-black">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionHeading
                eyebrow="Why UMR"
                title="Buying from abroad is risky."
                muted="We take the risk out of it."
                text="Wrong specs, unreliable suppliers and delayed cargo cost businesses money. Our job is to prevent those problems before they reach you."
              />
            </Reveal>
          </div>
        </div>

        <ul className="space-y-5 lg:col-span-7">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 80}>
              <div className="card-glow group flex gap-6 rounded-3xl border border-brand-white/10 bg-brand-panel/60 p-7 transition duration-300 hover:border-transparent sm:p-9">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-green/40 text-brand-green transition group-hover:bg-brand-green group-hover:text-brand-black">
                  <Icon name={r.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{r.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-white/60 sm:text-base">
                    {r.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

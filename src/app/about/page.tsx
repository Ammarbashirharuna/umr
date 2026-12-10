import type { Metadata } from "next";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhyUs from "@/components/WhyUs";
import CtaBand from "@/components/CtaBand";
import type { IconName } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about UMR Global Ventures, an import and export company in China helping businesses source, inspect and ship products worldwide.",
  alternates: { canonical: "/about" },
};

const values: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "shield",
    title: "Integrity",
    text: "We work in your interest. Honest pricing, honest feedback and no hidden arrangements with suppliers.",
  },
  {
    icon: "check",
    title: "Quality",
    text: "We would rather delay a shipment than send you goods that don't meet your requirements.",
  },
  {
    icon: "chat",
    title: "Communication",
    text: "You always know where your order stands, with regular updates in plain language.",
  },
  {
    icon: "globe",
    title: "Long-term partnership",
    text: "We aim to be your permanent team in China, not a one-off agent.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Your team on the ground"
        accent="in China."
        text="UMR Global Ventures connects businesses around the world with China's manufacturers. We make importing simpler, safer and more predictable."
      />

      {/* Story */}
      <section className="border-b border-brand-white/10 bg-brand-black">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12 lg:py-32">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Our Story" title="Why we exist." />
          </Reveal>
          <Reveal delay={100} className="space-y-6 text-base leading-relaxed text-brand-white/70 sm:text-lg lg:col-span-7">
            <p>
              China makes almost everything, but buying from thousands of miles away is
              hard. Finding the right factory, checking that it is real, making sure the
              goods match what you paid for and getting them shipped all take time,
              language skills and people on the ground.
            </p>
            <p>
              UMR Global Ventures was founded to solve exactly that. Operating from China,
              we act as an extension of your business: we search, negotiate, inspect and
              ship, then keep you informed at every step.
            </p>
            <p className="text-brand-white">
              Our goal is simple. You focus on selling. We take care of getting the right
              products to you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="border-b border-brand-white/10 bg-brand-ink">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 py-24 md:grid-cols-2 lg:py-32">
          <Reveal className="relative overflow-hidden rounded-3xl bg-brand-green p-10 text-brand-black sm:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-black/65">Mission</p>
            <p className="mt-6 text-2xl font-bold leading-snug sm:text-3xl">
              To make global trade simple, transparent and reliable for every business we serve.
            </p>
          </Reveal>
          <Reveal delay={100} className="rounded-3xl border border-brand-white/10 bg-brand-panel p-10 sm:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-green">Vision</p>
            <p className="mt-6 text-2xl font-bold leading-snug sm:text-3xl">
              To be the most trusted bridge between China&apos;s manufacturers and growing
              businesses worldwide.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-brand-white/10 bg-brand-black">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
          <Reveal>
            <SectionHeading eyebrow="Our Values" title="What you can expect" muted="from us." />
          </Reveal>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-brand-white/10 bg-brand-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="bg-brand-black p-8 sm:p-10">
                <Icon name={v.icon} className="h-9 w-9 text-brand-green" />
                <h3 className="mt-8 text-xl font-semibold tracking-tight">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-white/60">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <WhyUs />
      <CtaBand />
    </>
  );
}

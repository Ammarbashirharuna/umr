import Link from "next/link";
import Reveal from "@/components/Reveal";

const pillars = [
  { value: "1", label: "Team from enquiry to delivery" },
  { value: "2", label: "Freight modes: sea & air" },
  { value: "5", label: "Core services under one roof" },
];

export default function About() {
  return (
    <section className="relative border-b border-brand-white/10 bg-brand-black">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12 lg:py-32">
        <Reveal className="lg:col-span-4">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-green">
            <span className="h-px w-8 bg-brand-green" aria-hidden="true" />
            About Us
          </p>
          <p className="mt-8 hidden text-[9rem] font-black leading-none tracking-tighter text-outline lg:block">
            UMR
          </p>
        </Reveal>

        <div className="lg:col-span-8">
          <Reveal>
            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
              A trusted partner between{" "}
              <span className="text-brand-white/45">
                your business and China&apos;s manufacturers.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={100} className="mt-10 grid gap-8 text-base leading-relaxed text-brand-white/70 md:grid-cols-2">
            <p>
              UMR Global Ventures is an import and export company operating from China.
              We help businesses source quality products directly from manufacturers,
              without the complexity of doing it alone.
            </p>
            <p>
              From the first inquiry to final delivery, we manage supplier selection,
              quality control and logistics, so you deal with one dependable team
              instead of many.
            </p>
          </Reveal>

          <Reveal delay={150} className="mt-14 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-brand-white/10 bg-brand-white/10">
            {pillars.map((p) => (
              <div key={p.label} className="bg-brand-black p-5 sm:p-8">
                <p className="text-4xl font-extrabold text-brand-green sm:text-6xl">{p.value}</p>
                <p className="mt-3 text-xs leading-snug text-brand-white/60 sm:text-sm">{p.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={200}>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-white"
            >
              Learn more about us
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

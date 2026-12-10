import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/lib/site";

export default function Services() {
  return (
    <section className="relative border-b border-brand-white/10 bg-brand-ink">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title="Everything between the factory"
              muted="and your front door."
            />
          </Reveal>
          <Reveal delay={100}>
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-white"
            >
              View all services
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={i * 80}>
              <Link
                href={`/services#${service.slug}`}
                className="card-glow group flex h-full flex-col rounded-3xl border border-brand-white/10 bg-brand-panel p-8 transition duration-300 hover:-translate-y-1 hover:border-transparent"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green transition group-hover:bg-brand-green group-hover:text-brand-black">
                    <Icon name={service.icon} className="h-7 w-7" />
                  </span>
                  <span className="text-sm font-semibold tabular-nums text-brand-white/25">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-brand-white/60 sm:text-base">
                  {service.text}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-white/50 transition group-hover:text-brand-green">
                  Learn more
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}

          {/* Call-to-action tile */}
          <Reveal as="li" delay={services.length * 80}>
            <Link
              href="/contact#quote"
              className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl bg-brand-green p-8 text-brand-black transition duration-300 hover:-translate-y-1"
            >
              <svg
                viewBox="0 0 300 160"
                fill="none"
                aria-hidden="true"
                className="absolute -right-6 -top-4 w-64 opacity-25 transition-transform duration-500 group-hover:translate-x-2"
              >
                <path d="M10 150 C 70 40, 180 15, 280 60" stroke="#000" strokeWidth="10" strokeLinecap="round" />
                <path d="M245 30 L283 62 L240 84" stroke="#000" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="relative text-xs font-bold uppercase tracking-[0.25em] text-brand-black/65">
                Not sure what you need?
              </p>
              <div className="relative">
                <p className="text-2xl font-extrabold leading-tight sm:text-3xl">
                  Talk to us about your order.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-black px-5 py-2.5 text-sm font-semibold text-brand-white">
                  Get a quote
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Products from "@/components/Products";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { services, type IconName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product sourcing, supplier verification, quality inspection, freight and customs documentation from China, all handled by UMR Global Ventures.",
  alternates: { canonical: "/services" },
};

const shipping: { icon: IconName; title: string; best: string; text: string }[] = [
  {
    icon: "ship",
    title: "Sea Freight: FCL",
    best: "Large orders",
    text: "A full container for your goods only. The most cost-effective option for big volumes.",
  },
  {
    icon: "box",
    title: "Sea Freight: LCL",
    best: "Smaller orders",
    text: "Share container space with other cargo and pay only for the volume you use.",
  },
  {
    icon: "plane",
    title: "Air Freight",
    best: "Urgent or high-value goods",
    text: "Much faster than sea, ideal for samples, electronics and time-sensitive stock.",
  },
  {
    icon: "truck",
    title: "Door to Door",
    best: "Hands-off delivery",
    text: "Pickup at the factory through to delivery at your address, with clearance support.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="From factory floor"
        accent="to your door."
        text="Use one service or all of them. Either way, you get one accountable team managing your supply chain from China."
      />

      {/* Service jump links */}
      <nav aria-label="Services" className="sticky top-16 z-30 border-b border-brand-white/10 bg-brand-black/85 backdrop-blur-xl">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3 [scrollbar-width:none]">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="block rounded-full border border-brand-white/10 px-4 py-2 text-xs font-semibold text-brand-white/70 transition hover:border-brand-green hover:text-brand-green"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Detailed services */}
      <section className="bg-brand-black">
        <div className="mx-auto max-w-7xl px-6">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-36 gap-10 border-b border-brand-white/10 py-20 lg:grid-cols-12 lg:py-28"
            >
              <Reveal className="lg:col-span-5">
                <div className="flex items-center gap-5">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-green text-brand-black">
                    <Icon name={s.icon} className="h-8 w-8" />
                  </span>
                  <span className="text-outline text-6xl font-black tabular-nums">0{i + 1}</span>
                </div>
                <h2 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">{s.title}</h2>
              </Reveal>
              <Reveal delay={100} className="lg:col-span-7">
                <p className="text-lg leading-relaxed text-brand-white/70">{s.text}</p>
                <ul className="mt-8 grid gap-3">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-4 rounded-2xl border border-brand-white/10 bg-brand-panel/60 px-5 py-4"
                    >
                      <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
                      <span className="text-sm leading-relaxed text-brand-white/80 sm:text-base">{p}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${s.slug}#quote`}
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-white"
                >
                  Ask about {s.title.toLowerCase()}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* Shipping options */}
      <section className="border-b border-brand-white/10 bg-brand-ink">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
          <Reveal>
            <SectionHeading
              eyebrow="Shipping Options"
              title="The right route"
              muted="for every order."
              text="We compare options for every shipment and recommend the best balance of cost and speed."
            />
          </Reveal>
          <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shipping.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 80}>
                <div className="card-glow group flex h-full flex-col rounded-3xl border border-brand-white/10 bg-brand-panel p-8 transition duration-300 hover:-translate-y-1 hover:border-transparent">
                  <Icon name={m.icon} className="h-10 w-10 text-brand-green" />
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">{m.title}</h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-brand-green/80">
                    Best for: {m.best}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-brand-white/60">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Products />
      <CtaBand />
    </>
  );
}

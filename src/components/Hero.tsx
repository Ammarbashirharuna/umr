import Link from "next/link";
import Icon from "@/components/Icon";
import TradeGlobe from "@/components/TradeGlobe";
import type { IconName } from "@/lib/site";

const highlights: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "search",
    title: "Direct Sourcing",
    text: "Trusted manufacturers and suppliers across China.",
  },
  {
    icon: "check",
    title: "Quality Assurance",
    text: "Every order inspected before it leaves the factory.",
  },
  {
    icon: "ship",
    title: "End-to-End Logistics",
    text: "Shipping, customs and delivery handled for you.",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-brand-white/10 bg-brand-black">
      {/* Background texture */}
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,black,transparent)]"
      />
      <div aria-hidden="true" className="glow-green absolute -left-60 top-1/3 h-[560px] w-[560px] opacity-60" />

      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col px-6">
        <div className="grid flex-1 items-center gap-6 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
          {/* Text */}
          <div className="relative z-10 lg:col-span-8">
            <p className="animate-fade-up inline-flex items-center gap-3 rounded-full border border-brand-white/15 bg-brand-white/[0.03] py-1.5 pl-1.5 pr-4 text-xs font-medium text-brand-white/80 backdrop-blur">
              <span className="whitespace-nowrap rounded-full bg-brand-green px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-black">
                Import & Export
              </span>
              <span>
                Based in China<span className="hidden sm:inline"> · Shipping worldwide</span>
              </span>
            </p>

            <h1 className="animate-fade-up delay-1 mt-8 text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[min(5vw,4.5rem)]">
              <span className="lg:whitespace-nowrap">Sourcing from China.</span>
              <br />
              <span className="text-brand-green lg:whitespace-nowrap">
                Delivering{" "}
                <span className="relative inline-block">
                  worldwide.
                  {/* Logo arrow underline */}
                  <svg
                    viewBox="0 0 300 30"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-[0.28em] w-full sm:-bottom-3"
                  >
                    <path
                      className="draw-arc"
                      pathLength={1}
                      d="M3 26 C 80 6, 200 2, 296 12"
                      stroke="#22b53a"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="animate-fade-up delay-2 mt-10 max-w-xl text-base leading-relaxed text-brand-white/70 sm:text-lg">
              UMR Global Ventures is your team on the ground in China. We source, verify,
              inspect and ship quality products, so your business can trade with
              confidence.
            </p>

            <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact#quote"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-green px-8 py-4 text-sm font-semibold text-brand-black shadow-[0_10px_40px_-10px_rgba(34,181,58,0.8)] transition hover:bg-brand-white"
              >
                Request a Quote
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-brand-white/25 px-8 py-4 text-sm font-semibold text-brand-white transition hover:border-brand-green hover:text-brand-green"
              >
                Explore Services
              </Link>
            </div>

            <ul className="animate-fade-up delay-4 mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-widest text-brand-white/45">
              <li className="flex items-center gap-2">
                <Icon name="ship" className="h-4 w-4 text-brand-green" /> Sea freight
              </li>
              <li className="flex items-center gap-2">
                <Icon name="plane" className="h-4 w-4 text-brand-green" /> Air freight
              </li>
              <li className="flex items-center gap-2">
                <Icon name="truck" className="h-4 w-4 text-brand-green" /> Door to door
              </li>
            </ul>
          </div>

          {/* Globe */}
          <div className="animate-fade-up delay-2 relative mx-auto aspect-square w-full max-w-[460px] lg:col-span-4 lg:-ml-6 lg:-mr-28 lg:max-w-none xl:-mr-40">
            <TradeGlobe className="h-full w-full" />
          </div>
        </div>

        {/* Highlights strip */}
        <dl className="animate-fade-up delay-5 grid border-t border-brand-white/10 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 border-b border-brand-white/10 py-7 last:border-b-0 sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0"
            >
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-widest text-brand-white">
                  {item.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-brand-white/60">{item.text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

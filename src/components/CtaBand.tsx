import Link from "next/link";
import Reveal from "@/components/Reveal";
import { whatsappLink } from "@/lib/contact";

export default function CtaBand() {
  const wa = whatsappLink();

  return (
    <section className="bg-brand-black px-4 py-16 sm:px-6 lg:py-24">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-green px-8 py-16 text-brand-black sm:px-14 lg:px-20 lg:py-24">
        {/* Logo-style arrow arc */}
        <svg
          viewBox="0 0 600 300"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-32 w-[640px] max-w-none opacity-15 sm:-right-16 lg:-bottom-10"
        >
          <path
            d="M20 280 C 140 80, 360 30, 560 120"
            stroke="#000"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M500 70 L565 122 L492 158"
            stroke="#000"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="relative max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-black/70">
            Ready when you are
          </p>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Tell us what you need. We&apos;ll handle the rest.
          </h2>
          <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-brand-black/75 sm:text-lg">
            Send us the product, quantity and destination, and we&apos;ll come back with
            suppliers, pricing and a shipping plan.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact#quote"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-black px-8 py-4 text-sm font-semibold text-brand-white transition hover:bg-brand-white hover:text-brand-black"
            >
              Request a quote
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border-2 border-brand-black px-8 py-4 text-sm font-semibold transition hover:bg-brand-black hover:text-brand-white"
              >
                Chat on WhatsApp
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

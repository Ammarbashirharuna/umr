import Image from "next/image";
import Link from "next/link";
import { navLinks, services, siteConfig } from "@/lib/site";
import { whatsappLink } from "@/lib/contact";

export default function Footer() {
  const wa = whatsappLink();

  return (
    <footer className="relative overflow-hidden border-t border-brand-white/10 bg-brand-black">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-12 pt-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <Image
            src="/umr-logo.png"
            alt="UMR Global Ventures"
            width={719}
            height={320}
            className="h-12 w-auto"
          />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-brand-white/60">
            {siteConfig.tagline}
          </p>
          <Link
            href="/contact#quote"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand-white/20 px-5 py-2.5 text-sm font-semibold transition hover:border-brand-green hover:text-brand-green"
          >
            Request a quote <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
            Company
          </h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-brand-white/70 transition hover:text-brand-green"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
            Services
          </h3>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-sm text-brand-white/70 transition hover:text-brand-green"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
            Contact
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-brand-white/70">
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="break-all transition hover:text-brand-green"
              >
                {siteConfig.email}
              </a>
            </li>
            {siteConfig.phone && (
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="transition hover:text-brand-green"
                >
                  {siteConfig.phone}
                </a>
              </li>
            )}
            {wa && (
              <li>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-brand-green"
                >
                  WhatsApp
                </a>
              </li>
            )}
            <li>{siteConfig.location}</li>
          </ul>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="pointer-events-none select-none px-6">
        <p className="text-outline mx-auto max-w-7xl translate-y-[18%] text-center text-[22vw] font-black leading-none tracking-tighter md:text-[17vw]">
          UMR
        </p>
      </div>

      <div className="relative border-t border-brand-white/10 bg-brand-black">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-brand-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Import & Export · Sourcing · Logistics</p>
        </div>
      </div>
    </footer>
  );
}

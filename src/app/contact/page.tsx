import type { Metadata } from "next";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { siteConfig } from "@/lib/site";
import { whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Request a quote from UMR Global Ventures. Tell us what you need to source from China and where it should be delivered.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = whatsappLink();

  const channels = [
    {
      icon: "file" as const,
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    ...(siteConfig.phone
      ? [{ icon: "chat" as const, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` }]
      : []),
    ...(wa ? [{ icon: "chat" as const, label: "WhatsApp", value: "Chat with us", href: wa }] : []),
    { icon: "globe" as const, label: "Location", value: siteConfig.location, href: undefined },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about"
        accent="your next order."
        text="Tell us what you want to source and where it needs to go. We'll reply with options, pricing and a clear plan."
      />

      <section id="quote" className="scroll-mt-20 border-b border-brand-white/10 bg-brand-black">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:py-28">
          <Reveal className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Request a quote</h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-white/60 sm:text-base">
              The more detail you share (photos, links, specifications, target price), the
              faster and more accurate our quote will be.
            </p>

            <ul className="mt-10 space-y-4">
              {channels.map((c) => {
                const inner = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green transition group-hover:bg-brand-green group-hover:text-brand-black">
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-widest text-brand-white/45">
                        {c.label}
                      </span>
                      <span className="mt-1 block break-all text-sm font-medium text-brand-white sm:text-base">
                        {c.value}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-4 rounded-2xl border border-brand-white/10 p-4 transition hover:border-brand-green/50"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-4 rounded-2xl border border-brand-white/10 p-4">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <QuoteForm />
          </Reveal>
        </div>
      </section>

      <Faq />
    </>
  );
}

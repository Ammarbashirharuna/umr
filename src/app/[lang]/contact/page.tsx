import type { Metadata } from "next";
import { BreadcrumbSchema, FaqSchema } from "@/components/StructuredData";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { localeNames } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLang, pageMetadata, type LangParams } from "@/i18n/server";
import { productCategories, services, siteConfig, type IconName } from "@/lib/site";
import { telLink, whatsappLink } from "@/lib/contact";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await getLang(params);
  const t = await getDictionary(lang);
  return pageMetadata(lang, "/contact", t.meta.contact.title, t.meta.contact.description);
}

export default async function ContactPage({ params }: LangParams) {
  const lang = await getLang(params);
  const t = await getDictionary(lang);
  const c = t.contactPage;
  const wa = whatsappLink(t.common.whatsappMessage);

  const channels: { icon: IconName; label: string; value: string; href?: string; ltr?: boolean }[] = [
    { icon: "mail", label: c.email, value: siteConfig.email, href: `mailto:${siteConfig.email}`, ltr: true },
    ...(siteConfig.phone
      ? [{ icon: "phone" as const, label: c.phone, value: siteConfig.phone, href: telLink(siteConfig.phone), ltr: true }]
      : []),
    ...(wa ? [{ icon: "chat" as const, label: c.whatsapp, value: c.whatsappValue, href: wa }] : []),
    { icon: "pin", label: c.location, value: t.location },
  ];

  return (
    <>
      <BreadcrumbSchema lang={lang} homeLabel={t.common.home} name={t.contactPage.crumb} path="/contact" />
      <FaqSchema lang={lang} t={t} />
      <PageHero
        lang={lang}
        homeLabel={t.common.home}
        breadcrumbLabel={t.common.breadcrumb}
        crumb={c.crumb}
        title={c.title}
        accent={c.accent}
        text={c.text}
      />

      <section id="quote" className="scroll-mt-20 border-b border-brand-white/10 bg-brand-black">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-28">
          <Reveal className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{c.formTitle}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-brand-white/70 sm:text-base">{c.formText}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-10 lg:grid-cols-1">
              {channels.map((ch) => {
                const inner = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green transition group-hover:bg-brand-green group-hover:text-brand-black">
                      <Icon name={ch.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-widest text-brand-white/60">
                        {ch.label}
                      </span>
                      <span dir={ch.ltr ? "ltr" : undefined} className="mt-1 block break-all text-[15px] font-medium text-brand-white">
                        {ch.value}
                      </span>
                    </span>
                  </>
                );
                const box = "group flex min-h-16 items-center gap-4 rounded-2xl border border-brand-white/10 p-4";
                return (
                  <li key={ch.label}>
                    {ch.href ? (
                      <a
                        href={ch.href}
                        {...(ch.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={`${box} transition hover:border-brand-green/50`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={box}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <QuoteForm
              t={t.form}
              lang={lang}
              languageName={localeNames[lang]}
              serviceOptions={services.map((s) => ({ value: s.slug, label: t.services.items[s.slug].title }))}
              categoryOptions={productCategories.map((p) => ({ value: p.key, label: t.products.items[p.key].title }))}
            />
          </Reveal>
        </div>
      </section>

      <Faq t={t} />
    </>
  );
}

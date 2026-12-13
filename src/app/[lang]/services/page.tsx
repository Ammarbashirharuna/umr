import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/StructuredData";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Products from "@/components/Products";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ServicesNav from "@/components/ServicesNav";
import CtaBand from "@/components/CtaBand";
import { localizedHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLang, pageMetadata, type LangParams } from "@/i18n/server";
import { services, shippingModes } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await getLang(params);
  const t = await getDictionary(lang);
  return pageMetadata(lang, "/services", t.meta.services.title, t.meta.services.description);
}

export default async function ServicesPage({ params }: LangParams) {
  const lang = await getLang(params);
  const t = await getDictionary(lang);
  const sp = t.servicesPage;

  return (
    <>
      <BreadcrumbSchema lang={lang} homeLabel={t.common.home} name={t.servicesPage.crumb} path="/services" />
      <PageHero
        lang={lang}
        homeLabel={t.common.home}
        breadcrumbLabel={t.common.breadcrumb}
        crumb={sp.crumb}
        title={sp.title}
        accent={sp.accent}
        text={sp.text}
      />

      <ServicesNav
        label={sp.navLabel}
        items={services.map((s) => ({ slug: s.slug, title: t.services.items[s.slug].title }))}
      />

      {/* Detailed services */}
      <section className="bg-brand-black">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {services.map((s, i) => {
            const item = t.services.items[s.slug];
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="grid scroll-mt-[calc(8.5rem+env(safe-area-inset-top))] gap-6 border-b border-brand-white/10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24"
              >
                <Reveal className="lg:col-span-5">
                  <div className="flex items-center gap-5">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green text-brand-black sm:h-16 sm:w-16">
                      <Icon name={s.icon} className="h-7 w-7 sm:h-8 sm:w-8" />
                    </span>
                    <span dir="ltr" aria-hidden="true" className="text-outline text-5xl font-black tabular-nums sm:text-6xl">
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="mt-6 text-[clamp(1.6rem,1.1rem+2vw,2.25rem)] font-bold tracking-tight sm:mt-8">{item.title}</h2>
                </Reveal>
                <Reveal delay={100} className="lg:col-span-7">
                  <p className="text-base leading-relaxed text-brand-white/75 sm:text-lg">{item.text}</p>
                  <ul className="mt-6 grid gap-3 sm:mt-8">
                    {item.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-4 rounded-2xl border border-brand-white/10 bg-brand-panel/60 px-4 py-4 sm:px-5"
                      >
                        <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
                        <span className="text-[15px] leading-relaxed text-brand-white/85 sm:text-base">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={localizedHref(lang, `/contact?service=${s.slug}#quote`)}
                    className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-white sm:mt-8"
                  >
                    {sp.askAbout}
                    <Arrow />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* Shipping options */}
      <section className="border-b border-brand-white/10 bg-brand-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeading
              eyebrow={sp.shippingEyebrow}
              title={sp.shippingTitle}
              muted={sp.shippingMuted}
              text={sp.shippingText}
            />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {shippingModes.map((m, i) => {
              const item = sp.shipping[m.key];
              return (
                <Reveal as="li" key={m.key} delay={i * 80}>
                  <div className="card-glow group flex h-full flex-col rounded-3xl border border-brand-white/10 bg-brand-panel p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent sm:p-8">
                    <Icon name={m.icon} className="h-10 w-10 text-brand-green" />
                    <h3 className="mt-6 text-xl font-semibold tracking-tight sm:mt-8">{item.title}</h3>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-brand-green">
                      {sp.bestFor}: {item.best}
                    </p>
                    <p className="mt-4 text-[15px] leading-relaxed text-brand-white/70 sm:text-sm">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <Products lang={lang} t={t} />
      <CtaBand lang={lang} t={t} />
    </>
  );
}

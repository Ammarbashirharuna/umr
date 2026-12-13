import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/StructuredData";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhyUs from "@/components/WhyUs";
import CtaBand from "@/components/CtaBand";
import { getDictionary } from "@/i18n/dictionaries";
import { getLang, pageMetadata, type LangParams } from "@/i18n/server";
import { values } from "@/lib/site";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await getLang(params);
  const t = await getDictionary(lang);
  return pageMetadata(lang, "/about", t.meta.about.title, t.meta.about.description);
}

export default async function AboutPage({ params }: LangParams) {
  const lang = await getLang(params);
  const t = await getDictionary(lang);
  const a = t.aboutPage;

  return (
    <>
      <BreadcrumbSchema lang={lang} homeLabel={t.common.home} name={t.aboutPage.crumb} path="/about" />
      <PageHero
        lang={lang}
        homeLabel={t.common.home}
        breadcrumbLabel={t.common.breadcrumb}
        crumb={a.crumb}
        title={a.title}
        accent={a.accent}
        text={a.text}
      />

      {/* Story */}
      <section className="border-b border-brand-white/10 bg-brand-black">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-28">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow={a.storyEyebrow} title={a.storyTitle} />
          </Reveal>
          <Reveal delay={100} className="space-y-6 text-base leading-relaxed text-brand-white/75 sm:text-lg lg:col-span-7">
            {a.story.map((para, i) => (
              <p key={i} className={i === a.story.length - 1 ? "text-brand-white" : undefined}>
                {para}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="border-b border-brand-white/10 bg-brand-ink">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-16 sm:px-6 sm:py-20 md:grid-cols-2 md:gap-5 lg:px-8 lg:py-28">
          <Reveal className="relative overflow-hidden rounded-3xl bg-brand-green p-7 text-brand-black sm:p-12 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-black/70">{a.missionLabel}</p>
            <p className="mt-5 text-[clamp(1.35rem,1rem+1.4vw,1.875rem)] font-bold leading-snug sm:mt-6">{a.mission}</p>
          </Reveal>
          <Reveal delay={100} className="rounded-3xl border border-brand-white/10 bg-brand-panel p-7 sm:p-12 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-green">{a.visionLabel}</p>
            <p className="mt-5 text-[clamp(1.35rem,1rem+1.4vw,1.875rem)] font-bold leading-snug sm:mt-6">{a.vision}</p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-brand-white/10 bg-brand-black">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <Reveal>
            <SectionHeading eyebrow={a.valuesEyebrow} title={a.valuesTitle} muted={a.valuesMuted} />
          </Reveal>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-brand-white/10 bg-brand-white/10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const item = a.values[v.key];
              return (
                <Reveal as="li" key={v.key} delay={i * 80} className="bg-brand-black p-6 sm:p-8 lg:p-10">
                  <Icon name={v.icon} className="h-9 w-9 text-brand-green" />
                  <h3 className="mt-6 text-xl font-semibold tracking-tight sm:mt-8">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-brand-white/70 sm:text-sm">{item.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <Process t={t} />
      <WhyUs t={t} />
      <CtaBand lang={lang} t={t} />
    </>
  );
}

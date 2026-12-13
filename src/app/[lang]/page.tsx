import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Products from "@/components/Products";
import WhyUs from "@/components/WhyUs";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { FaqSchema } from "@/components/StructuredData";
import { getDictionary } from "@/i18n/dictionaries";
import { getLang, pageMetadata, type LangParams } from "@/i18n/server";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await getLang(params);
  const t = await getDictionary(lang);
  return {
    title: { absolute: t.meta.title },
    ...pageMetadata(lang, "/", t.meta.title, t.meta.description),
  };
}

export default async function Home({ params }: LangParams) {
  const lang = await getLang(params);
  const t = await getDictionary(lang);

  return (
    <>
      <FaqSchema lang={lang} t={t} />
      <Hero lang={lang} t={t} />
      <Marquee t={t} />
      <About lang={lang} t={t} />
      <Services lang={lang} t={t} />
      <Process t={t} />
      <Products lang={lang} t={t} />
      <WhyUs t={t} />
      <Faq t={t} />
      <CtaBand lang={lang} t={t} />
    </>
  );
}

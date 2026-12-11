import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { defaultLocale, hasLocale, localizedHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/** Translated 404 page. The language comes from the /[lang] part of the address. */
export default async function NotFound() {
  const requested = await rootLang();
  const lang = hasLocale(requested) ? requested : defaultLocale;
  const t = await getDictionary(lang);
  const n = t.notFound;

  return (
    <section className="relative overflow-hidden bg-brand-black">
      <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center sm:px-6">
        <p dir="ltr" aria-hidden="true" className="text-outline text-[clamp(7rem,4rem+14vw,12rem)] font-black leading-none tracking-tighter">
          404
        </p>
        <h1 className="mt-6 text-[clamp(1.75rem,1.2rem+2.2vw,2.5rem)] font-bold tracking-tight">
          {n.title} <span className="text-brand-green">{n.accent}</span>
        </h1>
        <p className="mt-5 text-brand-white/70">{n.text}</p>
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href={localizedHref(lang, "/")}
            className="inline-flex min-h-14 items-center justify-center rounded-full bg-brand-green px-8 text-base font-semibold text-brand-black transition hover:bg-brand-white sm:text-sm"
          >
            {n.home}
          </Link>
          <Link
            href={localizedHref(lang, "/contact")}
            className="inline-flex min-h-14 items-center justify-center rounded-full border border-brand-white/25 px-8 text-base font-semibold transition hover:border-brand-green hover:text-brand-green sm:text-sm"
          >
            {n.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { localizedHref, type Locale } from "@/i18n/config";

export default function PageHero({
  lang,
  homeLabel,
  breadcrumbLabel,
  crumb,
  title,
  accent,
  text,
}: {
  lang: Locale;
  homeLabel: string;
  breadcrumbLabel: string;
  crumb: string;
  title: string;
  accent?: string;
  text: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-brand-white/10 bg-brand-black">
      <div
        className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)] rtl:[mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="glow-green absolute -end-40 -top-40 h-[520px] w-[520px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <nav aria-label={breadcrumbLabel} className="animate-fade-up text-xs text-brand-white/60">
          <ol className="flex items-center gap-2">
            <li>
              <Link href={localizedHref(lang, "/")} className="inline-flex min-h-8 items-center transition hover:text-brand-green">
                {homeLabel}
              </Link>
            </li>
            <li aria-hidden="true" className="rtl:-scale-x-100">/</li>
            <li aria-current="page" className="text-brand-white/85">
              {crumb}
            </li>
          </ol>
        </nav>
        <h1 className="animate-fade-up delay-1 mt-6 max-w-4xl text-[clamp(2.2rem,1.1rem+4.6vw,4.5rem)] font-bold leading-[1.06] tracking-tight sm:mt-8">
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-brand-green">{accent}</span>
            </>
          )}
        </h1>
        <p className="animate-fade-up delay-2 mt-6 max-w-2xl text-base leading-relaxed text-brand-white/70 sm:mt-8 sm:text-lg">
          {text}
        </p>
      </div>
    </section>
  );
}

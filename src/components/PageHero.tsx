import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  accent,
  text,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-brand-white/10 bg-brand-black">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" aria-hidden="true" />
      <div className="glow-green absolute -right-40 -top-40 h-[520px] w-[520px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 lg:pb-28 lg:pt-24">
        <nav aria-label="Breadcrumb" className="animate-fade-up text-xs text-brand-white/50">
          <Link href="/" className="transition hover:text-brand-green">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-brand-white/80">{eyebrow}</span>
        </nav>
        <h1 className="animate-fade-up delay-1 mt-8 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-brand-green">{accent}</span>
            </>
          )}
        </h1>
        <p className="animate-fade-up delay-2 mt-8 max-w-2xl text-base leading-relaxed text-brand-white/65 sm:text-lg">
          {text}
        </p>
      </div>
    </section>
  );
}

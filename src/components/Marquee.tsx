import type { Dictionary } from "@/i18n/dictionaries/en";
import { productCategories } from "@/lib/site";

export default function Marquee({ t }: { t: Dictionary }) {
  const items = [...productCategories.map((c) => t.products.items[c.key].title), ...t.marquee.extras];
  const row = [...items, ...items];

  return (
    <section
      aria-label={t.marquee.label}
      className="relative overflow-hidden border-b border-brand-white/10 bg-brand-green py-4 text-brand-black sm:py-5"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap sm:gap-10">
        {row.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-8 text-base font-extrabold uppercase tracking-tight sm:gap-10 sm:text-2xl"
          >
            {item}
            <svg viewBox="0 0 24 24" className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true">
              <path
                d="M3 16 C 8 7, 15 6, 21 10 M17 6.5 21 10 16.5 12.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        ))}
      </div>
    </section>
  );
}

import { productCategories } from "@/lib/site";

export default function Marquee() {
  const items = [
    ...productCategories.map((c) => c.title),
    "Sea Freight",
    "Air Freight",
    "Quality Inspection",
  ];
  const row = [...items, ...items];

  return (
    <section
      aria-label="What we handle"
      className="relative overflow-hidden border-b border-brand-white/10 bg-brand-green py-5 text-brand-black"
    >
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-10 text-lg font-extrabold uppercase tracking-tight sm:text-2xl"
          >
            {item}
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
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

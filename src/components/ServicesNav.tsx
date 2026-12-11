"use client";

import { useEffect, useRef, useState } from "react";

/** Sticky in-page navigation for /services that highlights the section in view. */
export default function ServicesNav({
  label,
  items,
}: {
  label: string;
  items: { slug: string; title: string }[];
}) {
  const [active, setActive] = useState(items[0]?.slug);
  const scrollerRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.slug))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  // Keep the active pill visible inside the horizontal scroller (without scrolling the page)
  useEffect(() => {
    const scroller = scrollerRef.current;
    const pill = scroller?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    if (!scroller || !pill) return;
    const p = pill.getBoundingClientRect();
    const r = scroller.getBoundingClientRect();
    const delta = p.left + p.width / 2 - (r.left + r.width / 2);
    if (Math.abs(delta) > 4) scroller.scrollBy({ left: delta, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label={label}
      className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-30 border-b border-brand-white/10 bg-brand-black/85 backdrop-blur-xl"
    >
      <ul ref={scrollerRef} className="fade-x mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-6 lg:px-8">
        {items.map((s) => {
          const isActive = s.slug === active;
          return (
            <li key={s.slug} className="shrink-0" data-slug={s.slug}>
              <a
                href={`#${s.slug}`}
                aria-current={isActive ? "location" : undefined}
                className={`flex min-h-11 items-center whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition ${
                  isActive
                    ? "border-brand-green bg-brand-green text-brand-black"
                    : "border-brand-white/15 text-brand-white/75 hover:border-brand-green hover:text-brand-green"
                }`}
              >
                {s.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

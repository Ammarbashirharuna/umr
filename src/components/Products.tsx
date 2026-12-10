import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { productCategories } from "@/lib/site";

export default function Products() {
  return (
    <section className="relative overflow-hidden border-b border-brand-white/10 bg-brand-ink">
      <div aria-hidden="true" className="glow-green absolute -right-40 top-20 h-[500px] w-[500px] opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Products We Source"
              title="If it's made in China,"
              muted="we can help you get it."
            />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-brand-white/60">
              These are the categories our clients ask for most. Looking for something
              else? Send us the details and we&apos;ll find the right manufacturer.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-brand-white/10 bg-brand-white/10 lg:grid-cols-4">
          {productCategories.map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i % 4) * 70} className="bg-brand-ink">
              <div className="group relative h-full overflow-hidden p-6 transition-colors duration-300 hover:bg-brand-green sm:p-8">
                <Icon
                  name={c.icon}
                  className="h-9 w-9 text-brand-green transition-colors duration-300 group-hover:text-brand-black"
                />
                <h3 className="mt-10 text-base font-semibold tracking-tight transition-colors group-hover:text-brand-black sm:text-xl">
                  {c.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-brand-white/55 transition-colors group-hover:text-brand-black/75 sm:text-sm">
                  {c.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 text-center">
          <Link
            href="/contact#quote"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-white"
          >
            Ask about another product
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

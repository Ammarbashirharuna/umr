"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Arrow from "@/components/Arrow";
import { LanguageDropdown, LanguageGrid, type LanguageOption } from "@/components/LanguageSwitcher";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { navLinks } from "@/lib/site";

type Props = {
  lang: Locale;
  t: Pick<Dictionary, "nav" | "common" | "language">;
  languages: LanguageOption[];
};

export default function Header({ lang, t, languages }: Props) {
  const pathname = usePathname() ?? `/${lang}`;
  const [scrolled, setScrolled] = useState(false);
  // The menu is "open for this page" — navigating anywhere closes it automatically.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const close = () => setOpenAt(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu if the screen grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpenAt(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // While open: lock page scroll, trap focus, Escape closes. Restore focus on close.
  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      if (wasOpen.current) menuButtonRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    const focusables = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      );
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpenAt(null);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    const target = localizedHref(lang, href);
    return href === "/" ? pathname === target : pathname.startsWith(target);
  };

  const logo = (
    <Link
      href={localizedHref(lang, "/")}
      className="flex shrink-0 items-center"
      onClick={close}
      aria-label={t.common.homeAria}
    >
      <Image
        src="/umr-logo.png"
        alt={t.common.logoAlt}
        width={719}
        height={320}
        priority
        className={`w-auto transition-[height] duration-300 ${scrolled ? "h-8" : "h-8 lg:h-10"}`}
      />
    </Link>
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
          scrolled
            ? "border-brand-white/10 bg-brand-black/85 backdrop-blur-xl"
            : "border-transparent bg-brand-black"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[height] duration-300 sm:px-6 lg:px-8 ${
            scrolled ? "h-16" : "h-16 lg:h-20"
          }`}
        >
          {logo}

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.label}>
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.key}
                  href={localizedHref(lang, link.href)}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex h-11 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition xl:px-4 ${
                    active ? "text-brand-white" : "text-brand-white/70 hover:text-brand-white"
                  }`}
                >
                  {t.nav[link.key]}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3.5 bottom-1.5 h-0.5 rounded-full bg-brand-green transition-transform duration-300 xl:inset-x-4 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageDropdown current={lang} languages={languages} label={t.language.choose} />

            <Link
              href={localizedHref(lang, "/contact#quote")}
              className="group hidden h-11 items-center gap-2 whitespace-nowrap rounded-full bg-brand-green px-5 text-sm font-semibold text-brand-black transition hover:bg-brand-white lg:inline-flex"
            >
              {t.common.getQuote}
              <Arrow />
            </Link>

            {/* Mobile / tablet menu button */}
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenAt(pathname)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-white/20 transition hover:border-brand-white/40 lg:hidden"
            >
              <span className="relative block h-3.5 w-5" aria-hidden="true">
                <span className="absolute start-0 top-0 h-0.5 w-5 rounded bg-brand-white" />
                <span className="absolute start-0 top-1.5 h-0.5 w-5 rounded bg-brand-white" />
                <span className="absolute start-0 top-3 h-0.5 w-3.5 rounded bg-brand-white" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {open && (
        <div
          ref={dialogRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.mobileLabel}
          className="animate-fade-in fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-brand-black pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] lg:hidden"
        >
          <div aria-hidden="true" className="glow-green pointer-events-none absolute -end-40 -top-40 h-[480px] w-[480px] opacity-60" />
          <div className="relative mx-auto flex h-16 w-full max-w-7xl shrink-0 items-center justify-between px-5 sm:px-6">
            {logo}
            <button
              type="button"
              onClick={close}
              aria-label={t.nav.closeMenu}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-white/20"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label={t.nav.mobileLabel} className="relative mx-auto w-full max-w-7xl flex-1 px-5 pb-8 pt-4 sm:px-6">
            <ul>
              {navLinks.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <li key={link.key} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                    <Link
                      href={localizedHref(lang, link.href)}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`group flex min-h-16 items-center justify-between border-b border-brand-white/10 text-[clamp(1.5rem,1.1rem+2vw,2rem)] font-semibold ${
                        active ? "text-brand-green" : "text-brand-white"
                      }`}
                    >
                      {t.nav[link.key]}
                      <Arrow className="text-brand-white/40" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href={localizedHref(lang, "/contact#quote")}
              onClick={close}
              className="group mt-8 flex min-h-14 items-center justify-center gap-2 rounded-full bg-brand-green px-6 text-base font-semibold text-brand-black"
            >
              {t.common.getQuote}
              <Arrow />
            </Link>

            <div className="mt-10">
              <LanguageGrid current={lang} languages={languages} label={t.language.label} onNavigate={close} />
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

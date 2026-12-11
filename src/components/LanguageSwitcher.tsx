"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";

export type LanguageOption = { code: Locale; name: string; short: string };

/** "/fr/services" + "ar" → "/ar/services" */
export function swapLocale(pathname: string, to: Locale) {
  const parts = pathname.split("/");
  parts[1] = to;
  return parts.join("/") || `/${to}`;
}

function rememberLocale(code: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
}

/** Shared click handler: remember the choice and keep ?query and #hash. */
function useSwitch() {
  const router = useRouter();
  return (e: React.MouseEvent, code: Locale, href: string) => {
    rememberLocale(code);
    const extra = window.location.search + window.location.hash;
    if (extra) {
      e.preventDefault();
      router.push(href + extra);
    }
  };
}

/** Compact dropdown for the header. */
export function LanguageDropdown({
  current,
  languages,
  label,
}: {
  current: Locale;
  languages: LanguageOption[];
  label: string;
}) {
  const pathname = usePathname() ?? `/${current}`;
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname; // closes automatically when the page changes
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const onSwitch = useSwitch();
  const currentOption = languages.find((l) => l.code === current);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpenAt(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Move focus into the list when it opens
  useEffect(() => {
    if (!open) return;
    const items = listRef.current?.querySelectorAll<HTMLAnchorElement>("a");
    const active = listRef.current?.querySelector<HTMLAnchorElement>('a[aria-current="true"]');
    (active ?? items?.[0])?.focus();
  }, [open]);

  function onKeyDown(e: React.KeyboardEvent) {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    const index = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "Escape") {
      e.preventDefault();
      setOpenAt(null);
      buttonRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(index + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(index - 1 + items.length) % items.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    } else if (e.key === "Tab") {
      setOpenAt(null);
    }
  }

  return (
    <div ref={wrapRef} className="relative" onKeyDown={open ? onKeyDown : undefined}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${currentOption?.name ?? current}`}
        onClick={() => setOpenAt(open ? null : pathname)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            setOpenAt(pathname);
          }
        }}
        className={`flex h-11 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition ${
          open
            ? "border-brand-green text-brand-green"
            : "border-brand-white/20 text-brand-white/85 hover:border-brand-white/40 hover:text-brand-white"
        }`}
      >
        <Icon name="globe" className="h-[18px] w-[18px]" />
        <span>{currentOption?.short}</span>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          aria-label={label}
          className="animate-fade-in absolute end-0 top-[calc(100%+0.5rem)] z-50 w-56 overflow-hidden rounded-2xl border border-brand-white/10 bg-brand-panel/95 p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl"
        >
          {languages.map((l) => {
            const href = swapLocale(pathname, l.code);
            const active = l.code === current;
            return (
              <li key={l.code}>
                <Link
                  href={href}
                  lang={l.code}
                  hrefLang={l.code}
                  aria-current={active ? "true" : undefined}
                  onClick={(e) => onSwitch(e, l.code, href)}
                  className={`flex min-h-11 items-center justify-between gap-3 rounded-xl px-3.5 text-sm transition focus:outline-none focus-visible:bg-brand-white/10 ${
                    active
                      ? "bg-brand-green/10 font-semibold text-brand-green"
                      : "text-brand-white/85 hover:bg-brand-white/[0.06] hover:text-brand-white"
                  }`}
                >
                  <span>{l.name}</span>
                  {active ? (
                    <Icon name="check" className="h-[18px] w-[18px]" />
                  ) : (
                    <span className="text-xs font-semibold text-brand-white/50" aria-hidden="true">
                      {l.code.toUpperCase()}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Large tap-target grid for the mobile menu. */
export function LanguageGrid({
  current,
  languages,
  label,
  onNavigate,
}: {
  current: Locale;
  languages: LanguageOption[];
  label: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname() ?? `/${current}`;
  const onSwitch = useSwitch();

  return (
    <div>
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-white/60">
        <Icon name="globe" className="h-4 w-4 text-brand-green" />
        {label}
      </p>
      <ul className="mt-4 grid grid-cols-2 gap-2 min-[400px]:grid-cols-3">
        {languages.map((l) => {
          const href = swapLocale(pathname, l.code);
          const active = l.code === current;
          return (
            <li key={l.code}>
              <Link
                href={href}
                lang={l.code}
                hrefLang={l.code}
                aria-current={active ? "true" : undefined}
                onClick={(e) => {
                  onSwitch(e, l.code, href);
                  onNavigate?.();
                }}
                className={`flex min-h-12 items-center justify-center rounded-xl border px-3 text-sm font-semibold transition ${
                  active
                    ? "border-brand-green bg-brand-green text-brand-black"
                    : "border-brand-white/15 text-brand-white/85 active:bg-brand-white/10"
                }`}
              >
                {l.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

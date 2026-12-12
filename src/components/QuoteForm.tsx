"use client";

import { useEffect, useRef, useState } from "react";
import Arrow from "@/components/Arrow";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fmt } from "@/i18n/config";
import { siteConfig } from "@/lib/site";
import { mailtoLink, whatsappLink } from "@/lib/contact";

/**
 * Request-a-quote form.
 *
 * Submits to /api/quote, which emails the request to the company inbox and
 * sends the visitor a confirmation in their language (see src/app/api/quote).
 * If sending fails, the visitor is offered a ready-written email instead.
 */

type Option = { value: string; label: string };

type Props = {
  t: Dictionary["form"];
  lang: string;
  languageName: string;
  serviceOptions: Option[];
  categoryOptions: Option[];
};

// 16px+ text on phones stops iOS Safari from zooming in when a field is tapped
const inputBase =
  "w-full rounded-xl border bg-brand-black/60 px-4 py-3.5 text-base text-brand-white placeholder:text-brand-white/45 transition focus:outline-none focus:ring-2 sm:text-[15px]";
const inputOk = "border-brand-white/15 focus:border-brand-green focus:ring-brand-green/30";
const inputErr = "border-red-400/80 focus:border-red-400 focus:ring-red-400/30";
const labelClass = "mb-2 block text-xs font-semibold uppercase tracking-widest text-brand-white/70";

const REQUIRED = ["name", "email", "country", "details"] as const;
type FieldName = (typeof REQUIRED)[number];

type Status = "idle" | "sending" | "sent" | "error";

export default function QuoteForm({ t, lang, languageName, serviceOptions, categoryOptions }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const startedAt = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const [fallbackHref, setFallbackHref] = useState(`mailto:${siteConfig.email}`);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const hasWhatsApp = Boolean(siteConfig.whatsapp);

  // Preselect a service when arriving from /contact?service=...
  useEffect(() => {
    startedAt.current = Date.now();
    const s = new URLSearchParams(window.location.search).get("service");
    if (s && serviceRef.current && serviceOptions.some((x) => x.value === s)) {
      serviceRef.current.value = s;
    }
  }, [serviceOptions]);

  function validateField(el: HTMLInputElement | HTMLTextAreaElement): string | undefined {
    if (el.validity.valueMissing || !el.value.trim()) return t.errors.required;
    if (el.validity.typeMismatch) return t.errors.email;
    return undefined;
  }

  function onBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const name = e.target.name as FieldName;
    if (!REQUIRED.includes(name)) return;
    setErrors((prev) => ({ ...prev, [name]: validateField(e.target) }));
  }

  function validateAll(): boolean {
    const form = formRef.current;
    if (!form) return false;
    const next: Partial<Record<FieldName, string>> = {};
    let first: HTMLElement | null = null;
    for (const name of REQUIRED) {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;
      if (!el) continue;
      const error = validateField(el);
      if (error) {
        next[name] = error;
        first ??= el;
      }
    }
    setErrors(next);
    first?.focus();
    return !first;
  }

  function buildMessage(form: HTMLFormElement) {
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const label = (opts: Option[], v: string) =>
      v === "other" ? t.other : v === "full" ? t.fullService : (opts.find((o) => o.value === v)?.label ?? v);
    const line = (title: string, value: string) => (value ? `${title}: ${value}` : null);

    const lines = [
      `${t.message.language}: ${languageName}`,
      "",
      line(t.name, get("name")),
      line(t.company, get("company")),
      line(t.email, get("email")),
      line(t.phone, get("phone")),
      line(t.country, get("country")),
      "",
      line(t.service, label(serviceOptions, get("service"))),
      line(t.category, label(categoryOptions, get("category"))),
      line(t.quantity, get("quantity")),
      line(t.shipping, t.shippingOptions[get("shipping") as keyof typeof t.shippingOptions] ?? get("shipping")),
      "",
      `${t.message.details}:`,
      get("details"),
    ].filter((l): l is string => l !== null);

    return {
      subject: fmt(t.subject, { category: label(categoryOptions, get("category")), name: get("name") }),
      body: lines.join("\n"),
    };
  }

  function sendWhatsApp() {
    const form = formRef.current;
    if (!form || !validateAll()) return;
    const { subject, body } = buildMessage(form);
    const href = whatsappLink(`${subject}\n\n${body}`);
    if (href) window.open(href, "_blank", "noopener,noreferrer");
  }

  async function submit() {
    const form = formRef.current;
    if (!form || status === "sending" || !validateAll()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    const { subject, body } = buildMessage(form);
    setFallbackHref(mailtoLink(subject, body));
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang, elapsed: Date.now() - startedAt.current }),
      });
      const result = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string };
      if (!res.ok || !result.ok) throw new Error(String(res.status));
      setReference(result.reference ?? "");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field = (name: FieldName) => ({
    name,
    id: name,
    required: true,
    "aria-required": true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onBlur,
    className: `${inputBase} ${errors[name] ? inputErr : inputOk}`,
  });

  const errorText = (name: FieldName) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-red-300" role="alert">
        <span aria-hidden="true">!</span> {errors[name]}
      </p>
    ) : null;

  if (status === "sent") {
    return (
      <div className="flex min-h-[480px] flex-col items-center justify-center rounded-3xl border border-brand-green/40 bg-brand-panel p-8 text-center sm:p-10" role="status" aria-live="polite">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-green text-3xl text-brand-black" aria-hidden="true">
          ✓
        </span>
        <h3 className="mt-8 text-2xl font-bold tracking-tight">{t.successTitle}</h3>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-brand-white/75">{t.successText}</p>
        {reference && (
          <p className="mt-6 rounded-xl bg-brand-black/60 px-4 py-2.5 text-sm text-brand-white/70">
            {t.reference}:{" "}
            <span dir="ltr" className="font-semibold text-brand-green">
              {reference}
            </span>
          </p>
        )}
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 min-h-12 rounded-full border border-brand-white/20 px-6 text-sm font-semibold transition hover:border-brand-green hover:text-brand-green"
        >
          {t.back}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      aria-busy={status === "sending"}
      className="relative rounded-3xl border border-brand-white/10 bg-brand-panel p-5 sm:p-8 lg:p-10"
    >
      <p className="mb-6 text-sm text-brand-white/60">{t.requiredHint}</p>

      {/* Spam trap: invisible to people, tempting to bots */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            {t.name} <span className="text-brand-green" aria-hidden="true">*</span>
          </label>
          <input {...field("name")} type="text" autoComplete="name" enterKeyHint="next" placeholder={t.namePh} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>{t.company}</label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            enterKeyHint="next"
            className={`${inputBase} ${inputOk}`}
            placeholder={t.companyPh}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            {t.email} <span className="text-brand-green" aria-hidden="true">*</span>
          </label>
          <input
            {...field("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            dir="ltr"
            placeholder={t.emailPh}
          />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>{t.phone}</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            dir="ltr"
            className={`${inputBase} ${inputOk} rtl:text-right`}
            placeholder={t.phonePh}
          />
        </div>
        <div>
          <label htmlFor="country" className={labelClass}>
            {t.country} <span className="text-brand-green" aria-hidden="true">*</span>
          </label>
          <input {...field("country")} type="text" autoComplete="country-name" enterKeyHint="next" placeholder={t.countryPh} />
          {errorText("country")}
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>{t.service}</label>
          <select
            ref={serviceRef}
            id="service"
            name="service"
            defaultValue={serviceOptions[0]?.value}
            className={`${inputBase} ${inputOk} select-chevron appearance-none pe-11`}
          >
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
            <option value="full">{t.fullService}</option>
          </select>
        </div>
        <div>
          <label htmlFor="category" className={labelClass}>{t.category}</label>
          <select
            id="category"
            name="category"
            defaultValue={categoryOptions[0]?.value}
            className={`${inputBase} ${inputOk} select-chevron appearance-none pe-11`}
          >
            {categoryOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
            <option value="other">{t.other}</option>
          </select>
        </div>
        <div>
          <label htmlFor="quantity" className={labelClass}>{t.quantity}</label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            enterKeyHint="next"
            className={`${inputBase} ${inputOk}`}
            placeholder={t.quantityPh}
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={labelClass}>{t.shipping}</legend>
        <div className="flex flex-wrap gap-2">
          {(["sea", "air", "unsure"] as const).map((key) => (
            <label key={key} className="cursor-pointer">
              <input type="radio" name="shipping" value={key} defaultChecked={key === "unsure"} className="peer sr-only" />
              <span className="flex min-h-11 items-center rounded-full border border-brand-white/15 px-5 text-sm text-brand-white/75 transition peer-checked:border-brand-green peer-checked:bg-brand-green peer-checked:font-semibold peer-checked:text-brand-black peer-focus-visible:ring-2 peer-focus-visible:ring-brand-green peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-brand-panel">
                {t.shippingOptions[key]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="details" className={labelClass}>
          {t.details} <span className="text-brand-green" aria-hidden="true">*</span>
        </label>
        <textarea {...field("details")} rows={5} placeholder={t.detailsPh} />
        {errorText("details")}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-brand-green px-8 text-base font-semibold text-brand-black transition hover:bg-brand-white active:scale-[0.99] disabled:cursor-wait disabled:opacity-80 disabled:hover:bg-brand-green sm:text-sm"
        >
          {status === "sending" ? (
            <>
              <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-brand-black/30 border-t-brand-black" />
              {t.sending}
            </>
          ) : (
            <>
              {t.submit}
              <Arrow />
            </>
          )}
        </button>
        {hasWhatsApp && (
          <button
            type="button"
            onClick={sendWhatsApp}
            className="inline-flex min-h-14 flex-1 items-center justify-center rounded-full border border-brand-white/20 px-8 text-base font-semibold transition hover:border-brand-green hover:text-brand-green sm:text-sm"
          >
            {t.sendWhatsApp}
          </button>
        )}
      </div>
      {status === "error" && (
        <p role="alert" className="mt-5 rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-3.5 text-sm leading-relaxed text-red-200">
          {t.error}{" "}
          <a href={fallbackHref} dir="ltr" className="font-semibold text-brand-white underline underline-offset-4">
            {siteConfig.email}
          </a>
        </p>
      )}
      <p className="mt-4 text-xs leading-relaxed text-brand-white/55">{fmt(t.note, { email: siteConfig.email })}</p>
    </form>
  );
}

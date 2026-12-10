"use client";

import { useEffect, useRef, useState } from "react";
import { productCategories, services, siteConfig } from "@/lib/site";
import { mailtoLink, whatsappLink } from "@/lib/contact";

/**
 * Request-a-quote form.
 *
 * There is no server/email backend yet, so on submit it opens the visitor's
 * email app (or WhatsApp, if a number is set in src/lib/site.ts) with the
 * enquiry already written out. To receive submissions directly instead,
 * connect a service such as Formspree, Resend or a Server Action later.
 */

const inputClass =
  "w-full rounded-xl border border-brand-white/15 bg-brand-black/60 px-4 py-3.5 text-sm text-brand-white placeholder:text-brand-white/30 transition focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/30";

const labelClass = "mb-2 block text-xs font-semibold uppercase tracking-widest text-brand-white/60";

type Status = "idle" | "sent";

export default function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const serviceRef = useRef<HTMLSelectElement>(null);
  const hasWhatsApp = Boolean(siteConfig.whatsapp);

  // Preselect a service when arriving from /contact?service=...
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("service");
    if (s && serviceRef.current && services.some((x) => x.slug === s)) {
      serviceRef.current.value = s;
    }
  }, []);

  function buildMessage(form: HTMLFormElement) {
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const serviceTitle = services.find((s) => s.slug === get("service"))?.title ?? get("service");

    const optional = (key: string, label: string) => (get(key) ? `${label}: ${get(key)}` : null);
    const lines = [
      `Name: ${get("name")}`,
      optional("company", "Company"),
      `Email: ${get("email")}`,
      optional("phone", "Phone / WhatsApp"),
      `Destination country: ${get("country")}`,
      "",
      `Service needed: ${serviceTitle}`,
      `Product category: ${get("category")}`,
      optional("quantity", "Quantity"),
      `Preferred shipping: ${get("shipping")}`,
      "",
      "Details:",
      get("details"),
    ].filter((l): l is string => l !== null);

    return {
      subject: `Quote request: ${get("category")} (${get("name")})`,
      body: lines.join("\n"),
    };
  }

  function send(channel: "email" | "whatsapp") {
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) return;
    const { subject, body } = buildMessage(form);
    const href =
      channel === "whatsapp" ? whatsappLink(`${subject}\n\n${body}`) : mailtoLink(subject, body);
    if (!href) return;
    if (channel === "whatsapp") {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = href;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="flex min-h-[520px] flex-col items-center justify-center rounded-3xl border border-brand-green/40 bg-brand-panel p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-green text-3xl text-brand-black">
          ✓
        </span>
        <h3 className="mt-8 text-2xl font-bold tracking-tight">Almost done!</h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-white/65">
          Your request has been written out in a new message. Just press <strong>send</strong>{" "}
          and we&apos;ll get back to you as soon as possible. If nothing opened, email us directly at{" "}
          <a href={`mailto:${siteConfig.email}`} className="font-semibold text-brand-green underline-offset-4 hover:underline">
            {siteConfig.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 rounded-full border border-brand-white/20 px-6 py-3 text-sm font-semibold transition hover:border-brand-green hover:text-brand-green"
        >
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={(e) => {
        e.preventDefault();
        send("email");
      }}
      className="rounded-3xl border border-brand-white/10 bg-brand-panel p-6 sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Full name *</label>
          <input id="name" name="name" required autoComplete="name" className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>Company</label>
          <input id="company" name="company" autoComplete="organization" className={inputClass} placeholder="Company name (optional)" />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email *</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} placeholder="+234 ..." />
        </div>
        <div>
          <label htmlFor="country" className={labelClass}>Destination country *</label>
          <input id="country" name="country" required autoComplete="country-name" className={inputClass} placeholder="Where should we ship to?" />
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>Service needed</label>
          <select
            id="service"
            name="service"
            ref={serviceRef}
            defaultValue={services[0].slug}
            className={inputClass}
          >
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>{s.title}</option>
            ))}
            <option value="Full service (all of the above)">Full service (all of the above)</option>
          </select>
        </div>
        <div>
          <label htmlFor="category" className={labelClass}>Product category</label>
          <select id="category" name="category" className={inputClass} defaultValue={productCategories[0].title}>
            {productCategories.map((c) => (
              <option key={c.title} value={c.title}>{c.title}</option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="quantity" className={labelClass}>Estimated quantity</label>
          <input id="quantity" name="quantity" className={inputClass} placeholder="e.g. 500 units, 1 × 40ft container" />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={labelClass}>Preferred shipping</legend>
        <div className="flex flex-wrap gap-2">
          {["Sea freight", "Air freight", "Not sure yet"].map((opt, i) => (
            <label key={opt} className="cursor-pointer">
              <input type="radio" name="shipping" value={opt} defaultChecked={i === 2} className="peer sr-only" />
              <span className="block rounded-full border border-brand-white/15 px-5 py-2.5 text-sm text-brand-white/70 transition peer-checked:border-brand-green peer-checked:bg-brand-green peer-checked:font-semibold peer-checked:text-brand-black peer-focus-visible:ring-2 peer-focus-visible:ring-brand-green">
                {opt}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="details" className={labelClass}>Product details *</label>
        <textarea
          id="details"
          name="details"
          required
          rows={5}
          className={`${inputClass} resize-y`}
          placeholder="Describe the product, specifications, target price, and any links or references."
        />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-green px-8 py-4 text-sm font-semibold text-brand-black transition hover:bg-brand-white"
        >
          Send quote request
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </button>
        {hasWhatsApp && (
          <button
            type="button"
            onClick={() => send("whatsapp")}
            className="inline-flex flex-1 items-center justify-center rounded-full border border-brand-white/20 px-8 py-4 text-sm font-semibold transition hover:border-brand-green hover:text-brand-green"
          >
            Send via WhatsApp
          </button>
        )}
      </div>
      <p className="mt-4 text-xs text-brand-white/40">
        Submitting opens your email app with your request filled in, ready to send.
      </p>
    </form>
  );
}

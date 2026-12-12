import { hasLocale, localeDirection, localeNames, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { companyEmail, customerEmail, type QuoteData } from "@/lib/email/templates";
import { productCategories, services, siteConfig } from "@/lib/site";

/**
 * POST /api/quote — receives the quote form and emails it.
 *
 * Environment variables (set them in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY          required — from resend.com → API Keys
 *   QUOTE_TO_EMAIL          optional — where requests go (default: siteConfig.email)
 *   QUOTE_FROM_EMAIL        optional — sender of the notification
 *   CONFIRMATION_FROM_EMAIL optional — sender of the customer confirmation
 *   QUOTE_TIMEZONE          optional — time zone for the "received at" time (default Africa/Lagos)
 */

const RESEND_URL = process.env.RESEND_API_URL ?? "https://api.resend.com/emails";
const TO = process.env.QUOTE_TO_EMAIL ?? siteConfig.email;
const FROM = process.env.QUOTE_FROM_EMAIL ?? "UMR Website <website@umrglobalventures.com>";
const CONFIRM_FROM = process.env.CONFIRMATION_FROM_EMAIL ?? `UMR Global Ventures <${siteConfig.email}>`;
const TIMEZONE = process.env.QUOTE_TIMEZONE ?? "Africa/Lagos";

const LIMITS = {
  name: 100,
  company: 120,
  email: 160,
  phone: 40,
  country: 80,
  quantity: 120,
  shipping: 60,
  details: 5000,
} as const;

const EMAIL_RE = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[^\s@<>()[\],;:"]{2,}$/;

/* ---------------- simple per-instance rate limit ---------------- */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

/* ---------------- helpers ---------------- */
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\u0000/g, "").trim().slice(0, max) : "";

const oneLine = (v: string) => v.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim();

function makeReference() {
  const d = new Date();
  const date = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `UMR-${date}-${rand}`;
}

async function sendEmail(payload: Record<string, unknown>, apiKey: string, idempotencyKey: string) {
  const res = await fetch(RESEND_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Resend ${res.status}: ${detail.slice(0, 300)}`);
  }
}

const json = (body: unknown, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "invalid" }, 400);
  }

  // Spam traps: a hidden field humans never fill, and a minimum time on the page.
  // Bots get a fake "success" so they don't learn anything.
  const honeypot = clean(body.website, 200);
  const elapsed = Number(body.elapsed ?? 0);
  if (honeypot || (Number.isFinite(elapsed) && elapsed > 0 && elapsed < 2500)) {
    return json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return json({ ok: false, error: "rate_limited" }, 429);

  const langRaw = clean(body.lang, 5);
  const lang: Locale = hasLocale(langRaw) ? langRaw : "en";

  const name = oneLine(clean(body.name, LIMITS.name));
  const email = oneLine(clean(body.email, LIMITS.email)).toLowerCase();
  const country = oneLine(clean(body.country, LIMITS.country));
  const details = clean(body.details, LIMITS.details);
  if (!name || !country || !details || !EMAIL_RE.test(email)) {
    return json({ ok: false, error: "invalid" }, 400);
  }

  const company = oneLine(clean(body.company, LIMITS.company));
  const phone = oneLine(clean(body.phone, LIMITS.phone));
  const quantity = oneLine(clean(body.quantity, LIMITS.quantity));
  const shippingKey = clean(body.shipping, LIMITS.shipping);
  const serviceKey = clean(body.service, 40);
  const categoryKey = clean(body.category, 40);

  // Labels: English for the company inbox, the visitor's language for their confirmation.
  const [en, t] = await Promise.all([getDictionary("en"), getDictionary(lang)]);
  const serviceLabel = (dict: typeof en) =>
    services.some((s) => s.slug === serviceKey)
      ? dict.services.items[serviceKey as (typeof services)[number]["slug"]].title
      : dict.form.fullService;
  const categoryLabel = (dict: typeof en) =>
    productCategories.some((c) => c.key === categoryKey)
      ? dict.products.items[categoryKey as (typeof productCategories)[number]["key"]].title
      : dict.form.other;

  const shippingLabel = (dict: typeof en) =>
    shippingKey in dict.form.shippingOptions
      ? dict.form.shippingOptions[shippingKey as keyof typeof dict.form.shippingOptions]
      : oneLine(shippingKey);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[quote] RESEND_API_KEY is not set — cannot send email.");
    return json({ ok: false, error: "not_configured" }, 503);
  }

  const origin = new URL(request.url).origin;
  const logoUrl = `${origin}/umr-logo.png`;
  const reference = makeReference();
  const receivedAt =
    new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: TIMEZONE,
    }).format(new Date()) + ` (${TIMEZONE.split("/").pop()?.replace("_", " ")} time)`;

  const data: QuoteData = {
    reference,
    receivedAt,
    languageName: lang === "en" ? "English" : `${localeNames[lang]} (${lang.toUpperCase()})`,
    lang,
    name,
    company,
    email,
    phone,
    country,
    service: serviceLabel(en),
    category: categoryLabel(en),
    quantity,
    shipping: shippingLabel(en),
    details,
    pageUrl: `${siteConfig.url}/${lang}/contact`,
  };

  // 1) Notify the company — this one must succeed.
  try {
    const mail = companyEmail(data, logoUrl);
    await sendEmail(
      {
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
        tags: [{ name: "type", value: "quote_request" }],
      },
      apiKey,
      `${reference}-company`,
    );
  } catch (err) {
    console.error("[quote] Failed to send company email:", err);
    return json({ ok: false, error: "send_failed" }, 502);
  }

  // 2) Confirm to the customer in their language — nice to have; never fails the request.
  try {
    const safeName = name.replace(/https?:\/\/\S+|www\.\S+|[<>]/gi, "").trim().slice(0, 60) || "";
    const mail = customerEmail(
      t.email,
      {
        reference,
        name: safeName,
        service: serviceLabel(t),
        category: categoryLabel(t),
        country,
        lang,
      },
      localeDirection[lang],
      logoUrl,
      siteConfig.url,
      TO,
    );
    await sendEmail(
      {
        from: CONFIRM_FROM,
        to: [email],
        reply_to: TO,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
        tags: [{ name: "type", value: "quote_confirmation" }],
      },
      apiKey,
      `${reference}-customer`,
    );
  } catch (err) {
    console.warn("[quote] Confirmation email failed (request was still delivered):", err);
  }

  return json({ ok: true, reference });
}

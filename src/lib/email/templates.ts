import "server-only";

/**
 * Email templates for the quote form.
 * Built with tables + inline styles so they look right in Gmail, Outlook,
 * Zoho, Apple Mail and on phones.
 */

const C = {
  black: "#000000",
  ink: "#0b0f0c",
  green: "#22b53a",
  greenDark: "#178a2b",
  text: "#1a1d1b",
  muted: "#5f6661",
  line: "#e6e9e7",
  soft: "#f4f6f5",
  page: "#eef1ef",
};

const FONT = "'Montserrat','Segoe UI',Helvetica,Arial,sans-serif";

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const nl2br = (value: string) => escapeHtml(value).replace(/\r?\n/g, "<br>");

type Row = { label: string; value: string; href?: string; ltr?: boolean };

function rowsTable(rows: Row[], dir: "ltr" | "rtl" = "ltr") {
  const align = dir === "rtl" ? "right" : "left";
  return rows
    .filter((r) => r.value)
    .map(
      (r, i) => `
      <tr>
        <td style="padding:12px 0;${i ? `border-top:1px solid ${C.line};` : ""}width:38%;vertical-align:top;font:600 12px/1.5 ${FONT};color:${C.muted};text-transform:uppercase;letter-spacing:.06em;text-align:${align};">${escapeHtml(r.label)}</td>
        <td style="padding:12px 0;${i ? `border-top:1px solid ${C.line};` : ""}vertical-align:top;font:500 15px/1.5 ${FONT};color:${C.text};text-align:${align};"${r.ltr ? ' dir="ltr"' : ""}>${
          r.href
            ? `<a href="${escapeHtml(r.href)}" style="color:${C.greenDark};text-decoration:none;font-weight:600;">${escapeHtml(r.value)}</a>`
            : escapeHtml(r.value)
        }</td>
      </tr>`,
    )
    .join("");
}

function card(title: string, inner: string, dir: "ltr" | "rtl" = "ltr") {
  const align = dir === "rtl" ? "right" : "left";
  return `
  <tr><td style="padding:0 32px 20px;" class="px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.line};border-radius:14px;">
      <tr><td style="padding:18px 22px 6px;font:700 13px/1.4 ${FONT};color:${C.greenDark};text-transform:uppercase;letter-spacing:.12em;text-align:${align};">${escapeHtml(title)}</td></tr>
      <tr><td style="padding:0 22px 8px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${inner}</table>
      </td></tr>
    </table>
  </td></tr>`;
}

function button(label: string, href: string, variant: "primary" | "secondary" = "primary") {
  const primary = variant === "primary";
  return `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 10px 0;padding:13px 24px;border-radius:999px;background:${primary ? C.green : "#ffffff"};border:2px solid ${primary ? C.green : C.black};color:${C.black};font:700 14px/1 ${FONT};text-decoration:none;">${escapeHtml(label)}</a>`;
}

function layout({
  lang,
  dir,
  preheader,
  badge,
  logoUrl,
  body,
  footer,
}: {
  lang: string;
  dir: "ltr" | "rtl";
  preheader: string;
  badge: string;
  logoUrl: string;
  body: string;
  footer: string;
}) {
  const align = dir === "rtl" ? "right" : "left";
  const opposite = dir === "rtl" ? "left" : "right";
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>UMR Global Ventures</title>
<style>
  @media (max-width:620px){ .px{padding-left:20px !important;padding-right:20px !important} .h1{font-size:24px !important} }
  a{color:${C.greenDark}}
</style>
</head>
<body style="margin:0;padding:0;background:${C.page};-webkit-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};">
    <tr><td align="center" style="padding:28px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border-radius:18px;overflow:hidden;" dir="${dir}">
        <!-- Header -->
        <tr><td style="background:${C.black};padding:22px 32px;" class="px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="text-align:${align};"><img src="${escapeHtml(logoUrl)}" width="108" height="48" alt="UMR Global Ventures" style="display:block;border:0;height:48px;width:108px;${dir === "rtl" ? "margin-left:auto;" : ""}"></td>
              <td style="text-align:${opposite};"><span style="display:inline-block;padding:7px 14px;border-radius:999px;background:${C.green};color:${C.black};font:700 11px/1 ${FONT};text-transform:uppercase;letter-spacing:.1em;">${escapeHtml(badge)}</span></td>
            </tr>
          </table>
        </td></tr>
        <tr><td style="height:4px;background:${C.green};line-height:4px;font-size:0;">&nbsp;</td></tr>
        ${body}
        <!-- Footer -->
        <tr><td style="padding:22px 32px 28px;border-top:1px solid ${C.line};background:${C.soft};font:400 12px/1.6 ${FONT};color:${C.muted};text-align:${align};" class="px">${footer}</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

/* ------------------------------------------------------------------ */
/* 1. Notification to the company inbox                                */
/* ------------------------------------------------------------------ */

export type QuoteData = {
  reference: string;
  receivedAt: string; // already formatted
  languageName: string;
  lang: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  category: string;
  quantity: string;
  shipping: string;
  details: string;
  pageUrl: string;
};

export function companyEmail(d: QuoteData, logoUrl: string) {
  const subject = `New quote request: ${d.category} · ${d.name}${d.country ? ` (${d.country})` : ""}`;
  const phoneDigits = d.phone.replace(/[^\d]/g, "");
  const replyHref = `mailto:${d.email}?subject=${encodeURIComponent(`Re: Your quote request (${d.reference}) | UMR Global Ventures`)}`;

  const body = `
  <tr><td style="padding:30px 32px 8px;" class="px">
    <p style="margin:0 0 6px;font:600 12px/1.4 ${FONT};color:${C.muted};text-transform:uppercase;letter-spacing:.12em;">${escapeHtml(d.receivedAt)} · ${escapeHtml(d.reference)}</p>
    <h1 class="h1" style="margin:0;font:800 28px/1.2 ${FONT};color:${C.text};">New quote request</h1>
    <p style="margin:10px 0 0;font:400 15px/1.6 ${FONT};color:${C.muted};"><strong style="color:${C.text};">${escapeHtml(d.name)}</strong>${d.company ? ` from <strong style="color:${C.text};">${escapeHtml(d.company)}</strong>` : ""} wants a quote for <strong style="color:${C.text};">${escapeHtml(d.category)}</strong>${d.country ? `, delivered to <strong style="color:${C.text};">${escapeHtml(d.country)}</strong>` : ""}.</p>
  </td></tr>

  <tr><td style="padding:18px 32px 22px;" class="px">
    ${button(`Reply to ${d.name.split(" ")[0] || "customer"}`, replyHref)}
    ${phoneDigits.length >= 7 ? button("WhatsApp", `https://wa.me/${phoneDigits}`, "secondary") : ""}
  </td></tr>

  ${card(
    "Contact",
    rowsTable([
      { label: "Name", value: d.name },
      { label: "Company", value: d.company },
      { label: "Email", value: d.email, href: `mailto:${d.email}`, ltr: true },
      { label: "Phone / WhatsApp", value: d.phone, href: phoneDigits ? `tel:+${phoneDigits}` : undefined, ltr: true },
      { label: "Destination", value: d.country },
    ]),
  )}

  ${card(
    "Request",
    rowsTable([
      { label: "Service", value: d.service },
      { label: "Product category", value: d.category },
      { label: "Quantity", value: d.quantity },
      { label: "Shipping", value: d.shipping },
      { label: "Customer language", value: d.languageName },
    ]),
  )}

  <tr><td style="padding:0 32px 28px;" class="px">
    <p style="margin:0 0 10px;font:700 13px/1.4 ${FONT};color:${C.greenDark};text-transform:uppercase;letter-spacing:.12em;">Product details</p>
    <div style="padding:18px 20px;background:${C.soft};border-left:4px solid ${C.green};border-radius:10px;font:400 15px/1.7 ${FONT};color:${C.text};" dir="auto">${nl2br(d.details)}</div>
  </td></tr>`;

  const footer = `Sent from the quote form at <a href="${escapeHtml(d.pageUrl)}" style="color:${C.greenDark};">${escapeHtml(d.pageUrl.replace(/^https?:\/\//, ""))}</a>.<br>
  Press <strong>Reply</strong> to answer ${escapeHtml(d.name)} directly. The customer received an automatic confirmation in ${escapeHtml(d.languageName)}.`;

  const html = layout({
    lang: "en",
    dir: "ltr",
    preheader: `${d.name}${d.country ? ` (${d.country})` : ""} requested a quote for ${d.category}.`,
    badge: "Quote request",
    logoUrl,
    body,
    footer,
  });

  const line = (label: string, value: string) => (value ? `${label}: ${value}` : null);
  const text = [
    `NEW QUOTE REQUEST · ${d.reference}`,
    d.receivedAt,
    "",
    "CONTACT",
    line("Name", d.name),
    line("Company", d.company),
    line("Email", d.email),
    line("Phone / WhatsApp", d.phone),
    line("Destination", d.country),
    "",
    "REQUEST",
    line("Service", d.service),
    line("Product category", d.category),
    line("Quantity", d.quantity),
    line("Shipping", d.shipping),
    line("Customer language", d.languageName),
    "",
    "PRODUCT DETAILS",
    d.details,
    "",
    `Sent from ${d.pageUrl}. Reply to this email to answer the customer.`,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  return { subject, html, text };
}

/* ------------------------------------------------------------------ */
/* 2. Confirmation to the customer (in their language)                 */
/* ------------------------------------------------------------------ */

export type ConfirmationStrings = {
  subject: string;
  badge: string;
  heading: string; // contains {name}
  intro: string;
  referenceLabel: string;
  summaryTitle: string;
  serviceLabel: string;
  categoryLabel: string;
  destinationLabel: string;
  nextTitle: string;
  steps: string[];
  replyNote: string;
  signoff: string;
  team: string;
  footer: string;
};

export function customerEmail(
  s: ConfirmationStrings,
  d: Pick<QuoteData, "reference" | "name" | "service" | "category" | "country" | "lang">,
  dir: "ltr" | "rtl",
  logoUrl: string,
  siteUrl: string,
  companyEmailAddress: string,
) {
  const align = dir === "rtl" ? "right" : "left";
  const heading = d.name
    ? s.heading.replace("{name}", d.name)
    : s.heading.replace(/[,،，]?\s*\{name\}/, "");

  const steps = s.steps
    .map(
      (step, i) => `
      <tr>
        <td style="width:40px;padding:8px 0;vertical-align:top;">
          <span style="display:inline-block;width:28px;height:28px;border-radius:50%;background:${C.green};color:${C.black};font:700 13px/28px ${FONT};text-align:center;">${i + 1}</span>
        </td>
        <td style="padding:12px 0 8px;vertical-align:top;font:400 15px/1.6 ${FONT};color:${C.text};text-align:${align};">${escapeHtml(step)}</td>
      </tr>`,
    )
    .join("");

  const body = `
  <tr><td style="padding:32px 32px 6px;text-align:${align};" class="px">
    <h1 class="h1" style="margin:0;font:800 28px/1.3 ${FONT};color:${C.text};">${escapeHtml(heading)}</h1>
    <p style="margin:12px 0 0;font:400 16px/1.7 ${FONT};color:${C.muted};">${escapeHtml(s.intro)}</p>
    <p style="margin:18px 0 0;display:inline-block;padding:9px 14px;border-radius:10px;background:${C.soft};font:600 13px/1.4 ${FONT};color:${C.text};">${escapeHtml(s.referenceLabel)}: <span dir="ltr" style="color:${C.greenDark};">${escapeHtml(d.reference)}</span></p>
  </td></tr>
  <tr><td style="height:18px;line-height:18px;font-size:0;">&nbsp;</td></tr>
  ${card(
    s.summaryTitle,
    rowsTable(
      [
        { label: s.serviceLabel, value: d.service },
        { label: s.categoryLabel, value: d.category },
        { label: s.destinationLabel, value: d.country },
      ],
      dir,
    ),
    dir,
  )}
  <tr><td style="padding:4px 32px 8px;text-align:${align};" class="px">
    <p style="margin:0 0 6px;font:700 13px/1.4 ${FONT};color:${C.greenDark};text-transform:uppercase;letter-spacing:.12em;">${escapeHtml(s.nextTitle)}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}">${steps}</table>
  </td></tr>
  <tr><td style="padding:14px 32px 30px;text-align:${align};" class="px">
    <p style="margin:0 0 18px;font:400 15px/1.7 ${FONT};color:${C.text};">${escapeHtml(s.replyNote)}</p>
    <p style="margin:0;font:400 15px/1.7 ${FONT};color:${C.text};">${escapeHtml(s.signoff)}<br><strong>${escapeHtml(s.team)}</strong><br><a href="mailto:${escapeHtml(companyEmailAddress)}" dir="ltr" style="color:${C.greenDark};text-decoration:none;">${escapeHtml(companyEmailAddress)}</a> · <a href="${escapeHtml(siteUrl)}" dir="ltr" style="color:${C.greenDark};text-decoration:none;">${escapeHtml(siteUrl.replace(/^https?:\/\//, ""))}</a></p>
  </td></tr>`;

  let html = layout({
    lang: d.lang,
    dir,
    preheader: s.intro,
    badge: s.badge,
    logoUrl,
    body,
    footer: escapeHtml(s.footer),
  });
  // Letter-spacing breaks the joined Arabic script in some email apps
  if (dir === "rtl") html = html.replace(/letter-spacing:[^;"]+;?/g, "");

  const text = [
    heading,
    "",
    s.intro,
    `${s.referenceLabel}: ${d.reference}`,
    "",
    `${s.summaryTitle}:`,
    `- ${s.serviceLabel}: ${d.service}`,
    `- ${s.categoryLabel}: ${d.category}`,
    d.country ? `- ${s.destinationLabel}: ${d.country}` : null,
    "",
    `${s.nextTitle}:`,
    ...s.steps.map((step, i) => `${i + 1}. ${step}`),
    "",
    s.replyNote,
    "",
    s.signoff,
    s.team,
    companyEmailAddress,
    siteUrl,
    "",
    s.footer,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  return { subject: s.subject, html, text };
}

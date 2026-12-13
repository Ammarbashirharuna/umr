# UMR Global Ventures website

Marketing website for UMR Global Ventures, an import & export company operating from China.
Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Edit company details

**`src/lib/site.ts`** holds the settings that are the same in every language:

- `siteConfig`: email, **phone**, **WhatsApp number** (digits only, e.g. `8613800000000`), domain
- the order and icons of services, product categories, etc.
- `tradeRoutes`: the coordinates of the cities shown on the animated hero globe

## Languages

The site is available in **English, Hausa, العربية (Arabic, right-to-left), Français and 中文**.
Every page lives under its language: `/en`, `/ha/about`, `/ar/services`, `/fr/contact`, `/zh`…
Visiting `/` sends people to their browser's language (or the one they picked last time).

- All wording is in **`src/i18n/dictionaries/`**: `en.ts` is the master copy; `ha.ts`, `ar.ts`, `fr.ts`, `zh.ts` are the translations.
  To change a sentence, edit it in each file. TypeScript reports an error if a language is missing a text.
- The non-English files were machine-assisted. **Have a native speaker review them before launch.**
- To add a language: add its code to `src/i18n/config.ts` (and its name/direction there),
  copy `en.ts` to a new file, translate it, and register it in `src/i18n/dictionaries/index.ts`.

When `whatsapp` is set, a floating WhatsApp button, a "Chat on WhatsApp" button and a
"Send via WhatsApp" option on the quote form appear automatically.

## Pages

| Route              | File                                 |
| ------------------ | ------------------------------------ |
| `/[lang]`          | `src/app/[lang]/page.tsx`            |
| `/[lang]/about`    | `src/app/[lang]/about/page.tsx`      |
| `/[lang]/services` | `src/app/[lang]/services/page.tsx`   |
| `/[lang]/contact`  | `src/app/[lang]/contact/page.tsx`    |
| 404                | `src/app/[lang]/not-found.tsx`       |
| language redirect  | `src/proxy.ts`                       |

## Quote form (emails)

When someone submits the form on `/[lang]/contact`, `src/app/api/quote/route.ts`:

1. checks the details and filters out spam (hidden trap field, minimum time on page, rate limit),
2. emails a branded summary to **info@umrglobalventures.com** (press *Reply* to answer the customer),
3. emails the customer a confirmation in their language, with a reference number like `UMR-20261212-AB12`.

Email designs: `src/lib/email/templates.ts`. Confirmation wording: the `email` section of each file in `src/i18n/dictionaries/`.

Sending uses [Resend](https://resend.com) (free plan: 3,000 emails/month). Setup:

1. Create a Resend account → **Domains → Add domain** → `umrglobalventures.com` → **Sign in to Cloudflare** to add the DNS records automatically (they go on `send.` and `resend._domainkey`, so your Zoho mail is not affected).
2. **API Keys → Create** (sending access) and copy the key.
3. Vercel → Project → **Settings → Environment Variables**: add `RESEND_API_KEY` (Production + Preview), then **redeploy**.

Without the key, the form shows a friendly message offering a pre-written email instead, so the site never breaks.
See `.env.example` for optional settings.

## SEO

- Every page has a translated title/description, a canonical URL on `https://www.umrglobalventures.com`,
  hreflang links for all 5 languages, and the share image `public/og-image.jpg` (1200×630).
- Structured data for Google (`src/components/StructuredData.tsx`): Organization + services, WebSite,
  FAQ, and breadcrumbs.
- `sitemap.xml` (all pages × 5 languages) and `robots.txt` are generated automatically.
- Add your social media links to `sameAs` in `src/lib/seo.ts` once they exist.
- Google Search Console: verify the domain with a DNS TXT record in Cloudflare, then submit
  `https://www.umrglobalventures.com/sitemap.xml`. (Alternative: set `GOOGLE_SITE_VERIFICATION` in Vercel.)

## Brand assets

- `public/umr-logo.png`: cropped transparent logo used in the header and footer
- `public/logo.png`: original square logo
- `src/app/icon.png`, `apple-icon.png`: favicon · `public/og-image.jpg`: social share image
- Fonts are self-hosted through npm (`@fontsource-variable/montserrat` and `@fontsource-variable/noto-kufi-arabic`);
  Chinese uses the visitor's built-in system fonts.

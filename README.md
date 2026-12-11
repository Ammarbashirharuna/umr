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

## Quote form

`src/components/QuoteForm.tsx` currently opens the visitor's email app (or WhatsApp) with the
enquiry pre-filled, so it works with no backend. To receive submissions straight to your inbox,
connect a service such as Formspree or Resend later.

## Brand assets

- `public/umr-logo.png`: cropped transparent logo used in the header and footer
- `public/logo.png`: original square logo
- `src/app/icon.png`, `apple-icon.png`, `opengraph-image.png`: favicon and social share image
- Fonts are self-hosted through npm (`@fontsource-variable/montserrat` and `@fontsource-variable/noto-kufi-arabic`);
  Chinese uses the visitor's built-in system fonts.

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

Almost all content lives in **`src/lib/site.ts`**:

- `siteConfig`: email, **phone**, **WhatsApp number** (digits only, e.g. `8613800000000`), location, domain
- `services`, `processSteps`, `productCategories`, `reasons`, `faqs`: section content
- `tradeRoutes`: the cities shown on the animated hero globe

When `whatsapp` is set, a floating WhatsApp button, a "Chat on WhatsApp" button and a
"Send via WhatsApp" option on the quote form appear automatically.

## Pages

| Route       | File                          |
| ----------- | ----------------------------- |
| `/`         | `src/app/page.tsx`            |
| `/about`    | `src/app/about/page.tsx`      |
| `/services` | `src/app/services/page.tsx`   |
| `/contact`  | `src/app/contact/page.tsx`    |
| 404         | `src/app/not-found.tsx`       |

## Quote form

`src/components/QuoteForm.tsx` currently opens the visitor's email app (or WhatsApp) with the
enquiry pre-filled, so it works with no backend. To receive submissions straight to your inbox,
connect a service such as Formspree or Resend later.

## Brand assets

- `public/umr-logo.png`: cropped transparent logo used in the header and footer
- `public/logo.png`: original square logo
- `src/app/icon.png`, `apple-icon.png`, `opengraph-image.png`: favicon and social share image
- `src/app/fonts/`: self-hosted Montserrat (no Google Fonts request at build time)

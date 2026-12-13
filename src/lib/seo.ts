/**
 * Search-engine settings.
 *
 * sameAs: add the full links of your official social media pages here
 * (LinkedIn, Facebook, Instagram, X, Google Business Profile…). Google uses them
 * to connect your website with your profiles.
 */
export const seo = {
  sameAs: [
    // "https://www.linkedin.com/company/umr-global-ventures",
    // "https://www.facebook.com/umrglobalventures",
    // "https://www.instagram.com/umrglobalventures",
  ] as string[],

  /** Share image used by WhatsApp, LinkedIn, Facebook, X… (1200×630, in /public). */
  ogImage: { url: "/og-image.jpg", width: 1200, height: 630 },

  /** Country the company operates from (ISO code) — used in structured data. */
  countryCode: "CN",
};

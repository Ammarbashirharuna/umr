/**
 * Company details and other settings that are the SAME in every language.
 * All wording (titles, descriptions, FAQs…) lives in src/i18n/dictionaries/.
 */

export const siteConfig = {
  name: "UMR Global Ventures",
  shortName: "UMR",
  email: "info@umrglobalventures.com",
  /** TODO: add your phone number, e.g. "+86 138 0000 0000". Leave empty to hide. */
  phone: "",
  /**
   * TODO: add your WhatsApp number in international format, digits only,
   * e.g. "8613800000000". Leave empty to hide the WhatsApp buttons.
   */
  whatsapp: "",
  /** Used for SEO and social sharing. Change to your real domain. */
  url: "https://www.umrglobalventures.com",
  year: new Date().getFullYear(),
};

export type IconName =
  | "search"
  | "shield"
  | "check"
  | "ship"
  | "file"
  | "chat"
  | "box"
  | "chip"
  | "gear"
  | "brick"
  | "sun"
  | "shirt"
  | "car"
  | "sofa"
  | "home"
  | "plane"
  | "truck"
  | "user"
  | "eye"
  | "globe"
  | "phone"
  | "mail"
  | "pin";

export const navLinks = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "contact", href: "/contact" },
] as const;

/** Order and icons of the services. Text is in the dictionaries under services.items. */
export const services = [
  { slug: "sourcing", icon: "search" },
  { slug: "verification", icon: "shield" },
  { slug: "inspection", icon: "check" },
  { slug: "freight", icon: "ship" },
  { slug: "customs", icon: "file" },
] as const satisfies readonly { slug: string; icon: IconName }[];

export type ServiceSlug = (typeof services)[number]["slug"];

export const productCategories = [
  { key: "electronics", icon: "chip" },
  { key: "machinery", icon: "gear" },
  { key: "building", icon: "brick" },
  { key: "solar", icon: "sun" },
  { key: "textiles", icon: "shirt" },
  { key: "auto", icon: "car" },
  { key: "furniture", icon: "sofa" },
  { key: "packaging", icon: "box" },
] as const satisfies readonly { key: string; icon: IconName }[];

export const reasons = [
  { key: "contact", icon: "user" },
  { key: "ground", icon: "eye" },
  { key: "quality", icon: "check" },
  { key: "updates", icon: "chat" },
] as const satisfies readonly { key: string; icon: IconName }[];

export const values = [
  { key: "integrity", icon: "shield" },
  { key: "quality", icon: "check" },
  { key: "communication", icon: "chat" },
  { key: "partnership", icon: "globe" },
] as const satisfies readonly { key: string; icon: IconName }[];

export const shippingModes = [
  { key: "fcl", icon: "ship" },
  { key: "lcl", icon: "box" },
  { key: "air", icon: "plane" },
  { key: "door", icon: "truck" },
] as const satisfies readonly { key: string; icon: IconName }[];

/** Cities shown on the hero globe. Names are translated in the dictionaries (globe.cities). */
export const tradeRoutes = {
  origin: { lat: 23.13, lng: 113.26 },
  destinations: [
    { key: "lagos", lat: 6.52, lng: 3.38 },
    { key: "accra", lat: 5.6, lng: -0.19 },
    { key: "dubai", lat: 25.2, lng: 55.27 },
    { key: "rotterdam", lat: 51.92, lng: 4.48 },
    { key: "mombasa", lat: -4.04, lng: 39.67 },
    { key: "johannesburg", lat: -26.2, lng: 28.05 },
    { key: "newYork", lat: 40.71, lng: -74.0 },
    { key: "saoPaulo", lat: -23.55, lng: -46.63 },
    { key: "sydney", lat: -33.87, lng: 151.2 },
  ],
} as const;

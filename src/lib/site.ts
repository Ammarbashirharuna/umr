/**
 * Central place for all company details and site copy.
 * Edit this file to update contact info, services, products and FAQs
 * everywhere on the website at once.
 */

export const siteConfig = {
  name: "UMR Global Ventures",
  shortName: "UMR",
  tagline: "Import & Export, connecting businesses worldwide.",
  description:
    "UMR Global Ventures is an import and export company operating from China. We source, verify, inspect and ship quality products to businesses around the world.",
  email: "info@umrglobalventures.com",
  /** TODO: add your phone number, e.g. "+86 138 0000 0000". Leave empty to hide. */
  phone: "",
  /**
   * TODO: add your WhatsApp number in international format, digits only,
   * e.g. "8613800000000". Leave empty to hide the WhatsApp buttons.
   */
  whatsapp: "",
  /** TODO: make this more specific if you like, e.g. "Guangzhou, China". */
  location: "China",
  /** Used for SEO and social sharing. Change to your real domain. */
  url: "https://umrglobalventures.com",
  year: new Date().getFullYear(),
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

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
  | "globe";

export const services: {
  slug: string;
  icon: IconName;
  title: string;
  text: string;
  points: string[];
}[] = [
  {
    slug: "sourcing",
    icon: "search",
    title: "Product Sourcing",
    text: "We identify and negotiate with reliable manufacturers and suppliers in China to match your specifications and budget.",
    points: [
      "Shortlist of suitable factories and suppliers",
      "Price negotiation and sample coordination",
      "Custom, OEM and private-label production",
    ],
  },
  {
    slug: "verification",
    icon: "shield",
    title: "Supplier Verification",
    text: "Background checks and factory assessments, so you know exactly who you are buying from.",
    points: [
      "Business licence and registration checks",
      "On-site factory visits and assessments",
      "Capacity and track-record review",
    ],
  },
  {
    slug: "inspection",
    icon: "check",
    title: "Quality Inspection",
    text: "Products are checked against your requirements before shipment to reduce the risk of defects and disputes.",
    points: [
      "Pre-shipment inspection against your specs",
      "Photo and video reports before you pay balance",
      "Packing, labelling and quantity checks",
    ],
  },
  {
    slug: "freight",
    icon: "ship",
    title: "Freight & Shipping",
    text: "Sea and air freight arranged to your destination, with consolidation options for smaller orders.",
    points: [
      "Sea freight: full container (FCL) and shared (LCL)",
      "Air freight and express for urgent cargo",
      "Consolidation of goods from multiple suppliers",
    ],
  },
  {
    slug: "customs",
    icon: "file",
    title: "Customs & Documentation",
    text: "Export paperwork, customs clearance support and compliance handled so your cargo moves without delay.",
    points: [
      "Commercial invoice, packing list and bill of lading",
      "Certificates of origin and product compliance",
      "Customs clearance support at destination",
    ],
  },
];

export const processSteps = [
  {
    title: "Tell us what you need",
    text: "Share the product, quantity, target price and destination. Photos or links help.",
  },
  {
    title: "We source & quote",
    text: "We find matching suppliers, compare offers and send you a clear quotation.",
  },
  {
    title: "Samples & production",
    text: "Approve samples, then we follow production closely and keep you updated.",
  },
  {
    title: "Inspection",
    text: "Goods are checked against your requirements before they leave the factory.",
  },
  {
    title: "Shipping & delivery",
    text: "We book freight, prepare documents and track your cargo to its destination.",
  },
];

export const productCategories: { icon: IconName; title: string; text: string }[] = [
  { icon: "chip", title: "Electronics", text: "Phones, accessories, appliances and components" },
  { icon: "gear", title: "Machinery", text: "Industrial, agricultural and processing equipment" },
  { icon: "brick", title: "Building Materials", text: "Tiles, sanitary ware, fittings and finishes" },
  { icon: "sun", title: "Solar & Energy", text: "Panels, inverters, batteries and lighting" },
  { icon: "shirt", title: "Textiles & Fashion", text: "Fabrics, garments, shoes and bags" },
  { icon: "car", title: "Auto Parts", text: "Spare parts, tyres and accessories" },
  { icon: "sofa", title: "Furniture", text: "Home, office and hospitality furniture" },
  { icon: "box", title: "Packaging", text: "Custom boxes, bags, labels and printing" },
];

export const reasons: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "user",
    title: "One point of contact",
    text: "One dedicated team handles your order from first enquiry to delivery. No juggling many agents.",
  },
  {
    icon: "eye",
    title: "On the ground in China",
    text: "We work where the factories are, so we can visit, verify and follow up in person.",
  },
  {
    icon: "check",
    title: "Quality before shipment",
    text: "Problems are cheaper to fix at the factory than at your warehouse. We check before goods leave.",
  },
  {
    icon: "chat",
    title: "Clear, honest updates",
    text: "Straight answers, transparent quotations and regular progress reports with photos.",
  },
];

/** Destinations shown on the hero globe. Coordinates are latitude / longitude. */
export const tradeRoutes = {
  origin: { name: "China", lat: 23.13, lng: 113.26 },
  destinations: [
    { name: "Lagos", lat: 6.52, lng: 3.38 },
    { name: "Accra", lat: 5.6, lng: -0.19 },
    { name: "Dubai", lat: 25.2, lng: 55.27 },
    { name: "Rotterdam", lat: 51.92, lng: 4.48 },
    { name: "Mombasa", lat: -4.04, lng: 39.67 },
    { name: "Johannesburg", lat: -26.2, lng: 28.05 },
    { name: "New York", lat: 40.71, lng: -74.0 },
    { name: "São Paulo", lat: -23.55, lng: -46.63 },
    { name: "Sydney", lat: -33.87, lng: 151.2 },
  ],
};

export const faqs = [
  {
    q: "Do you have a minimum order quantity?",
    a: "Minimums are set by each factory and vary by product. We will tell you the MOQ when we quote, and can often combine smaller orders through consolidated shipping.",
  },
  {
    q: "Which countries do you ship to?",
    a: "We arrange sea and air freight to destinations worldwide, including Africa, the Middle East, Europe and the Americas. Tell us your destination and we will quote the best route.",
  },
  {
    q: "How long does shipping take?",
    a: "Air freight usually takes days, while sea freight takes several weeks depending on the route and port. Production time depends on the product and the factory's schedule. We give you a timeline with every quote.",
  },
  {
    q: "Can I see the products before shipping?",
    a: "Yes. We can arrange samples before production and send photo and video inspection reports before goods leave the factory.",
  },
  {
    q: "How do I get started?",
    a: "Send us a quote request with the product details, quantity and destination. We will reply with options and next steps.",
  },
];

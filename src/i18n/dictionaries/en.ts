/**
 * English — the master copy. Every other language file must have exactly
 * the same keys (TypeScript will report an error if one is missing).
 */
const en = {
  meta: {
    title: "UMR Global Ventures | Import & Export from China",
    description:
      "UMR Global Ventures is an import and export company operating from China. We source, verify, inspect and ship quality products to businesses around the world.",
    about: {
      title: "About Us",
      description:
        "Learn about UMR Global Ventures, an import and export company in China helping businesses source, inspect and ship products worldwide.",
    },
    services: {
      title: "Services",
      description:
        "Product sourcing, supplier verification, quality inspection, freight and customs documentation from China — all handled by UMR Global Ventures.",
    },
    contact: {
      title: "Contact & Request a Quote",
      description:
        "Request a quote from UMR Global Ventures. Tell us what you need to source from China and where it should be delivered.",
    },
    notFound: "Page not found",
  },

  common: {
    skipToContent: "Skip to content",
    getQuote: "Get a Quote",
    requestQuote: "Request a Quote",
    learnMore: "Learn more",
    chatWhatsApp: "Chat on WhatsApp",
    whatsappAria: "Chat with us on WhatsApp",
    whatsappMessage: "Hello UMR Global Ventures, I would like to request a quote.",
    homeAria: "UMR Global Ventures — home",
    logoAlt: "UMR Global Ventures",
    breadcrumb: "Breadcrumb",
    home: "Home",
  },

  nav: {
    label: "Main",
    mobileLabel: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
  },

  language: {
    label: "Language",
    choose: "Choose language",
  },

  location: "China",

  hero: {
    badge: "Import & Export",
    badgeText: "Based in China",
    badgeTextLong: "Shipping worldwide",
    line1: "Sourcing from China.",
    line2Lead: "Delivering",
    line2Mark: "worldwide.",
    intro:
      "UMR Global Ventures is your team on the ground in China. We source, verify, inspect and ship quality products — so your business can trade with confidence.",
    exploreServices: "Explore Services",
    modes: {
      sea: "Sea freight",
      air: "Air freight",
      door: "Door to door",
    },
    highlights: [
      { title: "Direct Sourcing", text: "Trusted manufacturers and suppliers across China." },
      { title: "Quality Assurance", text: "Every order inspected before it leaves the factory." },
      { title: "End-to-End Logistics", text: "Shipping, customs and delivery handled for you." },
    ],
  },

  globe: {
    aria: "Animated globe showing trade routes from China to destinations around the world",
    origin: "China",
    cities: {
      lagos: "Lagos",
      accra: "Accra",
      dubai: "Dubai",
      rotterdam: "Rotterdam",
      mombasa: "Mombasa",
      johannesburg: "Johannesburg",
      newYork: "New York",
      saoPaulo: "São Paulo",
      sydney: "Sydney",
    },
  },

  marquee: {
    label: "What we handle",
    extras: ["Sea Freight", "Air Freight", "Quality Inspection"],
  },

  about: {
    eyebrow: "About Us",
    title: "A trusted partner between",
    muted: "your business and China's manufacturers.",
    p1: "UMR Global Ventures is an import and export company operating from China. We help businesses source quality products directly from manufacturers — without the complexity of doing it alone.",
    p2: "From the first inquiry to final delivery, we manage supplier selection, quality control and logistics, so you deal with one dependable team instead of many.",
    pillars: [
      { value: "1", label: "Team from enquiry to delivery" },
      { value: "2", label: "Freight modes: sea & air" },
      { value: "5", label: "Core services under one roof" },
    ],
    link: "Learn more about us",
  },

  services: {
    eyebrow: "What We Do",
    title: "Everything between the factory",
    muted: "and your front door.",
    viewAll: "View all services",
    ctaEyebrow: "Not sure what you need?",
    ctaTitle: "Talk to us about your order.",
    items: {
      sourcing: {
        title: "Product Sourcing",
        text: "We identify and negotiate with reliable manufacturers and suppliers in China to match your specifications and budget.",
        points: [
          "Shortlist of suitable factories and suppliers",
          "Price negotiation and sample coordination",
          "Custom, OEM and private-label production",
        ],
      },
      verification: {
        title: "Supplier Verification",
        text: "Background checks and factory assessments, so you know exactly who you are buying from.",
        points: [
          "Business licence and registration checks",
          "On-site factory visits and assessments",
          "Capacity and track-record review",
        ],
      },
      inspection: {
        title: "Quality Inspection",
        text: "Products are checked against your requirements before shipment to reduce the risk of defects and disputes.",
        points: [
          "Pre-shipment inspection against your specs",
          "Photo and video reports before you pay the balance",
          "Packing, labelling and quantity checks",
        ],
      },
      freight: {
        title: "Freight & Shipping",
        text: "Sea and air freight arranged to your destination, with consolidation options for smaller orders.",
        points: [
          "Sea freight: full container (FCL) and shared container (LCL)",
          "Air freight and express for urgent cargo",
          "Consolidation of goods from multiple suppliers",
        ],
      },
      customs: {
        title: "Customs & Documentation",
        text: "Export paperwork, customs clearance support and compliance handled so your cargo moves without delay.",
        points: [
          "Commercial invoice, packing list and bill of lading",
          "Certificates of origin and product compliance",
          "Customs clearance support at destination",
        ],
      },
    },
  },

  process: {
    eyebrow: "How It Works",
    title: "Five clear steps.",
    muted: "No surprises along the way.",
    steps: [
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
    ],
  },

  products: {
    eyebrow: "Products We Source",
    title: "If it's made in China,",
    muted: "we can help you get it.",
    text: "These are the categories our clients ask for most. Looking for something else? Send us the details and we'll find the right manufacturer.",
    more: "Ask about another product",
    items: {
      electronics: { title: "Electronics", text: "Phones, accessories, appliances and components" },
      machinery: { title: "Machinery", text: "Industrial, agricultural and processing equipment" },
      building: { title: "Building Materials", text: "Tiles, sanitary ware, fittings and finishes" },
      solar: { title: "Solar & Energy", text: "Panels, inverters, batteries and lighting" },
      textiles: { title: "Textiles & Fashion", text: "Fabrics, garments, shoes and bags" },
      auto: { title: "Auto Parts", text: "Spare parts, tyres and accessories" },
      furniture: { title: "Furniture", text: "Home, office and hospitality furniture" },
      packaging: { title: "Packaging", text: "Custom boxes, bags, labels and printing" },
    },
  },

  why: {
    eyebrow: "Why UMR",
    title: "Buying from abroad is risky.",
    muted: "We take the risk out of it.",
    text: "Wrong specs, unreliable suppliers and delayed cargo cost businesses money. Our job is to prevent those problems before they reach you.",
    items: {
      contact: {
        title: "One point of contact",
        text: "One dedicated team handles your order from first enquiry to delivery — no juggling many agents.",
      },
      ground: {
        title: "On the ground in China",
        text: "We work where the factories are, so we can visit, verify and follow up in person.",
      },
      quality: {
        title: "Quality before shipment",
        text: "Problems are cheaper to fix at the factory than at your warehouse. We check before goods leave.",
      },
      updates: {
        title: "Clear, honest updates",
        text: "Straight answers, transparent quotations and regular progress reports with photos.",
      },
    },
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions,",
    muted: "answered.",
    items: [
      {
        q: "Do you have a minimum order quantity?",
        a: "Minimums are set by each factory and vary by product. We will tell you the minimum order quantity (MOQ) when we quote, and can often combine smaller orders through consolidated shipping.",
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
    ],
  },

  cta: {
    eyebrow: "Ready when you are",
    title: "Tell us what you need. We'll handle the rest.",
    text: "Send us the product, quantity and destination, and we'll come back with suppliers, pricing and a shipping plan.",
  },

  footer: {
    company: "Company",
    services: "Services",
    contact: "Contact",
    whatsapp: "WhatsApp",
    rights: "All rights reserved.",
    strap: "Import & Export · Sourcing · Logistics",
    tagline: "Import & Export — connecting businesses worldwide.",
  },

  aboutPage: {
    crumb: "About",
    title: "Your team on the ground",
    accent: "in China.",
    text: "UMR Global Ventures connects businesses around the world with China's manufacturers — making importing simpler, safer and more predictable.",
    storyEyebrow: "Our Story",
    storyTitle: "Why we exist.",
    story: [
      "China makes almost everything — but buying from thousands of miles away is hard. Finding the right factory, checking that it is real, making sure the goods match what you paid for and getting them shipped all take time, language skills and people on the ground.",
      "UMR Global Ventures was founded to solve exactly that. Operating from China, we act as an extension of your business: we search, negotiate, inspect and ship, then keep you informed at every step.",
      "Our goal is simple. You focus on selling. We take care of getting the right products to you.",
    ],
    missionLabel: "Mission",
    mission:
      "To make global trade simple, transparent and reliable for every business we serve.",
    visionLabel: "Vision",
    vision:
      "To be the most trusted bridge between China's manufacturers and growing businesses worldwide.",
    valuesEyebrow: "Our Values",
    valuesTitle: "What you can expect",
    valuesMuted: "from us.",
    values: {
      integrity: {
        title: "Integrity",
        text: "We work in your interest — honest pricing, honest feedback and no hidden arrangements with suppliers.",
      },
      quality: {
        title: "Quality",
        text: "We would rather delay a shipment than send you goods that don't meet your requirements.",
      },
      communication: {
        title: "Communication",
        text: "You always know where your order stands, with regular updates in plain language.",
      },
      partnership: {
        title: "Long-term partnership",
        text: "We aim to be your permanent team in China — not a one-off agent.",
      },
    },
  },

  servicesPage: {
    crumb: "Services",
    title: "From factory floor",
    accent: "to your door.",
    text: "Use one service or all of them. Either way, you get one accountable team managing your supply chain from China.",
    navLabel: "Services",
    askAbout: "Ask about this service",
    shippingEyebrow: "Shipping Options",
    shippingTitle: "The right route",
    shippingMuted: "for every order.",
    shippingText:
      "We compare options for every shipment and recommend the best balance of cost and speed.",
    bestFor: "Best for",
    shipping: {
      fcl: {
        title: "Sea Freight — FCL",
        best: "Large orders",
        text: "A full container for your goods only. The most cost-effective option for big volumes.",
      },
      lcl: {
        title: "Sea Freight — LCL",
        best: "Smaller orders",
        text: "Share container space with other cargo and pay only for the volume you use.",
      },
      air: {
        title: "Air Freight",
        best: "Urgent or high-value goods",
        text: "Much faster than sea — ideal for samples, electronics and time-sensitive stock.",
      },
      door: {
        title: "Door to Door",
        best: "Hands-off delivery",
        text: "Pickup at the factory through to delivery at your address, with clearance support.",
      },
    },
  },

  contactPage: {
    crumb: "Contact",
    title: "Let's talk about",
    accent: "your next order.",
    text: "Tell us what you want to source and where it needs to go. We'll reply with options, pricing and a clear plan.",
    formTitle: "Request a quote",
    formText:
      "The more detail you share — photos, links, specifications, target price — the faster and more accurate our quote will be.",
    email: "Email",
    phone: "Phone",
    whatsapp: "WhatsApp",
    whatsappValue: "Chat with us",
    location: "Location",
  },

  form: {
    requiredHint: "Fields marked * are required.",
    name: "Full name",
    namePh: "Your name",
    company: "Company",
    companyPh: "Company name (optional)",
    email: "Email",
    emailPh: "you@company.com",
    phone: "Phone / WhatsApp",
    phonePh: "+234 …",
    country: "Destination country",
    countryPh: "Where should we ship to?",
    service: "Service needed",
    fullService: "Full service (all of the above)",
    category: "Product category",
    other: "Other",
    quantity: "Estimated quantity",
    quantityPh: "e.g. 500 units, 1 × 40ft container",
    shipping: "Preferred shipping",
    shippingOptions: {
      sea: "Sea freight",
      air: "Air freight",
      unsure: "Not sure yet",
    },
    details: "Product details",
    detailsPh: "Describe the product, specifications, target price, and any links or references.",
    sending: "Sending…",
    reference: "Your reference",
    error: "Sorry, we couldn't send your request just now. Please try again in a moment, or email us directly at",
    submit: "Send quote request",
    sendWhatsApp: "Send via WhatsApp",
    note: "Your request goes straight to our team at {email}. We never share your details.",
    errors: {
      required: "Please fill in this field.",
      email: "Please enter a valid email address.",
    },
    successTitle: "Thank you! Request received.",
    successText: "We've received your quote request and sent a confirmation to your email. Our team will review the details and get back to you as soon as possible.",
    back: "Send another request",
    subject: "Quote request: {category} ({name})",
    message: {
      language: "Language",
      details: "Details",
    },
  },

  email: {
    subject: "We've received your quote request | UMR Global Ventures",
    badge: "Request received",
    heading: "Thank you, {name}.",
    intro: "We've received your quote request and our team is already reviewing it.",
    referenceLabel: "Your reference",
    summaryTitle: "Your request",
    serviceLabel: "Service",
    categoryLabel: "Product category",
    destinationLabel: "Destination",
    nextTitle: "What happens next",
    replyNote: "Have more details or photos to share? Simply reply to this email.",
    signoff: "Kind regards,",
    team: "The UMR Global Ventures team",
    footer: "You're receiving this email because you requested a quote on umrglobalventures.com.",
    steps: [
      "We review your product details and requirements.",
      "We contact suitable suppliers and compare offers.",
      "We send you a clear quotation with options and next steps.",
    ],
  },

  notFound: {
    title: "This shipment went",
    accent: "off course.",
    text: "The page you're looking for doesn't exist or has moved.",
    home: "Back to home",
    contact: "Contact us",
  },
};

export default en;
export type Dictionary = typeof en;

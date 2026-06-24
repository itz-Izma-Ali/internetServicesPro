/**
 * Single source of truth for all site copy.
 * Content is adapted & professionally rewritten from the original
 * ispquickroute.shop / ISPPlansUSA site, preserving business meaning:
 * a marketing partner that helps people compare Internet, TV & Home Phone plans.
 */

export const company = {
  name: "Internet Services Pro",
  shortName: "ISP",
  tagline: "Find the Best Internet, TV & Home Phone Deals in Your Area",
  subline:
    "Compare top providers, transparent pricing, and tailored plans for your home or business — all in one place.",
  phone: "+1 (888) 525-0199",
  phoneHref: "tel:+18885250199",
  altPhone: "+1 (888) 287-1078",
  altPhoneHref: "tel:+18882871078",
  email: "support@internetservicespro.com",
  emailHref: "mailto:support@internetservicespro.com",
  address: "Available nationwide across the United States",
  hours: "Mon–Sun · 8:00 AM – 11:00 PM EST",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Coverage", href: "#coverage" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: 50, suffix: "+", label: "States Covered" },
  { value: 120, suffix: "+", label: "Provider Plans" },
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
  { value: 24, suffix: "/7", label: "Support Available" },
];

export const partners = [
  "Verizon",
  "AT&T",
  "Starlink",
  "Spectrum",
  "Xfinity",
  "CenturyLink",
  "Frontier",
  "Optimum",
];

export const services = [
  {
    id: "internet",
    icon: "wifi",
    title: "High-Speed Internet",
    price: "47.99",
    blurb:
      "Fiber, cable, DSL and satellite options matched to how you actually use the web — from browsing to 4K streaming and gaming.",
    features: ["Fiber & Cable", "No data caps*", "Whole-home Wi-Fi"],
    accent: "brand",
  },
  {
    id: "tv",
    icon: "tv",
    title: "Cable & Streaming TV",
    price: "62.99",
    blurb:
      "Hundreds of channels, premium add-ons and streaming bundles. Build the lineup your household actually watches.",
    features: ["200+ channels", "Premium add-ons", "Cloud DVR"],
    accent: "cyan",
  },
  {
    id: "phone",
    icon: "phone",
    title: "Home Phone & VoIP",
    price: "19.99",
    blurb:
      "Crystal-clear calling with unlimited nationwide minutes and modern features like voicemail-to-email and caller ID.",
    features: ["Unlimited US calls", "Number porting", "Voicemail-to-email"],
    accent: "leaf",
  },
];

export type Plan = {
  name: string;
  speed: string;
  speedNote: string;
  price: string;
  popular?: boolean;
  best?: string;
  features: string[];
};

export const plans: Plan[] = [
  {
    name: "Starter",
    speed: "100",
    speedNote: "Mbps download",
    price: "47.99",
    best: "1–3 devices · browsing & HD",
    features: [
      "Up to 100 Mbps speeds",
      "Free standard installation",
      "Whole-home Wi-Fi router",
      "No annual contract",
    ],
  },
  {
    name: "Stream+",
    speed: "500",
    speedNote: "Mbps download",
    price: "64.99",
    popular: true,
    best: "Families · 4K & gaming",
    features: [
      "Up to 500 Mbps speeds",
      "Free pro installation",
      "Mesh Wi-Fi for full coverage",
      "Unlimited data",
      "Priority customer support",
    ],
  },
  {
    name: "Fiber Gig",
    speed: "1",
    speedNote: "Gbps download",
    price: "89.99",
    best: "Power users & smart homes",
    features: [
      "Up to 1 Gbps fiber speeds",
      "Symmetrical upload speeds",
      "Premium mesh Wi-Fi 6E",
      "Unlimited data, no caps",
      "24/7 priority support",
      "Static IP available",
    ],
  },
];

export const features = [
  {
    icon: "compare",
    title: "Comprehensive Comparisons",
    desc: "Side-by-side plans from every major provider in your area, ranked by what matters to you.",
  },
  {
    icon: "tag",
    title: "Transparent Pricing",
    desc: "Real prices shown upfront. No surprise fees, no fine-print gotchas at checkout.",
  },
  {
    icon: "sliders",
    title: "Tailored Options",
    desc: "Plans tuned for apartments, large homes and businesses — matched to your usage.",
  },
  {
    icon: "shield",
    title: "Trusted Providers",
    desc: "We only surface plans from vetted, established carriers with proven reliability.",
  },
  {
    icon: "headset",
    title: "Dedicated Support",
    desc: "Real specialists guide you from comparison to activation, every step of the way.",
  },
  {
    icon: "bolt",
    title: "Fast Activation",
    desc: "Most plans can be ordered in minutes with quick, scheduled professional install.",
  },
];

export const coverageAreas = [
  "California", "Texas", "Florida", "New York", "Illinois",
  "Pennsylvania", "Ohio", "Georgia", "North Carolina", "Michigan",
  "Arizona", "Washington", "Colorado", "Virginia", "New Jersey", "Nevada",
];

export const testimonials = [
  {
    name: "Marcus Reed",
    role: "Remote Software Engineer · Austin, TX",
    quote:
      "Switched to the Fiber Gig plan they recommended and my video calls finally stopped freezing. The comparison made the choice obvious.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Small Business Owner · San Jose, CA",
    quote:
      "I needed business internet plus phone lines fast. Their team bundled everything and I saved almost $40 a month over my old provider.",
    rating: 5,
  },
  {
    name: "Dwayne & Lisa Carter",
    role: "Family of Five · Orlando, FL",
    quote:
      "Five people streaming, gaming and working from home at once — no buffering anymore. Transparent pricing sealed the deal.",
    rating: 5,
  },
  {
    name: "Helen Whitmore",
    role: "Retiree · Columbus, OH",
    quote:
      "I kept my old phone number and got a simpler, cheaper plan. The support team was patient and explained everything clearly.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "What is Internet Services Pro?",
    a: "Internet Services Pro is your one-stop platform for finding and comparing the best Internet, TV and Home Phone plans available in your area, with transparent pricing and expert guidance.",
  },
  {
    q: "Can you help me understand the different services?",
    a: "Absolutely. We provide clear, educational guidance on Internet types (fiber, cable, DSL, satellite), TV packages, landline and VoIP phone service — so you can make a confident, informed decision.",
  },
  {
    q: "How accurate are the plan details and prices?",
    a: "We value transparency. All costs are shown upfront based on the latest provider information. Prices and availability can change, so we always recommend confirming each provider's current terms before you order.",
  },
  {
    q: "How long does it take to switch or activate a plan?",
    a: "Most plans can be ordered in minutes. Professional installation is typically scheduled within a few business days, and many providers also offer self-install kits for even faster setup.",
  },
  {
    q: "How can I contact customer support?",
    a: `You can call us at ${company.phone}, email ${company.email}, or use the contact form on this page. Our specialists help you choose the right service and speed for your online activities.`,
  },
  {
    q: "Can I keep my current phone number when switching?",
    a: "In most cases, yes. Number porting is usually available when switching providers — it's best to confirm during registration so we can verify availability for your number.",
  },
  {
    q: "Is my personal information secure?",
    a: "Yes. We prioritize your privacy and protect your data according to our privacy policy, using it only to match you with accurate plan options.",
  },
  {
    q: "Do you offer business telecom plans?",
    a: "Yes. We offer both residential and business plans, including higher-bandwidth fiber, multiple phone lines and bundled solutions tailored to your operation.",
  },
  {
    q: "Can I bundle Internet, TV and Phone?",
    a: "Yes. Many providers offer bundles that combine Internet, TV and Phone at discounted rates — often the best value if you need more than one service.",
  },
  {
    q: "Are there termination fees or contracts?",
    a: "It depends on the provider. Some plans include contracts or early-termination fees, while many of the plans we feature are completely contract-free. We'll always flag this before you commit.",
  },
];

export const disclaimer =
  "This is NOT an official website of Spectrum, Verizon, Optimum, CenturyLink, Xfinity, AT&T, Frontier, Brightspeed, or any other Telecommunication Service Provider. Internet Services Pro is an independent marketing partner. All logos, trademarks and brand names are the property of their respective owners and are used solely to identify and describe the products and services offered by each provider; their use does not imply any endorsement, partnership or official association with Internet Services Pro. Content on this website is for informational purposes only and does not constitute an offer to avail of any service. Prices, plans and availability are subject to change without prior notice.";

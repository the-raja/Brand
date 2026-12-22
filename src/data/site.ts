export const SITE_CONFIG = {
  brandName: "Brand",
  tagline: "Digital growth, technology and automation for businesses building what's next.",
  // Replace these placeholders with your live contact email and LinkedIn URL when ready.
  contactEmailPlaceholder: "contact@[your-domain].com",
  contactEmailHref: "/contact",
  linkedInPlaceholder: "LinkedIn — [Company Profile Placeholder]",
  locationSummary: "Serving businesses across the US, UK, Europe, Australia and India.",
  calNamespace: "30min",
  calLink: process.env.NEXT_PUBLIC_CAL_LINK || "workwithus/30min",
  calConfig: '{"layout":"month_view","theme":"dark","name":"","email":""}',
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Our Work", href: "/work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Our Approach", href: "/about#approach" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_EXPLORE_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Partnerships", href: "/partnerships" },
] as const;

export const WHY_BRAND_PILLARS = [
  {
    number: "01",
    label: "CONNECTED BY DESIGN",
    heading: "Everything works together.",
    description:
      "Marketing, development and automation are planned as parts of the same business system.",
  },
  {
    number: "02",
    label: "BUILT AROUND YOUR BUSINESS",
    heading: "No unnecessary packages.",
    description:
      "We start with what your business needs, then build a practical plan around it.",
  },
  {
    number: "03",
    label: "ACCOUNTABLE DELIVERY",
    heading: "Know what's happening.",
    description:
      "Clear scopes, agreed priorities and regular communication from start to finish.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "UNDERSTAND",
    subtitle: "A free 30-minute call",
    description:
      "To learn your goals, current setup, and what’s standing in the way.",
  },
  {
    number: "02",
    title: "SCOPE",
    subtitle: "Clear plan, in writing",
    description:
      "Within 3 working days, you get a fixed price, deliverables, and timeline before we start.",
  },
  {
    number: "03",
    title: "DELIVER",
    subtitle: "Weekly progress",
    description:
      "We build, launch, review weekly progress, and plan what happens next.",
  },
] as const;

export const PARTNER_PRINCIPLES = [
  {
    icon: "lock",
    label: "NO LOCK-IN.",
    description:
      "Stay because it works. Leave anytime with 30 days’ notice—no fees, no hostage logins.",
  },
  {
    icon: "shield",
    label: "TOTAL CONFIDENTIALITY.",
    description: "We sign an NDA before you share a single file.",
  },
  {
    icon: "file-text",
    label: "PLAIN-ENGLISH UPDATES.",
    description:
      "Weekly recaps on what changed and what’s next. No 40-page reports.",
  },
  {
    icon: "key",
    label: "100% OWNERSHIP.",
    description: "Every page, post, and design belongs to you.",
  },
] as const;

export const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    badge: null,
    price: "From $149",
    period: "/month",
    bestFor: "Local businesses getting started",
    included: [
      "SEO foundations",
      "AEO & GEO visibility",
      "Inbound marketing",
      "Monthly performance report",
    ],
    ctaLabel: "Start with Starter",
    popular: false,
  },
  {
    id: "growth",
    name: "Growth",
    badge: "Most popular",
    price: "From $399",
    period: "/month",
    bestFor: "Startups and D2C brands ready to scale",
    included: [
      "Everything in Starter",
      "Performance marketing",
      "Conversion tracking",
      "Monthly growth review",
    ],
    ctaLabel: "Choose Growth",
    popular: true,
  },
  {
    id: "partner",
    name: "Partner",
    badge: null,
    price: "Up to $1,500",
    period: "/month",
    bestFor: "Growing brands and agency partners",
    included: [
      "Everything in Growth",
      "Website development",
      "Workflow automation",
      "Dedicated strategy support",
    ],
    ctaLabel: "Discuss Partner plan",
    popular: false,
  },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    label: "PROJECT-BASED",
    description:
      "Defined scope, agreed deliverables and a clear timeline. Ideal for websites, integrations and specific builds.",
  },
  {
    label: "MONTHLY PARTNERSHIP",
    description:
      "Ongoing marketing, optimization, automation support and development based on an agreed monthly scope.",
  },
  {
    label: "CUSTOM ENGAGEMENT",
    description:
      "For larger requirements, multiple teams, complex systems and agency partnerships.",
  },
] as const;

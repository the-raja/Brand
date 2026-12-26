export const SITE_CONFIG = {
  brandName: "Cincronates",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://cincronates.pages.dev",
  tagline: "Digital growth, technology and automation for businesses building what's next.",
  authorName: "Cincronates Strategy & Engineering Team",
  datePublished: "2026-01-15",
  dateModified: "2026-12-26",
  // Contact details — update anytime and redeploy via git push.
  contactEmailPlaceholder: "cincronates@gmail.com",
  contactEmailHref: "mailto:cincronates@gmail.com",
  linkedInUrl: "https://www.linkedin.com/company/cincronates/",
  linkedInPlaceholder: "LinkedIn — Cincronates",
  xUrl: "https://x.com/cincronates",
  xLabel: "X — @cincronates",
  instagramUrl: "https://www.instagram.com/cincronates",
  instagramLabel: "Instagram — @cincronates",
  locationSummary: "Serving businesses across the US, UK, Europe, Australia and India.",
  sameAs: [
    "https://www.linkedin.com/company/cincronates/",
    "https://x.com/cincronates",
    "https://www.instagram.com/cincronates",
  ] as string[],
  calNamespace: "30min",
  calLink: process.env.NEXT_PUBLIC_CAL_LINK || "cincronates/30min",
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

export const ONE_TIME_SERVICES = [
  {
    number: "01",
    slug: "graphic-design",
    title: "Graphic Design & Branding",
    description:
      "Logos, brand identity, social media creatives, brochures and marketing materials.",
    pricing: "One-time project · Custom quote",
    href: "/contact?service=graphic-design#enquiry-form",
  },
  {
    number: "02",
    slug: "video-editing",
    title: "Video Editing & Production",
    description:
      "Reels, YouTube videos, promotional films and advertisements.",
    pricing: "Per video · Custom quote",
    href: "/contact?service=video-editing#enquiry-form",
  },
  {
    number: "03",
    slug: "website-development",
    title: "Website Design & Development",
    description:
      "Business websites, landing pages, e-commerce stores and custom web applications.",
    pricing: "Starting at $499",
    href: "/contact?service=website-development#enquiry-form",
  },
  {
    number: "04",
    slug: "automation",
    title: "AI & Workflow Automation",
    description:
      "n8n workflows, CRM integrations, WhatsApp automation, email automation and AI-powered workflows.",
    pricing: "Custom quote",
    href: "/contact?service=automation#enquiry-form",
  },
  {
    number: "05",
    slug: "seo",
    title: "SEO, AEO & GEO",
    description:
      "SEO audits, technical optimization, content optimization and AI search visibility.",
    pricing: "Starting at $299",
    href: "/contact?service=seo#enquiry-form",
  },
  {
    number: "06",
    slug: "digital-marketing",
    title: "Digital Marketing & Advertising",
    description:
      "Google Ads, Meta Ads, campaign setup, conversion tracking and optimization.",
    pricing: "Custom quote",
    href: "/contact?service=digital-marketing#enquiry-form",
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

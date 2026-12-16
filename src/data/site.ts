export const SITE_CONFIG = {
  brandName: "Brand",
  tagline: "Digital growth, technology and automation for businesses building what's next.",
  // Replace these placeholders with your live contact email and LinkedIn URL when ready.
  contactEmailPlaceholder: "contact@[your-domain].com",
  contactEmailHref: "/contact",
  linkedInPlaceholder: "LinkedIn — [Company Profile Placeholder]",
  locationSummary: "Serving businesses across the US, UK, Europe, Australia and India.",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Our Work", href: "/work" },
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
    title: "Understand",
    description:
      "We learn about your business, your goals and what's getting in the way.",
  },
  {
    number: "02",
    title: "Plan & Build",
    description:
      "We agree on the scope, priorities and timeline before work begins.",
  },
  {
    number: "03",
    title: "Improve",
    description:
      "We deliver, review progress and identify what should happen next.",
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

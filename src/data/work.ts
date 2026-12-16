export interface ConceptProject {
  id: string;
  number: string;
  category: string;
  title: string;
  label: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  scope: string[];
  architectureNote: string;
  mockupVariant: "web-platform" | "automation-system" | "growth-architecture" | "brand-identity";
}

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: "concept-web-platform",
    number: "01",
    category: "Website Design & Development",
    title: "B2B Advisory Digital Platform",
    label: "CONCEPT PROJECT — INTERNAL DEMONSTRATION",
    imageSrc: "/assets/work/advisory-architecture.webp",
    imageAlt:
      "Stepped glass corporate architecture featured in desktop and mobile advisory website concept",
    summary:
      "An editorial corporate web architecture designed for multi-practice advisory firms: desktop and mobile views pairing clear service taxonomy with integrated consultation routing.",
    scope: [
      "Desktop & Mobile UI",
      "Editorial Typography System",
      "Next.js Frontend",
      "CRM Consultation Routing",
    ],
    architectureNote:
      "Built as an internal demonstration showing how service clarity, generous whitespace and structured intake reduce buyer friction across desktop and mobile devices.",
    mockupVariant: "web-platform",
  },
  {
    id: "concept-automation-system",
    number: "02",
    category: "Business Automation",
    title: "Enquiry Triage & CRM Pipeline Engine",
    label: "CONCEPT PROJECT — INTERNAL DEMONSTRATION",
    imageSrc: "/assets/work/automation-workspace.webp",
    imageAlt:
      "Minimalist walnut desk and laptop workstation paired with workflow automation application interface",
    summary:
      "An end-to-end application interface connecting inbound web enquiries, AI-assisted qualification summaries, instant calendar scheduling and structured CRM deal creation.",
    scope: [
      "Application Interface",
      "Structured AI Triage",
      "CRM Pipeline Sync",
      "Automated Follow-Up Rules",
    ],
    architectureNote:
      "Internal demonstration illustrating how disconnected forms, calendars and CRM records operate as one deterministic system with full human oversight.",
    mockupVariant: "automation-system",
  },
  {
    id: "concept-growth-architecture",
    number: "03",
    category: "Digital Marketing Campaigns",
    title: "Search Demand & Attribution Framework",
    label: "CONCEPT PROJECT — INTERNAL DEMONSTRATION",
    imageSrc: "/assets/work/campaign-editorial.webp",
    imageAlt:
      "Architectural monochrome staircase used in B2B campaign creative and attribution concept",
    summary:
      "A unified campaign creative and attribution model pairing high-contrast editorial ad formats with high-intent search landing pages and pipeline tracking.",
    scope: [
      "Campaign Creative",
      "Search Intent Mapping",
      "Server-Side Attribution",
      "Executive Pipeline View",
    ],
    architectureNote:
      "Internal demonstration illustrating our methodology for tying campaign creative and search channels directly to qualified commercial enquiries.",
    mockupVariant: "growth-architecture",
  },
  {
    id: "concept-brand-identity",
    number: "04",
    category: "Brand Identity & Creative Work",
    title: "Monochrome Corporate Identity System",
    label: "CONCEPT PROJECT — INTERNAL DEMONSTRATION",
    imageSrc: "/assets/work/brand-identity-craft.webp",
    imageAlt:
      "Editorial print typography spread showcasing corporate brand identity system",
    summary:
      "A restrained typographic, editorial print and grid identity system built for international B2B credibility across web platforms, executive proposals and campaigns.",
    scope: [
      "Brand Identity System",
      "Editorial Type Scale",
      "Three-Colour Specification",
      "Proposal & Deck Templates",
    ],
    architectureNote:
      "Internal demonstration showcasing how disciplined spacing, proportion and typographic hierarchy establish authority without decorative clutter.",
    mockupVariant: "brand-identity",
  },
];

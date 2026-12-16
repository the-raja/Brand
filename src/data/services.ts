export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  headline: string;
  overview: string;
  challenge: string;
  approach: string[];
  deliverables: {
    title: string;
    detail: string;
  }[];
  connectedWith: string[];
  idealFor: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "ecommerce",
    number: "01",
    title: "E-Commerce & D2C",
    shortDescription: "Storefronts, checkout optimization, retention and fulfillment integrations.",
    headline: "Build fast, high-converting online stores engineered for repeat revenue.",
    overview:
      "Selling online takes more than a storefront template. We design, engineer and optimize end-to-end e-commerce ecosystems—connecting product discovery, frictionless checkout, inventory operations and retention marketing into one scalable sales channel.",
    challenge:
      "Slow product pages, clunky mobile checkouts and disconnected inventory or CRM tools quietly drain ad spend, push up cart abandonment and make scaling across regions or channels painful.",
    approach: [
      "Audit storefront speed, mobile UX, checkout drop-off and unit economics before rebuilding.",
      "Architect clean product catalogs, filtering and merchandising journeys built around how buyers shop.",
      "Integrate storefronts directly with payment gateways, ERP, inventory, shipping and retention flows.",
      "Continuously optimize average order value, conversion rate and repeat purchase velocity.",
    ],
    deliverables: [
      {
        title: "Custom & Headless Storefronts",
        detail: "Fast, conversion-focused Shopify, WooCommerce or custom Next.js e-commerce builds.",
      },
      {
        title: "Checkout & Conversion Optimization",
        detail: "Cart recovery, streamlined payment flows, upsell architecture and mobile UX refinement.",
      },
      {
        title: "Inventory, ERP & Fulfillment Sync",
        detail: "Reliable integrations connecting orders, stock levels, logistics providers and accounting.",
      },
      {
        title: "Retention & Lifecycle Automation",
        detail: "Automated post-purchase flows, replenishment reminders, loyalty triggers and customer segmentation.",
      },
    ],
    connectedWith: ["growth-marketing", "web-development", "data-intelligence"],
    idealFor: [
      "D2C and retail brands scaling beyond a basic storefront template",
      "E-commerce businesses losing revenue to slow mobile performance or checkout friction",
      "Multi-SKU catalogs needing clean backend integration with inventory and fulfillment",
    ],
  },
  {
    slug: "events-hospitality",
    number: "02",
    title: "Events & Hospitality",
    shortDescription: "Booking engines, guest experiences, event portals and hospitality growth.",
    headline: "Turn interest into direct bookings and seamless guest experiences.",
    overview:
      "In hospitality and events, every friction point costs a booking or weakens the guest impression. We build high-trust digital platforms, direct booking workflows and automated guest communications that reduce reliance on third-party aggregators and elevate your brand.",
    challenge:
      "Hotels, venues and event organizers often lose margin to OTA commissions, struggle with outdated booking flows, and manage guest enquiries, RSVPs and itineraries manually across disconnected spreadsheets.",
    approach: [
      "Design clear, atmospheric digital experiences that showcase spaces, packages and availability effortlessly.",
      "Streamline direct booking, ticketing and private-event enquiry paths to maximize conversion.",
      "Connect booking engines, PMS tools and CRMs to automate confirmations, reminders and concierge follow-ups.",
      "Track campaign performance directly against confirmed bookings, occupancy and event revenue.",
    ],
    deliverables: [
      {
        title: "Direct Booking & Ticketing Platforms",
        detail: "Fast, mobile-first websites integrated with reservation engines, room inventory or event ticketing.",
      },
      {
        title: "Event Portals & RSVP Management",
        detail: "Dedicated microsites for conferences, weddings, corporate retreats and VIP guest registration.",
      },
      {
        title: "Guest Journey & Concierge Automation",
        detail: "Automated pre-arrival sequences, itinerary delivery, upsell offers and post-stay feedback loops.",
      },
      {
        title: "Hospitality Demand & Local SEO",
        detail: "Targeted search, seasonal campaigns and reputation workflows built to drive direct bookings.",
      },
    ],
    connectedWith: ["web-development", "creative-branding", "ai-automation"],
    idealFor: [
      "Boutique hotels, resorts and hospitality groups looking to increase direct bookings",
      "Event venues, planners and organizers managing high-volume enquiries and registrations",
      "Restaurants and experiential brands upgrading their digital presence and guest workflows",
    ],
  },
  {
    slug: "growth-marketing",
    number: "03",
    title: "Growth Marketing",
    shortDescription: "SEO, paid media, content and conversion optimization.",
    headline: "Attract the right customers and turn attention into measurable pipeline.",
    overview:
      "Traffic without conversion is wasted spend. We structure search, paid acquisition, content and landing experiences as one connected revenue system—measured against qualified enquiries and commercial outcomes, not vanity impressions.",
    challenge:
      "Many businesses run campaigns in isolation from their website and CRM. Ads drive clicks to generic pages, enquiry forms drop into unmonitored inboxes, and nobody can clearly tell which channels are actually contributing to revenue.",
    approach: [
      "Audit existing demand channels, search visibility and conversion bottlenecks before scaling spend.",
      "Align campaign messaging directly with high-intent landing pages and clear conversion paths.",
      "Connect lead capture directly into CRM and automated follow-up workflows so enquiries are never lost.",
      "Review performance regularly against qualified pipeline and cost per acquisition.",
    ],
    deliverables: [
      {
        title: "Technical & Commercial SEO",
        detail: "Site architecture, search intent mapping, high-authority service pages and structured technical hygiene.",
      },
      {
        title: "Paid Search & Paid Social",
        detail: "Disciplined campaign structures across Google and LinkedIn focused on qualified demand capture.",
      },
      {
        title: "Conversion Rate Optimization",
        detail: "Messaging clarity, landing page architecture, form friction reduction and structured experimentation.",
      },
      {
        title: "Editorial & Demand Content",
        detail: "Clear, authoritative buyer guides, service collateral and comparison assets built for decision-makers.",
      },
    ],
    connectedWith: ["ecommerce", "web-development", "data-intelligence"],
    idealFor: [
      "B2B and service businesses seeking consistent, predictable inbound enquiries",
      "Companies spending on paid media without clear attribution to closed business",
      "Organizations preparing to enter new geographic or industry markets",
    ],
  },
  {
    slug: "web-development",
    number: "04",
    title: "Web & Digital Experiences",
    shortDescription: "Websites, applications, portals and custom digital products.",
    headline: "Digital platforms engineered for clarity, speed and commercial reliability.",
    overview:
      "Your website is often the first serious evaluation a buyer makes of your business. We design and engineer fast, accessible, maintainable websites and custom web applications built around how your business actually operates.",
    challenge:
      "Slow templates, fragile plugin stacks and disconnected marketing sites hold back both search visibility and conversion rates—while making every content update or system integration unnecessarily difficult.",
    approach: [
      "Start with information architecture, buyer journeys and clear editorial hierarchy before visual polish.",
      "Engineer modern, responsive frontends with clean semantic code, strong Core Web Vitals and accessibility compliance.",
      "Integrate websites cleanly with CRMs, booking engines, analytics and internal workflows from day one.",
      "Hand over clean documentation and full ownership of your codebase and infrastructure.",
    ],
    deliverables: [
      {
        title: "Corporate & Consultancy Websites",
        detail: "Bespoke, high-credibility web platforms tailored to international B2B and growth-stage organizations.",
      },
      {
        title: "Custom Web Applications & Portals",
        detail: "Client portals, booking interfaces, quote calculators and internal operational web tools.",
      },
      {
        title: "CMS & Content Architecture",
        detail: "Structured editing workflows so your internal team can publish and update pages without friction.",
      },
      {
        title: "Performance & Technical Modernization",
        detail: "Legacy rebuilds, Core Web Vitals optimization and clean API-first architecture.",
      },
    ],
    connectedWith: ["ecommerce", "events-hospitality", "ai-automation"],
    idealFor: [
      "Growing companies outgrowing an outdated template or fragmented website",
      "Businesses needing custom booking, quoting or customer portal functionality",
      "Teams wanting complete ownership and clean long-term maintainability",
    ],
  },
  {
    slug: "ai-automation",
    number: "05",
    title: "AI & Business Automation",
    shortDescription: "AI agents, CRM systems, integrations and workflows.",
    headline: "Remove repetitive manual work and connect the tools your business relies on.",
    overview:
      "Modern businesses rarely suffer from a shortage of software—they suffer from tools that do not communicate. We design practical CRM architectures, system integrations and reliable AI-assisted workflows that save operational hours and improve response speed.",
    challenge:
      "Leads wait hours for a reply, teams copy data manually between spreadsheets and CRMs, and critical follow-ups fall through the cracks because systems are stitched together with ad-hoc workarounds.",
    approach: [
      "Map your actual operational workflows from first enquiry through delivery and follow-up.",
      "Identify high-friction manual steps where deterministic automation or AI assistance adds genuine reliability.",
      "Build observable, resilient integrations with clear error handling and human oversight where judgment matters.",
      "Document every workflow clearly so your team understands and controls how systems behave.",
    ],
    deliverables: [
      {
        title: "CRM Architecture & Pipeline Setup",
        detail: "Structured stages, automated lead routing, qualification rules and clean data hygiene.",
      },
      {
        title: "Applied AI Assistants & Triage",
        detail: "Enquiry qualification, knowledge-base retrieval, internal drafting and structured intake routing.",
      },
      {
        title: "Cross-Platform Integrations",
        detail: "Reliable API bridges connecting web forms, billing, scheduling, project tools and reporting.",
      },
      {
        title: "Automated Follow-Up & Onboarding",
        detail: "Immediate response sequences, booking confirmations and client onboarding checklists.",
      },
    ],
    connectedWith: ["web-development", "data-intelligence", "events-hospitality"],
    idealFor: [
      "Teams losing leads due to slow manual enquiry response times",
      "Operations burdened by repetitive data entry across disconnected platforms",
      "Businesses seeking practical, dependable AI adoption without hype or fragility",
    ],
  },
  {
    slug: "creative-branding",
    number: "06",
    title: "Creative & Branding",
    shortDescription: "Brand identity, visual design, campaigns and video.",
    headline: "Present your business with the authority and clarity your work deserves.",
    overview:
      "When a strong business looks inconsistent online, buyers hesitate. We craft disciplined brand identities, design systems and campaign creative that communicate credibility across international markets—without decorative noise.",
    challenge:
      "As companies grow, visual assets, pitch decks, websites and campaign materials drift apart, leaving prospects with a fragmented impression that undersells the quality of the business.",
    approach: [
      "Clarify positioning, audience expectations and messaging hierarchy before touching visual form.",
      "Develop cohesive typographic, colour and layout systems that scale effortlessly across web and print.",
      "Produce practical templates and guidelines your team can actually use day to day.",
    ],
    deliverables: [
      {
        title: "Brand Identity & Visual Systems",
        detail: "Wordmarks, typographic hierarchy, colour architecture and concise brand usage guidelines.",
      },
      {
        title: "Digital & UI Design Systems",
        detail: "Reusable component libraries and editorial design standards built for engineering handoff.",
      },
      {
        title: "Campaign & Sales Collateral",
        detail: "Executive pitch decks, capability profiles, digital ad frameworks and launch assets.",
      },
      {
        title: "Motion & Video Direction",
        detail: "Clean product walkthroughs, brand explainers and structured social video assets.",
      },
    ],
    connectedWith: ["events-hospitality", "ecommerce", "web-development"],
    idealFor: [
      "Established businesses rebranding to match their current market stature",
      "Companies preparing for international expansion or enterprise sales",
      "Teams needing consistent visual standards across web, decks and campaigns",
    ],
  },
  {
    slug: "data-intelligence",
    number: "07",
    title: "Data & Intelligence",
    shortDescription: "Analytics, attribution, reporting and business dashboards.",
    headline: "Make confident decisions from one clear view of your business numbers.",
    overview:
      "Disconnected spreadsheets and conflicting platform reports slow down leadership decisions. We implement clean tracking, commercial attribution and unified executive dashboards so you always know what is working and why.",
    challenge:
      "Ad platforms claim credit for the same conversions, website analytics do not match CRM records, and compiling weekly performance updates eats up hours of team time.",
    approach: [
      "Define the commercial questions leadership actually needs answered each week and month.",
      "Implement accurate server-side and client-side event tracking aligned with privacy standards.",
      "Connect marketing spend, website behaviour and CRM revenue stages into one source of truth.",
    ],
    deliverables: [
      {
        title: "Analytics & Event Architecture",
        detail: "Clean GA4, server-side tagging and conversion tracking built for accuracy over noise.",
      },
      {
        title: "Marketing & Pipeline Attribution",
        detail: "End-to-end visibility from initial touchpoint through qualified enquiry and closed deal.",
      },
      {
        title: "Executive Reporting Dashboards",
        detail: "Automated, readable dashboards tailored to founders, marketing leads and operations.",
      },
      {
        title: "Data Hygiene & Governance",
        detail: "Consistent UTM standards, CRM field validation and recurring reporting cadences.",
      },
    ],
    connectedWith: ["ecommerce", "growth-marketing", "ai-automation"],
    idealFor: [
      "Founders and leadership teams tired of conflicting channel reports",
      "Growing marketing teams scaling budgets across multiple acquisition channels",
      "Businesses needing clean CRM and operational visibility before automating",
    ],
  },
  {
    slug: "technology-partnerships",
    number: "08",
    title: "Technology Partnerships",
    shortDescription: "White-label delivery, development and agency fulfillment.",
    headline: "Dependable technical and creative execution behind your agency brand.",
    overview:
      "Agencies and consultancies often turn down technical, automation or web retainers because hiring senior specialists in-house takes months. We operate as your quiet, accountable delivery partner—working cleanly inside your process.",
    challenge:
      "Unreliable freelancers miss deadlines, compromise client relationships and force agency principals back into hands-on troubleshooting instead of growing client accounts.",
    approach: [
      "Agree on clear technical scopes, communication cadences and white-label boundaries upfront.",
      "Provide senior engineering, automation and design execution under your brand or alongside your team.",
      "Maintain predictable delivery standards, clean codebases and thorough client-ready documentation.",
    ],
    deliverables: [
      {
        title: "White-Label Web & App Delivery",
        detail: "Production websites, landing systems and custom builds delivered to your design and QA standards.",
      },
      {
        title: "Automation & CRM Implementation",
        detail: "Turnkey CRM setups, integrations and AI workflow builds for your agency's client roster.",
      },
      {
        title: "Overflow Engineering Capacity",
        detail: "Structured monthly retainers or project pods to handle peak client demand reliably.",
      },
      {
        title: "Technical Scoping Support",
        detail: "Pre-sales architecture input and realistic timeline estimation for complex client proposals.",
      },
    ],
    connectedWith: ["web-development", "ai-automation", "creative-branding"],
    idealFor: [
      "Marketing and creative agencies adding web engineering or AI automation to client retainers",
      "Management consultants needing reliable technical implementation partners",
      "Boutique studios scaling delivery capacity without fixed full-time payroll overhead",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
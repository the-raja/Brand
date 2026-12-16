export interface SolutionItem {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  imageSrc: string;
  imageAlt: string;
  headline: string;
  overview: string;
  bottlenecks: string[];
  systemArchitecture: {
    stage: string;
    detail: string;
  }[];
  relevantServices: string[];
  outcomes: string[];
}

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: "ecommerce",
    number: "01",
    title: "E-commerce & D2C",
    shortDescription: "Customer acquisition, conversion and retention.",
    imageSrc: "/assets/industries/ecommerce.webp",
    imageAlt:
      "Curated modern retail boutique interior displaying apparel and D2C merchandise",
    headline: "Build a commerce engine focused on unit economics, conversion clarity and repeat purchase.",
    overview:
      "Rising acquisition costs leave little room for leaky storefronts or disconnected retention efforts. We work with commerce brands to improve storefront speed and conversion, tighten paid acquisition around contribution margin, and automate lifecycle retention across customer segments.",
    bottlenecks: [
      "Heavy storefront themes slow down mobile browsing and erode checkout completion.",
      "Paid acquisition scales top-line traffic without accounting for margin or repeat purchase rate.",
      "Post-purchase communication and customer support rely on manual workflows.",
    ],
    systemArchitecture: [
      {
        stage: "High-Speed Storefront Experience",
        detail: "Clean product architecture, clear merchandising hierarchy and frictionless checkout paths.",
      },
      {
        stage: "Margin-Aware Acquisition",
        detail: "Search, shopping and paid social structured around product profitability and inventory.",
      },
      {
        stage: "Retention & Order Intelligence",
        detail: "Automated post-purchase journeys, support triage and cohort performance dashboards.",
      },
    ],
    relevantServices: ["web-development", "growth-marketing", "data-intelligence"],
    outcomes: [
      "Faster mobile storefronts and cleaner product discovery",
      "Better alignment between ad spend, inventory and net margin",
      "Stronger repeat purchase workflows without manual campaign overhead",
    ],
  },
  {
    slug: "events-hospitality",
    number: "02",
    title: "Events & Hospitality",
    shortDescription: "Better enquiries, smoother bookings and client management.",
    imageSrc: "/assets/industries/events-hospitality.webp",
    imageAlt:
      "Contemporary hospitality lounge and private event setting with architectural lighting",
    headline: "Elevate how guests and corporate buyers discover, enquire and book with you.",
    overview:
      "In hospitality and events, perception shapes pricing power before a single conversation begins. We build refined digital experiences that showcase venues and services with authority, paired with structured enquiry handling so high-value group and corporate bookings move smoothly from interest to deposit.",
    bottlenecks: [
      "Websites fail to communicate the true standard of the venue or service on mobile devices.",
      "Event enquiries require slow back-and-forth emails just to gather dates, headcount and requirements.",
      "Repeat corporate clients and past enquiries sit unsegmented in spreadsheets.",
    ],
    systemArchitecture: [
      {
        stage: "Editorial Digital Presence",
        detail: "Clean, high-trust venue and package presentations built around buyer confidence.",
      },
      {
        stage: "Structured Booking Intake",
        detail: "Tailored enquiry flows capturing event dates, capacity and format cleanly upfront.",
      },
      {
        stage: "Client Lifecycle Automation",
        detail: "Automated proposal follow-ups, deposit reminders and post-event feedback sequences.",
      },
    ],
    relevantServices: ["web-development", "creative-branding", "ai-automation"],
    outcomes: [
      "Higher-quality event and group enquiries with complete details upfront",
      "Less manual inbox triage for venue coordinators and sales managers",
      "Consistent brand presentation across web, corporate decks and campaigns",
    ],
  },
  {
    slug: "home-services",
    number: "03",
    title: "Home Services",
    shortDescription: "More local enquiries. Better booking and follow-up.",
    imageSrc: "/assets/industries/home-services.webp",
    imageAlt:
      "Bright contemporary residential interior with architectural fireplace and natural flooring",
    headline: "Turn local search visibility into booked jobs without missed calls or manual chasing.",
    overview:
      "Home service businesses win or lose on local visibility and response speed. When a homeowner needs urgent help or a quote, the company that shows up clearly and responds first wins the job. We connect local search, high-clarity service pages and automated booking follow-ups into one reliable system.",
    bottlenecks: [
      "Enquiries arrive by phone, web form and ads while crews are on site, causing slow callbacks.",
      "Service area pages are thin or generic, limiting organic visibility across high-value suburbs.",
      "Estimates go out manually with little structured follow-up, leaving revenue on the table.",
    ],
    systemArchitecture: [
      {
        stage: "Local Demand Capture",
        detail: "Structured service-area SEO and targeted local paid search focused on high-margin jobs.",
      },
      {
        stage: "Instant Enquiry Intake",
        detail: "Fast mobile quote forms with job-type qualification and immediate automated confirmation.",
      },
      {
        stage: "Automated Follow-Up",
        detail: "CRM pipeline routing, estimate reminders and review collection workflows after job completion.",
      },
    ],
    relevantServices: ["growth-marketing", "web-development", "ai-automation"],
    outcomes: [
      "Faster response times to inbound homeowner enquiries",
      "Clear visibility into which suburbs and job types drive the best return",
      "Reduced administrative burden on office staff and field supervisors",
    ],
  },
  {
    slug: "education",
    number: "04",
    title: "Education",
    shortDescription: "Admission campaigns and connected enquiry management.",
    imageSrc: "/assets/industries/education.webp",
    imageAlt:
      "Modern brick and stone university campus courtyard with academic buildings",
    headline: "Connect prospective students and parents with clear programmes and responsive admissions.",
    overview:
      "Educational institutions, training providers and specialized academies manage long consideration cycles across multiple cohorts. We combine clear programme architecture, targeted admission campaigns and connected CRM tracking so admissions teams focus on serious applicants rather than repetitive triage.",
    bottlenecks: [
      "Prospective students struggle to compare courses, eligibility and intake dates across cluttered websites.",
      "Admissions teams manage enquiries across spreadsheets, phone calls and scattered forms.",
      "Leadership lacks clear visibility into cost per enrolled student by campaign or programme.",
    ],
    systemArchitecture: [
      {
        stage: "Programme Discovery & Campaigns",
        detail: "Clear course landing pages paired with search and social campaigns timed to intake cycles.",
      },
      {
        stage: "Guided Enquiry & Application",
        detail: "Automated eligibility screening, prospectus delivery and counsellor booking links.",
      },
      {
        stage: "Enrollment Attribution",
        detail: "Unified tracking connecting campaign touchpoints through to campus visits and enrollment.",
      },
    ],
    relevantServices: ["growth-marketing", "ai-automation", "data-intelligence"],
    outcomes: [
      "Better-informed prospective applicants before counsellor conversations",
      "Zero dropped enquiries during peak admission windows",
      "Clear reporting across programmes, campuses and acquisition channels",
    ],
  },
  {
    slug: "agencies",
    number: "05",
    title: "Agencies & Consultants",
    shortDescription: "Reliable white-label delivery and technical support.",
    imageSrc: "/assets/industries/agencies.webp",
    imageAlt:
      "Minimalist creative consultancy workspace with steel-framed windows and timber table",
    headline: "Deliver complex websites, integrations and AI workflows without expanding fixed payroll.",
    overview:
      "Advisory firms, brand studios and performance agencies frequently uncover client needs that sit outside their core team's capacity. We step in as a dependable technical and automation delivery partner—protecting your client relationships with senior execution and transparent timelines.",
    bottlenecks: [
      "Turning away website builds or CRM automation scopes because internal bandwidth is capped.",
      "Managing inconsistent freelance contractors who require constant supervision.",
      "Struggling to scope technical builds accurately during client pitch cycles.",
    ],
    systemArchitecture: [
      {
        stage: "Pre-Sales Technical Scoping",
        detail: "Clear architecture outlines, realistic timelines and deliverable breakdowns for your proposals.",
      },
      {
        stage: "White-Label Engineering & Build",
        detail: "Design systems, Next.js builds, CMS setups and automation workflows delivered under strict NDA.",
      },
      {
        stage: "Clean Handoff & Retainer Support",
        detail: "Thorough documentation, staging QA and ongoing post-launch technical maintenance.",
      },
    ],
    relevantServices: ["technology-partnerships", "web-development", "ai-automation"],
    outcomes: [
      "Expanded service revenue per client without full-time hiring risk",
      "Predictable delivery standards and clean technical communication",
      "A long-term engineering partner invested in protecting your agency reputation",
    ],
  },
  // {
  //   slug: "real-estate",
  //   number: "06",
  //   title: "Real Estate",
  //   shortDescription: "Property enquiries, lead management and follow-ups.",
  //   imageSrc: "/assets/industries/real-estate.webp",
  //   imageAlt:
  //     "Contemporary architectural residence with timber soffits, glass doors and reflection pool",
  //   headline: "Capture serious property buyers and investors with structured qualification and timely follow-up.",
  //   overview:
  //     "Real estate teams handle high-value transactions where responsiveness, credibility and organized follow-up define conversion. We build clean property and development showcases integrated directly with CRM qualification, instant brochure delivery and viewing scheduling.",
  //   bottlenecks: [
  //     "Agents spend hours qualifying low-intent portal leads manually.",
  //     "Project microsites and landing pages fail to convey institutional trust to international buyers.",
  //     "Long-horizon buyer enquiries go cold because follow-up stops after week one.",
  //   ],
  //   systemArchitecture: [
  //     {
  //       stage: "Development & Portfolio Showcases",
  //       detail: "Minimal, authoritative digital presentations for developments, brokerages and property groups.",
  //     },
  //     {
  //       stage: "Enquiry Qualification & Routing",
  //       detail: "Structured intake capturing budget range, timeline and unit preference before agent assignment.",
  //     },
  //     {
  //       stage: "Viewing & Nurture Workflows",
  //       detail: "Automated calendar scheduling, floorplan delivery and disciplined multi-month follow-ups.",
  //     },
  //   ],
  //   relevantServices: ["web-development", "ai-automation", "growth-marketing"],
  //   outcomes: [
  //     "Agents spend more time with qualified, high-intent buyers and investors",
  //     "Consistent brand presentation across local and international campaigns",
  //     "Reliable long-term follow-up across multi-month buying cycles",
  //   ],
  // },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return SOLUTIONS.find((solution) => solution.slug === slug);
}
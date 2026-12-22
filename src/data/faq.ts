export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What types of businesses do you work with?",
    answer:
      "We work with established small-to-mid-sized businesses, growth-stage companies and B2B service providers that have outgrown fragmented vendors. Across industries—including home services, hospitality, education, e-commerce, real estate and agencies—our clients value clear systems, dependable execution and measurable business outcomes.",
  },
  {
    question: "Can I hire you for just one service?",
    answer:
      "Yes. Many clients start with a focused requirement, such as a website rebuild, a CRM automation setup or a structured acquisition programme. Even when starting with one discipline, we design it so it connects cleanly with the rest of your business.",
  },
  {
    question: "Do you offer monthly retainers?",
    answer:
      "Yes. Alongside fixed-scope projects, we offer monthly partnerships covering ongoing growth marketing, conversion optimization, technical maintenance and workflow automation. Scopes are agreed upfront and reviewed regularly against clear priorities.",
  },
  {
    question: "Can you work with our existing team?",
    answer:
      "Yes. We frequently collaborate alongside internal marketing leads, sales teams or external specialists. We adapt to clear communication cadences, shared documentation and practical handoffs without duplicating effort.",
  },
  {
    question: "Do you provide white-label services?",
    answer:
      "Yes. We partner with marketing, creative and advisory agencies to deliver websites, web applications, CRM implementations and automation workflows behind their brand, with strict confidentiality and predictable timelines.",
  },
  {
    question: "Who owns the website and systems you build?",
    answer:
      "You do. Upon completion and agreed settlement, you retain full ownership of your domain, codebase, content, ad accounts, analytics properties and automation workflows. We never lock clients into proprietary hosting or closed systems.",
  },
  {
    question: "How do you measure progress?",
    answer:
      "We align on practical commercial indicators before work begins—such as qualified enquiry volume, booking conversion rates, response speed, operational hours saved or pipeline visibility—and report against those agreed benchmarks cleanly.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. Our processes, communication standards and delivery schedules are built for businesses across the US, UK, Europe, Australia and India, with structured asynchronous updates and overlapping meeting windows.",
  },
  {
    question: "What are AEO and GEO?",
    answer:
      "AEO (answer engine optimization) gets your business into direct answers on Google and voice search. GEO (generative engine optimization) gets you mentioned when people ask AI tools like ChatGPT or Perplexity for a recommendation. Both sit on top of regular SEO.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free 30-minute call. You’ll leave with a clear plan, whether you hire us or not.",
  },
];

export const SOLUTION_FAQS: Record<string, FaqItem[]> = {
  ecommerce: [
    {
      question: "Which e-commerce platforms do you work with?",
      answer:
        "We build and optimize storefronts on Shopify, Shopify Plus, WooCommerce, and custom headless Next.js architectures—choosing the stack that fits your catalog complexity, margins, and internal team.",
    },
    {
      question: "How do you improve ROAS and checkout conversion together?",
      answer:
        "Instead of sending paid traffic to slow generic pages, we align Meta and Google ad creative with fast, mobile-first landing pages, streamlined checkout flows, and clean server-side conversion tracking.",
    },
    {
      question: "Can you automate order, inventory, and retention workflows?",
      answer:
        "Yes. Using n8n and native APIs, we connect your store with your ERP, shipping tools, WhatsApp, and email/CRM so abandoned-cart recovery, order updates, and repeat-buyer flows run automatically.",
    },
    {
      question: "Do you handle both paid acquisition and organic/AI search?",
      answer:
        "Yes. We pair performance marketing for immediate revenue with technical SEO, AEO, and GEO so your products and brand also appear in Google Shopping, organic search, and AI recommendations.",
    },
    {
      question: "Will we keep full ownership of our store, ad accounts, and data?",
      answer:
        "Yes. You retain 100% ownership of your storefront code, domain, customer data, ad accounts, and automation workflows with zero lock-in.",
    },
  ],
  "events-hospitality": [
    {
      question: "How do you help venues and hospitality brands get more direct bookings?",
      answer:
        "We reduce dependence on high-commission third-party aggregators by combining high-intent local SEO/AEO, targeted paid campaigns, and fast mobile booking or enquiry experiences.",
    },
    {
      question: "Can you automate event enquiries, RSVPs, and guest follow-ups?",
      answer:
        "Yes. We build n8n workflows that capture website, WhatsApp, and ad enquiries, qualify event dates and budgets automatically, sync them to your CRM, and trigger instant guest confirmations.",
    },
    {
      question: "Do you build custom portals for events, ticketing, or multi-venue calendars?",
      answer:
        "Yes. Our in-house developers build custom booking engines, RSVP portals, availability calendars, and guest management dashboards tailored to your venue or event format.",
    },
    {
      question: "How do you handle seasonal demand spikes?",
      answer:
        "We plan ad budgets, landing pages, and automated waitlists around your peak booking windows so you fill capacity efficiently without wasting spend in off-peak months.",
    },
    {
      question: "Can you work with our existing PMS, POS, or booking software?",
      answer:
        "Yes. We integrate cleanly with most hospitality and event platforms via APIs and webhooks so enquiries and bookings flow straight into the tools your staff already use.",
    },
  ],
  "home-services": [
    {
      question: "How quickly can we start getting qualified local leads?",
      answer:
        "Google Search and Local Services campaigns can begin driving calls within days of launch, while local SEO and AEO compound over 60–90 days to lower your blended cost per booked job.",
    },
    {
      question: "How do you prevent wasted ad spend on out-of-area or low-value calls?",
      answer:
        "We structure campaigns around strict service-area radiuses, high-intent service keywords, call tracking, and landing pages that pre-qualify job type and location before a lead submits.",
    },
    {
      question: "Can you automate missed-call text-backs and dispatch routing?",
      answer:
        "Yes. We connect your phone, web forms, WhatsApp, and field-service CRM using n8n so missed calls get instant SMS/WhatsApp follow-ups and booked jobs route straight to the right technician.",
    },
    {
      question: "Do you help us rank in Google Maps and AI recommendations?",
      answer:
        "Yes. We optimize your Google Business Profile, local service pages, reviews workflow, and structured data so you show up in the Map Pack and when homeowners ask AI tools who to hire nearby.",
    },
    {
      question: "Is there a long-term contract?",
      answer:
        "No. Plans run month to month with clear lead and cost-per-lead targets agreed in writing before we start.",
    },
  ],
  education: [
    {
      question: "How do you improve student enquiry quality, not just form volume?",
      answer:
        "We align ad messaging, program landing pages, and multi-step eligibility forms so prospective students and parents understand fees, schedules, and outcomes before booking a counselling call.",
    },
    {
      question: "Can you automate admissions follow-ups and counsellor assignment?",
      answer:
        "Yes. We connect your lead forms, WhatsApp, email, and admissions CRM with n8n so every enquiry receives an instant brochure/response and is routed to the right counsellor automatically.",
    },
    {
      question: "Do you build custom student portals, LMS integrations, or cohort pages?",
      answer:
        "Yes. Our engineering team builds fast course/program websites, application portals, and internal admissions dashboards tailored to your enrollment cycles.",
    },
    {
      question: "How do you handle intake-cycle deadlines and regional campaigns?",
      answer:
        "We structure campaigns around your intake calendar, scaling acquisition ahead of application cutoffs and shifting to organic SEO/AEO nurture between cohorts.",
    },
    {
      question: "Can you track enquiries all the way to enrolled students?",
      answer:
        "Yes. We connect ad platforms to your CRM stages so you see which campaigns and channels produce actual campus visits and enrollments—not just clicks.",
    },
  ],
  agencies: [
    {
      question: "How does your white-label partnership work?",
      answer:
        "We operate as your behind-the-scenes delivery team for SEO, performance marketing, websites, custom software, and n8n automation. Every deliverable and report carries your agency's branding—your clients never hear our name.",
    },
    {
      question: "Do you sign an NDA before we share client briefs?",
      answer:
        "Yes. Confidentiality is standard—we sign a mutual NDA before reviewing any client account, brief, or codebase.",
    },
    {
      question: "Can you join client calls or stay completely invisible?",
      answer:
        "Either works. Most agency partners keep us 100% invisible behind Slack/email and white-labeled reports, while some bring us onto technical scoping calls as their in-house specialists.",
    },
    {
      question: "How is partner pricing structured to protect our margins?",
      answer:
        "Because our core team operates from India with lean overhead and automated reporting, our wholesale/partner rates leave healthy margin for your agency whether you bill retainers or fixed-scope projects.",
    },
    {
      question: "Can we start with overflow work on one client account?",
      answer:
        "Yes. Many partners start with a single website build, automation setup, or ad account before expanding into a recurring delivery rhythm.",
    },
  ],
};

export const SERVICE_FAQS: Record<string, FaqItem[]> = {
  ecommerce: [
    {
      question: "Do you work with Shopify, WooCommerce, and custom headless builds?",
      answer:
        "Yes. We optimize existing Shopify and WooCommerce stores or build custom headless Next.js storefronts when speed, UX, or complex catalog logic requires it.",
    },
    {
      question: "How do you reduce cart abandonment and improve conversion rate?",
      answer:
        "We audit mobile page speed, product-page clarity, shipping/trust cues, and checkout friction, then pair UX improvements with automated email/WhatsApp recovery sequences.",
    },
    {
      question: "Can you integrate our store with ERP, inventory, and fulfillment tools?",
      answer:
        "Yes. Our developers and automation specialists connect your storefront with inventory, warehouse, accounting, and CRM platforms so stock and order statuses stay synced in real time.",
    },
    {
      question: "Do you manage e-commerce ad campaigns alongside store development?",
      answer:
        "Yes. We can handle Meta, Google Shopping, and SEO/AEO together so creative, landing pages, and conversion tracking operate as one system.",
    },
  ],
  "events-hospitality": [
    {
      question: "Can you build direct booking and event enquiry flows without heavy commissions?",
      answer:
        "Yes. We design fast, mobile-first booking and venue enquiry experiences backed by local SEO and targeted ads so more guests book directly with you.",
    },
    {
      question: "Do you automate guest confirmations, reminders, and post-event follow-ups?",
      answer:
        "Yes. Using n8n, we automate WhatsApp/email confirmations, calendar invites, deposit reminders, and review requests without manual staff follow-up.",
    },
    {
      question: "Can you build custom RSVP portals or multi-venue directories?",
      answer:
        "Yes. Our in-house developers build custom ticketing, RSVP, and availability portals tailored to your hospitality brand or event series.",
    },
    {
      question: "How do you measure success for hospitality and events?",
      answer:
        "We track qualified enquiries, direct room/table/venue bookings, cost per booking, and repeat guest engagement—not vanity traffic.",
    },
  ],
  "growth-marketing": [
    {
      question: "What is the difference between SEO, AEO, and GEO?",
      answer:
        "SEO ranks your site in traditional Google results. AEO (Answer Engine Optimization) structures content for direct answers and voice search. GEO (Generative Engine Optimization) positions your brand to be recommended inside AI tools like ChatGPT, Gemini, and Perplexity.",
    },
    {
      question: "How do you manage Meta and Google Ads without wasting budget?",
      answer:
        "We set up server-side and CRM conversion tracking first, focus on high-intent commercial keywords and tested creative angles, and optimize toward cost per qualified lead or sale—not clicks.",
    },
    {
      question: "How is ad spend handled?",
      answer:
        "Ad spend is billed separately and paid directly to Meta/Google on your own ad accounts, so you always see exact platform spend and retain full historical data.",
    },
    {
      question: "How soon do we see results from growth marketing?",
      answer:
        "Paid search and social typically generate initial leads within 1–2 weeks of launch, while SEO, AEO, and GEO compound steadily over 60–120 days.",
    },
  ],
  "web-development": [
    {
      question: "What tech stack do you use for websites and web apps?",
      answer:
        "We build fast, mobile-first sites and web applications using Next.js, React, TypeScript, Tailwind CSS, and modern headless CMSs—engineered for Core Web Vitals, SEO, and conversion.",
    },
    {
      question: "Can you redesign our existing website without losing SEO rankings?",
      answer:
        "Yes. Every rebuild includes URL mapping, 301 redirect architecture, metadata preservation, structured schema, and pre-launch technical audits so your existing search equity stays intact.",
    },
    {
      question: "Will our team be able to edit pages and content easily?",
      answer:
        "Yes. We structure clean CMS schemas and modular components so your team can update copy, landing pages, and case studies without touching code.",
    },
    {
      question: "Who owns the code, domain, and hosting after launch?",
      answer:
        "You do. You receive 100% ownership of the repository, design assets, domain, and hosting accounts.",
    },
  ],
  "ai-automation": [
    {
      question: "What tools can you connect and automate?",
      answer:
        "We use n8n, webhooks, and custom APIs to connect CRMs (HubSpot, Pipedrive, Zoho), Google Sheets/Airtable, email, WhatsApp, Slack, payment gateways, and AI models.",
    },
    {
      question: "Do we need to replace our existing CRM or spreadsheets?",
      answer:
        "No. We map your current workflow first and build automations around the tools your team already uses, eliminating manual copy-pasting without disrupting operations.",
    },
    {
      question: "Where do you use AI vs deterministic automation?",
      answer:
        "Deterministic n8n workflows handle reliable routing, syncing, and alerts, while AI handles lead summarization, classification, draft replies, and data extraction—with human approval where it matters.",
    },
    {
      question: "What happens if an automation breaks or an API changes?",
      answer:
        "We build error-handling alerts and retry logic into every workflow, and provide ongoing monitoring and maintenance if you're on a monthly plan.",
    },
  ],
  "creative-branding": [
    {
      question: "What is included in a brand and media planning engagement?",
      answer:
        "Depending on your stage, we cover visual identity systems, UI design libraries, ad creative production, brand films/TV spots, and budget-first media buying across digital and traditional channels.",
    },
    {
      question: "How do you plan media buys around our budget instead of big-agency minimums?",
      answer:
        "We allocate spend strictly to the channels and placements with measurable reach or direct response for your market—never pushing high-commission inventory just to pad media fees.",
    },
    {
      question: "Can you refresh our visual identity without a full rebrand?",
      answer:
        "Yes. Many clients start with a focused visual system, ad creative kit, or website UI overhaul that elevates trust immediately while keeping core brand equity.",
    },
    {
      question: "Do we receive all editable source files and brand guidelines?",
      answer:
        "Yes. All Figma systems, typography/colour tokens, creative templates, and video masters belong to you.",
    },
  ],
  "data-intelligence": [
    {
      question: "What tracking and analytics problems do you fix?",
      answer:
        "We fix broken GA4/GTM setups, missing server-side conversion events, unattributed offline/CRM sales, and noisy dashboards so every marketing dollar ties cleanly to leads or revenue.",
    },
    {
      question: "Can you connect ad platforms to our CRM so we see real ROI?",
      answer:
        "Yes. We pass UTM, click-ID, and lead-stage data from web forms and WhatsApp into your CRM and feed closed-deal signals back into Google and Meta for smarter bidding.",
    },
    {
      question: "What do your executive reporting dashboards look like?",
      answer:
        "Clean, plain-English weekly and monthly views focused on spend, qualified leads, conversion rate, cost per acquisition, and pipeline—never 40-page vanity PDFs.",
    },
    {
      question: "How do you handle data privacy and compliance?",
      answer:
        "We follow consent-aware tracking practices, sign NDAs upfront, and keep all analytics properties and data warehouses inside accounts you own.",
    },
  ],
  "technology-partnerships": [
    {
      question: "Who are technology partnerships built for?",
      answer:
        "Marketing, creative, and advisory agencies that want reliable white-label execution across web engineering, custom software, n8n automation, SEO, and paid media without hiring full-time overhead.",
    },
    {
      question: "How do you protect client confidentiality?",
      answer:
        "We sign an NDA before any brief is shared, deliver reports and dashboards under your logo, and never contact your clients directly unless you ask us to.",
    },
    {
      question: "Can we engage you on a per-project basis or monthly capacity?",
      answer:
        "Both. We support fixed-scope project builds with clear timelines as well as ongoing monthly delivery retainers for recurring client accounts.",
    },
    {
      question: "How fast can we scope a client requirement?",
      answer:
        "Within 3 working days of a brief, you receive a written scope, fixed partner price, and delivery timeline you can mark up and present directly to your client.",
    },
  ],
};

export function getSolutionFaqs(slug: string): FaqItem[] {
  return SOLUTION_FAQS[slug] ?? FAQ_ITEMS.slice(0, 5);
}

export function getServiceFaqs(slug: string): FaqItem[] {
  return SERVICE_FAQS[slug] ?? FAQ_ITEMS.slice(0, 5);
}

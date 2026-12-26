export interface ConceptProjectLink {
  label: string;
  href: string;
}

export interface ConceptProject {
  id: string;
  number: string;
  category: string;
  title: string;
  shortSubtitle: string;
  label: string;
  imageSrc: string;
  secondaryImageSrc?: string;
  imageAlt: string;
  summary: string;
  scope: string[];
  architectureNote: string;
  liveUrl?: string;
  liveLabel?: string;
  extraLinks?: ConceptProjectLink[];
  mockupVariant:
    | "screenshot"
    | "dual-screenshot"
    | "book-covers";
}

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: "hexcoded",
    number: "01",
    category: "Web Development",
    title: "HexCoded",
    shortSubtitle:
      "Real-time AI company chat platform built for instant answers.",
    label: "WEB DEVELOPMENT · LIVE",
    imageSrc: "/assets/work/hexcoded.webp",
    imageAlt: "HexCoded real-time AI company chat web application interface",
    summary:
      "A real-time chat system where visitors and prospective clients can ask questions and explore everything about the company, its models, and workflows instantaneously.",
    scope: [
      "Real-Time AI Chat UI",
      "Company Knowledge Retrieval",
      "Next.js Web Architecture",
      "Interactive Prompt Routing",
    ],
    architectureNote:
      "Designed for low-latency conversational discovery, pairing clean prompt chips with grounded company responses.",
    liveUrl: "https://hexcoded-ai-self.vercel.app/",
    liveLabel: "Visit live",
    mockupVariant: "screenshot",
  },
  {
    id: "clipsit",
    number: "02",
    category: "Software Development",
    title: "ClipsIt",
    shortSubtitle:
      "High-optimized auto-clipping & video editing software for long streams.",
    label: "SOFTWARE DEVELOPMENT · LIVE",
    imageSrc: "/assets/work/clipsit.webp",
    imageAlt: "ClipsIt auto-clipping and vertical video editing software",
    summary:
      "High-optimized auto-clipping and video editing software that turns multi-hour recordings and live streams into polished 9:16 vertical clips automatically.",
    scope: [
      "Desktop Video Processing",
      "Stream Peak Detection",
      "16:9 to 9:16 Auto-Reframing",
      "Offline Caption Export",
    ],
    architectureNote:
      "Built for creators and media teams who need fast local processing from hours-long VODs and live streams without manual timeline scrubbing.",
    liveUrl: "https://clipsit.pages.dev/",
    liveLabel: "Visit live",
    mockupVariant: "screenshot",
  },
  {
    id: "syncronates-tracker",
    number: "03",
    category: "Desktop Software",
    title: "Syncronates Tracker",
    shortSubtitle:
      "Company operations tracker for tasks, live status, and leave approvals.",
    label: "DESKTOP SOFTWARE · WINDOWS (.EXE)",
    imageSrc: "/assets/work/syncronates-tracker-admin.webp",
    secondaryImageSrc: "/assets/work/syncronates-tracker-employee.webp",
    imageAlt:
      "Syncronates Tracker admin task management and employee live timer views",
    summary:
      "An internal Windows (.exe) company tracker where admins assign tasks, view live employee working status, review attendance, and approve holidays in one place.",
    scope: [
      "Admin Task Assignment",
      "Live Employee Status",
      "Time & Activity Tracking",
      "Attendance & Leave Approvals",
    ],
    architectureNote:
      "Connects admin task management and employee time-tracking views into one synchronized operational system.",
    mockupVariant: "dual-screenshot",
  },
  {
    id: "mail-automation",
    number: "04",
    category: "Workflow Automation",
    title: "Google Sheets Mail Automation",
    shortSubtitle:
      "Automated email outreach and multi-step follow-ups from Google Sheets.",
    label: "WORKFLOW AUTOMATION",
    imageSrc: "/assets/work/mail-automation.webp",
    imageAlt:
      "Google Sheets automated email outreach and follow-up tracking sheet",
    summary:
      "Automated outreach pipeline that reads prospect lists directly from Google Sheets, sends personalized emails, tracks Gmail thread IDs, and triggers Followup 1 & Followup 2 automatically.",
    scope: [
      "Google Sheets Sync",
      "Automated Email Sequences",
      "Follow-Up 1 & 2 Rules",
      "Gmail Thread Tracking",
    ],
    architectureNote:
      "Eliminates manual outreach tracking by syncing send timestamps, response statuses, and automated follow-up stages directly inside the team's spreadsheet.",
    mockupVariant: "screenshot",
  },
  {
    id: "syncronates-web",
    number: "05",
    category: "Web Design",
    title: "Syncronates Interactive Web",
    shortSubtitle:
      "Premium live animated interactive frontend experience.",
    label: "WEB DESIGN · LIVE",
    imageSrc: "/assets/work/syncronates-web.webp",
    imageAlt: "Syncronates animated interactive frontend website design",
    summary:
      "A premium, live animated interactive frontend showcasing expressive typography, smooth scroll transitions, and editorial motion choreography.",
    scope: [
      "Interactive Motion Design",
      "Editorial Typography",
      "Custom Frontend Build",
      "Responsive Choreography",
    ],
    architectureNote:
      "Engineered to balance high-impact visual storytelling with smooth 60fps browser performance.",
    liveUrl: "https://syncronates-demo1.vercel.app/",
    liveLabel: "Visit live",
    mockupVariant: "screenshot",
  },
  {
    id: "book-covers",
    number: "06",
    category: "Graphic Design",
    title: "Published Book Covers",
    shortSubtitle:
      "Tear Her Pages & The Hollow Queen — live globally on Amazon.",
    label: "GRAPHIC DESIGN · AMAZON GLOBAL",
    imageSrc: "/assets/work/hexcoded.webp",
    imageAlt:
      "Tear Her Pages and The Hollow Queen book cover designs published on Amazon",
    summary:
      "Two fiction book cover designs — Tear Her Pages and The Hollow Queen — crafted for global Amazon Kindle & print storefronts with genre-authentic typography and visual atmosphere.",
    scope: [
      "Tear Her Pages (Amazon)",
      "The Hollow Queen (Amazon)",
      "Print & Digital Cover Art",
      "Display Typography",
    ],
    architectureNote:
      "Designed to stand out at both full print resolution and small Amazon search-result thumbnail sizes.",
    liveUrl: "https://www.amazon.com/dp/B0FD927JPL?th=1",
    liveLabel: "View on Amazon",
    extraLinks: [
      {
        label: "Tear Her Pages (Amazon)",
        href: "https://www.amazon.com/dp/B0FD927JPL?th=1",
      },
      {
        label: "Tear Her Pages (Canva)",
        href: "https://canva.link/mfqh2jvgoangg4b",
      },
      {
        label: "The Hollow Queen (Amazon)",
        href: "https://www.amazon.com/dp/B0F94FX5JD?th=1",
      },
      {
        label: "The Hollow Queen (Canva)",
        href: "https://canva.link/87bgkrc41m7e10n",
      },
    ],
    mockupVariant: "book-covers",
  },
];

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ConceptProject } from "@/data/work";
import { CONCEPT_PROJECTS } from "@/data/work";
import { ProjectShowcase } from "./ProjectShowcase";

type DisciplineKey =
  | "web-design"
  | "graphics-design"
  | "video-editing"
  | "seo-aeo-geo"
  | "automation";

const DISCIPLINES: {
  key: DisciplineKey;
  label: string;
  summary: string;
  emptyState?: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  projects: ConceptProject[];
}[] = [
  {
    key: "web-design",
    label: "Web / Software Dev",
    summary:
      "Interactive frontends, SaaS web apps, and production platforms built for clarity, speed, and conversion.",
    projects: [
      CONCEPT_PROJECTS[4], // Syncronates Interactive Web
      CONCEPT_PROJECTS[0], // HexCoded
      CONCEPT_PROJECTS[1], // ClipsIt
      CONCEPT_PROJECTS[2], // Syncronates Tracker
      {
        id: "editorial-web-architecture",
        number: "04",
        category: "Web Development",
        title: "Corporate & Consultancy Web Systems",
        shortSubtitle:
          "Fast, mobile-first Next.js websites built for speed and lead routing.",
        label: "CONVERSION WEB ARCHITECTURE",
        imageSrc: "/assets/services/web-development.webp",
        imageAlt: "Corporate and consultancy web system layout",
        summary:
          "Fast, mobile-first Next.js websites engineered around Core Web Vitals, clean information hierarchy, and direct CRM lead routing.",
        scope: ["Mobile-First UX", "Core Web Vitals", "CRM Intake Sync"],
        architectureNote:
          "Engineered for instant page loads and clear conversion pathways.",
        mockupVariant: "screenshot",
      },
    ],
  },
  {
    key: "graphics-design",
    label: "Graphics Design",
    summary:
      "Published book covers, brand identity systems, and print-ready visual assets crafted for global storefronts.",
    projects: [
      {
        id: "tear-her-pages",
        number: "01",
        category: "Graphic Design",
        title: "Tear Her Pages",
        shortSubtitle:
          "Published fiction book cover — live globally on Amazon.",
        label: "AMAZON GLOBAL · EDITION 01",
        imageSrc: "/assets/work/brand-identity-craft.webp",
        imageAlt: "Tear Her Pages published book cover design",
        summary:
          "Atmospheric fiction cover design engineered for high-contrast legibility at both full print scale and Amazon search thumbnails.",
        scope: ["Print & Kindle Cover", "Display Typography", "Amazon KDP"],
        architectureNote: "Live on Amazon Global & Canva.",
        liveUrl: "https://www.amazon.com/dp/B0FD927JPL?th=1",
        liveLabel: "Live on Amazon",
        extraLinks: [
          {
            label: "Live on Amazon",
            href: "https://www.amazon.com/dp/B0FD927JPL?th=1",
          },
          {
            label: "Canva master",
            href: "https://canva.link/mfqh2jvgoangg4b",
          },
        ],
        mockupVariant: "book-covers",
      },
      {
        id: "the-hollow-queen",
        number: "02",
        category: "Graphic Design",
        title: "The Hollow Queen",
        shortSubtitle:
          "Published fiction book cover — live globally on Amazon.",
        label: "AMAZON GLOBAL · EDITION 02",
        imageSrc: "/assets/work/brand-identity-craft.webp",
        imageAlt: "The Hollow Queen published book cover design",
        summary:
          "Moody editorial fantasy cover pairing structured serif hierarchy with dark atmospheric tonal depth for global release.",
        scope: ["Cover Art Direction", "Title Lockup", "Global Storefront"],
        architectureNote: "Live on Amazon Global & Canva.",
        liveUrl: "https://www.amazon.com/dp/B0F94FX5JD?th=1",
        liveLabel: "Live on Amazon",
        extraLinks: [
          {
            label: "Live on Amazon",
            href: "https://www.amazon.com/dp/B0F94FX5JD?th=1",
          },
          {
            label: "Canva master",
            href: "https://canva.link/87bgkrc41m7e10n",
          },
        ],
        mockupVariant: "book-covers",
      },
      {
        id: "brand-identity-systems",
        number: "03",
        category: "Graphic Design",
        title: "Brand Identity & Ad Creatives",
        shortSubtitle:
          "Logos, typography scales, pitch decks, and social ad creative kits.",
        label: "VISUAL SYSTEMS & PRINT",
        imageSrc: "/assets/work/brand-identity-craft.webp",
        imageAlt: "Editorial print and brand identity typography system",
        summary:
          "Logos, typography scales, pitch decks, brochures, and performance ad creative kits built to unify brand presentation.",
        scope: ["Brand Guidelines", "Social & Ad Kits", "Sales Collateral"],
        architectureNote: "Cohesive print and digital brand systems.",
        mockupVariant: "screenshot",
      },
    ],
  },
  {
    key: "video-editing",
    label: "Video Editing",
    summary:
      "Video reels, brand films, and post-production samples are currently being curated for this space.",
    emptyState: {
      title: "Video showcase uploads coming soon.",
      description:
        "We are adding our latest short-form reels, commercial cuts, and product walkthrough videos here. Reach out if you'd like private reel samples for your niche.",
      ctaLabel: "Request video samples",
      ctaHref: "/contact?service=video-editing#enquiry-form",
    },
    projects: [],
  },
  {
    key: "seo-aeo-geo",
    label: "SEO, AEO & GEO",
    summary:
      "Technical search architecture, structured schema, and AI-citation optimization built to rank across Google and AI assistants.",
    projects: [
      {
        id: "search-ai-visibility",
        number: "01",
        category: "SEO, AEO & GEO",
        title: "Technical SEO, AEO & AI Citations",
        shortSubtitle:
          "Structured schema and entity architecture for Google, ChatGPT & Perplexity.",
        label: "SEARCH & GENERATIVE VISIBILITY",
        imageSrc: "/assets/services/seo-aeo-geo.webp",
        imageAlt: "SEO, AEO and GEO search visibility architecture",
        summary:
          "Structured JSON-LD knowledge graphs, llms.txt endpoints, and entity-aligned landing pages built for Google, ChatGPT, Gemini, and Perplexity.",
        scope: [
          "Technical SEO & Schema",
          "Answer Engine Optimization",
          "Generative AI Citations",
        ],
        architectureNote: "Built for traditional and AI search discovery.",
        mockupVariant: "screenshot",
      },
      {
        id: "demand-attribution-framework",
        number: "02",
        category: "SEO, AEO & GEO",
        title: "Search Demand & Attribution",
        shortSubtitle:
          "High-intent commercial landing pages paired with server-side tracking.",
        label: "PAID & ORGANIC ATTRIBUTION",
        imageSrc: "/assets/work/campaign-editorial.webp",
        imageAlt: "Search demand and campaign attribution system",
        summary:
          "High-intent commercial landing architecture paired with server-side conversion tracking so every search click maps directly to qualified pipeline.",
        scope: ["Intent Mapping", "Conversion Tracking", "Pipeline Reporting"],
        architectureNote: "Ties search demand directly to pipeline.",
        mockupVariant: "screenshot",
      },
    ],
  },
  {
    key: "automation",
    label: "Automation",
    summary:
      "Deterministic workflow systems connecting spreadsheets, email, CRMs, and internal operations so repetitive work runs on its own.",
    projects: [
      CONCEPT_PROJECTS[3], // Google Sheets Mail Automation
      {
        id: "n8n-crm-whatsapp-sync",
        number: "03",
        category: "Workflow Automation",
        title: "n8n CRM & WhatsApp Workflows",
        shortSubtitle:
          "Automated lead triage, WhatsApp alerts, and CRM sync.",
        label: "END-TO-END BUSINESS AUTOMATION",
        imageSrc: "/assets/services/automation.webp",
        imageAlt: "n8n workflow automation architecture",
        summary:
          "Connects web forms, WhatsApp Business, calendars, and CRMs with structured AI summaries and instant lead routing without manual copy-pasting.",
        scope: ["n8n Orchestration", "WhatsApp & Email Sync", "AI Lead Triage"],
        architectureNote: "Deterministic workflows with human oversight.",
        mockupVariant: "screenshot",
      },
    ],
  },
];

const HASH_TO_KEY: Record<string, DisciplineKey> = {
  "web-software-dev": "web-design",
  "web-design": "web-design",
  "graphics-design": "graphics-design",
  "video-editing": "video-editing",
  "seo-aeo-geo": "seo-aeo-geo",
  automation: "automation",
};

const KEY_TO_HASH: Record<DisciplineKey, string> = {
  "web-design": "web-software-dev",
  "graphics-design": "graphics-design",
  "video-editing": "video-editing",
  "seo-aeo-geo": "seo-aeo-geo",
  automation: "automation",
};

export function WorkDisciplineExplorer() {
  const [activeKey, setActiveKey] = useState<DisciplineKey>("web-design");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const syncFromHash = () => {
      const rawHash = decodeURIComponent(window.location.hash.replace(/^#/, "")).toLowerCase();
      const matched = HASH_TO_KEY[rawHash];
      if (matched) {
        setActiveKey(matched);
        document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleSelectKey = (key: DisciplineKey) => {
    setActiveKey(key);
    const hash = KEY_TO_HASH[key];
    window.history.replaceState(null, "", `/work#${hash}`);
  };

  const activeDiscipline =
    DISCIPLINES.find((d) => d.key === activeKey) ?? DISCIPLINES[0];

  return (
    <section
      id="showcase"
      data-theme="white"
      className="w-full bg-white text-theme-ink border-t border-theme-ink/12 pt-10 pb-8 scroll-mt-20"
    >
      {/* Centered / Clean Toggle Bar */}
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-8">
        <div className="flex flex-col items-center text-center">
          <div
            role="tablist"
            aria-label="Filter work by discipline"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl sm:rounded-full border border-theme-ink/15 bg-[#F6F4ED] p-1.5"
          >
            {DISCIPLINES.map((discipline) => {
              const isSelected = discipline.key === activeKey;
              return (
                <button
                  key={discipline.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectKey(discipline.key)}
                  className={`relative cursor-pointer rounded-full px-4 sm:px-5 py-2 text-[13px] sm:text-[14px] font-medium tracking-[-0.01em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-ink ${
                    isSelected
                      ? "text-theme-on-dark"
                      : "text-theme-ink/75 hover:text-theme-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-discipline-pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.25,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                      className="absolute inset-0 rounded-full bg-theme-dark"
                    />
                  )}
                  <span className="relative z-10">{discipline.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Discipline Showcase (Matches Apple-style Light/Dark Tile Layout) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeDiscipline.key}
          role="tabpanel"
          aria-label={activeDiscipline.label}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 8, filter: "blur(2px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={
            shouldReduceMotion
              ? undefined
              : { opacity: 0, y: -4, filter: "blur(2px)" }
          }
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="w-full px-3"
        >
          {activeDiscipline.emptyState ? (
            <div className="mx-auto max-w-[960px] my-6 rounded-[14px] border border-theme-ink/12 bg-[#F6F4ED] p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="max-w-[560px]">
                <h3 className="font-[family-name:var(--font-manrope)] text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-theme-ink">
                  {activeDiscipline.emptyState.title}
                </h3>
                <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.6] text-theme-ink/75">
                  {activeDiscipline.emptyState.description}
                </p>
              </div>
              <Link
                href={activeDiscipline.emptyState.ctaHref}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-theme-dark px-5 py-3 text-[13px] font-medium text-theme-on-dark hover:bg-theme-dark-accent transition-colors duration-200"
              >
                <span>{activeDiscipline.emptyState.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          ) : (
            <ProjectShowcase
              projects={activeDiscipline.projects}
              showFullDetails
            />
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

import Link from "next/link";
import type { ConceptProject } from "@/data/work";
import { ConceptMockup } from "./ConceptMockup";

interface ProjectShowcaseProps {
  projects: ConceptProject[];
  showFullDetails?: boolean;
}

const SHORT_SUBTITLES: Record<string, string> = {
  "concept-web-platform":
    "Editorial corporate web architecture and consultation routing.",
  "concept-automation-system":
    "Automated inbound triage, AI summaries and CRM sync.",
  "concept-growth-architecture":
    "High-contrast campaign creative and pipeline attribution.",
  "concept-brand-identity":
    "Restrained typographic and grid identity for B2B brands.",
};

const DESCRIPTIVE_CTA_LABELS: Record<string, string> = {
  "concept-web-platform": "View web platform",
  "concept-automation-system": "View automation",
  "concept-growth-architecture": "View campaign",
  "concept-brand-identity": "View identity",
};

// Checkerboard rhythm matching Apple's 2-column 520px promo grid:
// Row 1: Light (top copy + bottom visual) | Dark (top title + center visual + bottom copy/CTAs)
// Row 2: Dark (top title + center visual + bottom copy/CTAs) | Light (top copy + bottom visual)
function isDarkTile(index: number): boolean {
  const row = Math.floor(index / 2);
  const col = index % 2;
  return (row + col) % 2 === 1;
}

export function ProjectShowcase({
  projects,
  showFullDetails = false,
}: ProjectShowcaseProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
      {projects.map((project, index) => {
        const dark = isDarkTile(index);
        const subtitle = SHORT_SUBTITLES[project.id] ?? project.summary;

        // Shared Apple-style pill CTAs in Obsidian & Champagne theme
        const ctaGroup = (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {showFullDetails ? (
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center rounded-full px-4.5 py-[7px] text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                  dark
                    ? "bg-champagne text-theme-dark hover:bg-champagne-soft"
                    : "bg-theme-dark text-theme-on-dark hover:bg-theme-dark-accent"
                }`}
              >
                Build similar
              </Link>
            ) : (
              <>
                <Link
                  href={`/work#${project.id}`}
                  aria-label={`View ${project.title} concept architecture`}
                  className={`inline-flex items-center justify-center rounded-full px-4.5 py-[7px] text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                    dark
                      ? "bg-champagne text-theme-dark hover:bg-champagne-soft"
                      : "bg-theme-dark text-theme-on-dark hover:bg-theme-dark-accent"
                  }`}
                >
                  {DESCRIPTIVE_CTA_LABELS[project.id] ?? "View concept"}
                </Link>
                <Link
                  href="/contact"
                  className={`inline-flex items-center justify-center rounded-full border px-4.5 py-[7px] text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                    dark
                      ? "border-champagne/60 text-champagne hover:bg-champagne hover:text-theme-dark"
                      : "border-theme-ink/35 text-theme-ink hover:bg-theme-dark hover:text-theme-on-dark hover:border-theme-dark"
                  }`}
                >
                  Build similar
                </Link>
              </>
            )}
          </div>
        );

        // Dark tile layout — matches Apple Watch Series 12 tile:
        // Title at top -> centered visual in middle -> subtitle + CTAs at bottom
        if (dark) {
          return (
            <article
              key={project.id}
              id={project.id}
              className="scroll-mt-28 group relative flex flex-col items-center justify-between overflow-hidden rounded-none bg-[#0A0C0E] text-theme-on-dark h-[480px] md:h-[520px] px-6 sm:px-10 pt-9 sm:pt-10 pb-8 sm:pb-9"
            >
              {/* Top Title */}
              <div className="relative z-10 text-center">
                <h3 id={`work-title-${project.id}`} className="font-[family-name:var(--font-manrope)] text-[26px] sm:text-[32px] lg:text-[34px] font-bold tracking-[-0.025em] leading-[1.08] text-white text-balance">
                  {project.title}
                </h3>
              </div>

              {/* Center Visual */}
              <Link
                href={`/work#${project.id}`}
                aria-label={`View ${project.title}`}
                className="relative z-10 my-auto w-[84%] sm:w-[76%] max-w-[400px] block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              >
                <div className="rounded-[10px] overflow-hidden border border-white/12 shadow-[0_18px_48px_-14px_rgba(0,0,0,0.8)] [&>div]:!rounded-none [&>div]:!border-0">
                  <ConceptMockup project={project} />
                </div>
              </Link>

              {/* Bottom Subtitle + CTAs */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <p className="max-w-[380px] text-[15px] sm:text-[16px] font-normal leading-[1.38] text-white/82 text-balance">
                  {subtitle}
                </p>
                {ctaGroup}
              </div>
            </article>
          );
        }

        // Light tile layout — matches Apple iPad tile:
        // Title + subtitle + CTAs at top -> centered visual rising cleanly below
        return (
          <article
            key={project.id}
            id={project.id}
            className="scroll-mt-28 group relative flex flex-col items-center justify-between overflow-hidden rounded-none bg-[#F6F4ED] text-theme-ink h-[480px] md:h-[520px] px-6 sm:px-10 pt-9 sm:pt-11 pb-5 sm:pb-6"
          >
            {/* Top Centered Copy + CTAs */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <h3 id={`work-title-${project.id}`} className="font-[family-name:var(--font-manrope)] text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.03em] leading-[1.06] text-theme-ink text-balance">
                {project.title}
              </h3>

              <p className="mt-2 max-w-[380px] text-[15px] sm:text-[17px] font-normal leading-[1.35] text-theme-ink/78 text-balance">
                {subtitle}
              </p>

              {ctaGroup}
            </div>

            {/* Bottom Centered Floating Visual */}
            <Link
              href={`/work#${project.id}`}
              aria-label={`View ${project.title}`}
              className="relative z-10 mt-auto w-[84%] sm:w-[76%] max-w-[400px] block pt-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.02]"
            >
              <div className="rounded-[10px] overflow-hidden border border-theme-ink/10 shadow-[0_14px_38px_-14px_rgba(23,23,23,0.22)] [&>div]:!rounded-none [&>div]:!border-0">
                <ConceptMockup project={project} />
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

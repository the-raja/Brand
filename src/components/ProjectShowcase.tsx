import Link from "next/link";
import type { ConceptProject } from "@/data/work";
import { ConceptMockup } from "./ConceptMockup";

interface ProjectShowcaseProps {
  projects: ConceptProject[];
  showFullDetails?: boolean;
}

const SHORT_SUBTITLES: Record<string, string> = {
  "concept-web-platform":
    "Editorial corporate web architecture & consultation routing.",
  "concept-automation-system":
    "Automated inbound triage, AI summaries & CRM sync.",
  "concept-growth-architecture":
    "High-contrast campaign creative & pipeline attribution.",
  "concept-brand-identity":
    "Restrained typographic & grid identity for B2B brands.",
};

function getBentoClasses(index: number): string {
  // Row 1: Card 1 (7) + Card 4 (5)
  // Row 2: Card 2 (5) + Card 3 (7)
  if (index === 0) return "lg:col-span-7 lg:order-1";
  if (index === 3) return "lg:col-span-5 lg:order-2";
  if (index === 1) return "lg:col-span-5 lg:order-3";
  if (index === 2) return "lg:col-span-7 lg:order-4";
  return "lg:col-span-6";
}

export function ProjectShowcase({
  projects,
  showFullDetails = false,
}: ProjectShowcaseProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {projects.map((project, index) => {
        const bentoClasses = getBentoClasses(index);

        if (showFullDetails) {
          return (
            <article
              key={project.id}
              id={project.id}
              className={`scroll-mt-28 group h-full flex flex-col rounded-2xl bg-theme-dark text-theme-on-dark border border-theme-on-dark/12 p-5 sm:p-6 ${bentoClasses}`}
            >
              <div className="rounded-xl overflow-hidden mb-5">
                <ConceptMockup project={project} />
              </div>

              <div className="flex flex-1 flex-col">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-theme-on-dark/65">
                  {project.number} · {project.category}
                </span>

                <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-xl lg:text-2xl font-semibold tracking-[-0.025em] leading-tight text-theme-on-dark">
                  {project.title}
                </h3>

                <p className="mt-2 mb-5 text-sm text-theme-on-dark/80 leading-relaxed">
                  {project.summary}
                </p>

                <div className="mt-auto pt-5 border-t border-theme-on-dark/12 space-y-4">
                  <p className="text-sm leading-relaxed text-theme-on-dark/75">
                    {project.architectureNote}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.scope.map((item) => (
                      <span
                        key={item}
                        className="text-xs text-theme-on-dark/80 border border-theme-on-dark/15 rounded-md px-3 py-1"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        }

        const shortSubtitle =
          SHORT_SUBTITLES[project.id] ?? project.summary;

        return (
          <Link
            key={project.id}
            id={project.id}
            href={`/work#${project.id}`}
            className={`scroll-mt-28 group relative block overflow-hidden rounded-2xl h-[380px] lg:h-[420px] cursor-pointer bg-theme-dark border border-theme-on-dark/12 ${bentoClasses}`}
          >
            {/* Full-Bleed Top-Anchored Visual Background */}
            <div className="absolute inset-0 w-full h-full transition-transform duration-500 ease-out group-hover:scale-105 [&>div]:!aspect-auto [&>div]:!h-full [&>div]:!w-full [&>div]:!rounded-none [&>div]:!border-0 [&>div]:pt-4 [&_img]:object-top">
              <ConceptMockup project={project} />
            </div>

            {/* Tight Bottom-Anchored Gradient Scrim (Top Half Untinted) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                background:
                  "linear-gradient(0deg, color-mix(in srgb, var(--color-theme-dark) 98%, transparent) 0%, color-mix(in srgb, var(--color-theme-dark) 82%, transparent) 24%, color-mix(in srgb, var(--color-theme-dark) 36%, transparent) 40%, transparent 52%)",
              }}
            />

            {/* Compact Bottom-Left Text Overlay */}
            <div className="relative z-10 h-full flex flex-col justify-end p-6">
              <div className="max-w-md">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-theme-on-dark/70">
                  {project.number}
                </span>

                <h3 className="mt-1 font-[family-name:var(--font-manrope)] text-xl lg:text-2xl font-semibold tracking-[-0.025em] leading-tight text-theme-on-dark">
                  {project.title}
                </h3>

                <p className="mt-1.5 text-sm leading-snug text-theme-on-dark/80">
                  {shortSubtitle}
                </p>

                <span className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-champagne transition-colors duration-200 group-hover:text-theme-on-dark">
                  <span>View concept architecture</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

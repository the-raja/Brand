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
  // Sequential reading order: Row 1 (01, 02) / Row 2 (03, 04)
  if (index === 0) return "lg:col-span-7";
  if (index === 1) return "lg:col-span-5";
  if (index === 2) return "lg:col-span-5";
  if (index === 3) return "lg:col-span-7";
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
              className={`scroll-mt-28 group h-full flex flex-col rounded-[12px] bg-theme-dark text-theme-on-dark border border-theme-on-dark/12 p-5 sm:p-6 ${bentoClasses}`}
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
            className={`scroll-mt-28 group flex flex-col overflow-hidden rounded-[12px] cursor-pointer bg-theme-dark border border-theme-on-dark/12 transition-colors duration-200 hover:border-champagne/45 ${bentoClasses}`}
          >
            {/* Clean Unobstructed Visual Mockup Frame (zero scrim smear) */}
            <div className="relative h-[240px] sm:h-[268px] w-full overflow-hidden border-b border-white/10 bg-[#14161A] shrink-0">
              <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] [&>div]:!aspect-auto [&>div]:!h-full [&>div]:!w-full [&>div]:!rounded-none [&>div]:!border-0">
                <ConceptMockup project={project} />
              </div>
            </div>

            {/* Crisp Editorial Metadata Footer */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne tabular-nums">
                  {project.number} · {project.category}
                </span>

                <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-xl lg:text-[22px] font-semibold tracking-[-0.025em] leading-tight text-theme-on-dark">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-theme-on-dark/75 max-w-[480px]">
                  {shortSubtitle}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-champagne transition-colors duration-200 group-hover:text-theme-on-dark">
                <span>View concept architecture</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

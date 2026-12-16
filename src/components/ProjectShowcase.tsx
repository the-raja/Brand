import Link from "next/link";
import type { ConceptProject } from "@/data/work";
import { ConceptMockup } from "./ConceptMockup";

interface ProjectShowcaseProps {
  projects: ConceptProject[];
  showFullDetails?: boolean;
}

export function ProjectShowcase({
  projects,
  showFullDetails = false,
}: ProjectShowcaseProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-20">
      {projects.map((project) => (
        <article
          key={project.id}
          id={project.id}
          className="scroll-mt-28 group flex flex-col"
        >
          <div className="overflow-hidden transition-transform duration-300 group-hover:-translate-y-0.5">
            <ConceptMockup project={project} />
          </div>

          <div className="mt-6 pt-5 border-t border-theme-ink/15">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-theme-ink/55">
                {project.number} · {project.category}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-theme-ink/55 border border-theme-ink/20 px-2.5 py-0.5">
                Concept Project · Internal Demonstration
              </span>
            </div>

            <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-[24px] md:text-[30px] font-semibold tracking-[-0.025em] leading-[1.15] text-theme-ink">
              {project.title}
            </h3>

            <p className="mt-3 max-w-[540px] text-[14px] md:text-[15px] font-normal leading-[1.65] text-theme-ink/70">
              {project.summary}
            </p>

            {showFullDetails ? (
              <div className="mt-6 pt-5 border-t border-theme-ink/12 space-y-4">
                <p className="text-[14px] leading-[1.65] text-theme-ink/65">
                  {project.architectureNote}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.scope.map((item) => (
                    <span
                      key={item}
                      className="text-[12px] text-theme-ink/75 border border-theme-ink/18 px-3 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <Link
                  href={`/work#${project.id}`}
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-theme-ink underline underline-offset-4 decoration-theme-ink/30 hover:decoration-theme-ink transition-colors duration-200"
                >
                  View concept architecture →
                </Link>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

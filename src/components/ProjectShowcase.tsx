import Link from "next/link";
import type { ConceptProject } from "@/data/work";
import { ConceptMockup } from "./ConceptMockup";

interface ProjectShowcaseProps {
  projects: ConceptProject[];
  showFullDetails?: boolean;
}

// Checkerboard rhythm for 2-column grid:
// Row 1: Light | Dark
// Row 2: Dark  | Light
// Row 3: Light | Dark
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
        const subtitle = project.shortSubtitle || project.summary;

        const ctaGroup = (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-1 rounded-full px-4.5 py-[7px] text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                  dark
                    ? "bg-champagne text-theme-dark hover:bg-champagne-soft"
                    : "bg-theme-dark text-theme-on-dark hover:bg-theme-dark-accent"
                }`}
              >
                <span>{project.liveLabel ?? "Visit live"}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link
                href={showFullDetails ? "/contact" : `/work#${project.id}`}
                className={`inline-flex items-center justify-center rounded-full px-4.5 py-[7px] text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                  dark
                    ? "bg-champagne text-theme-dark hover:bg-champagne-soft"
                    : "bg-theme-dark text-theme-on-dark hover:bg-theme-dark-accent"
                }`}
              >
                {showFullDetails ? "Build similar" : "View project"}
              </Link>
            )}

            {showFullDetails && project.extraLinks ? (
              project.extraLinks.slice(1, 3).map((extra) => (
                <a
                  key={extra.href}
                  href={extra.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-1 rounded-full border px-4 py-[7px] text-[12px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                    dark
                      ? "border-champagne/60 text-champagne hover:bg-champagne hover:text-theme-dark"
                      : "border-theme-ink/35 text-theme-ink hover:bg-theme-dark hover:text-theme-on-dark hover:border-theme-dark"
                  }`}
                >
                  <span>{extra.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))
            ) : !showFullDetails || project.liveUrl ? (
              <Link
                href={showFullDetails ? "/contact" : `/work#${project.id}`}
                className={`inline-flex items-center justify-center rounded-full border px-4.5 py-[7px] text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                  dark
                    ? "border-champagne/60 text-champagne hover:bg-champagne hover:text-theme-dark"
                    : "border-theme-ink/35 text-theme-ink hover:bg-theme-dark hover:text-theme-on-dark hover:border-theme-dark"
                }`}
              >
                {showFullDetails ? "Build similar" : "Details"}
              </Link>
            ) : null}
          </div>
        );

        if (dark) {
          return (
            <article
              key={project.id}
              id={project.id}
              className="scroll-mt-28 group relative flex flex-col items-center justify-between overflow-hidden rounded-none bg-[#0A0C0E] text-theme-on-dark h-[400px] md:h-[520px] px-5 sm:px-10 pt-7 sm:pt-10 pb-6 sm:pb-9"
            >
              <div className="relative z-10 text-center">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-champagne/85 mb-1.5">
                  {project.category}
                </p>
                <h3
                  id={`work-title-${project.id}`}
                  className="font-[family-name:var(--font-manrope)] text-[26px] sm:text-[32px] lg:text-[34px] font-bold tracking-[-0.025em] leading-[1.08] text-white text-balance"
                >
                  {project.title}
                </h3>
              </div>

              <Link
                href={`/work#${project.id}`}
                aria-label={`View ${project.title}`}
                className="relative z-10 my-auto w-[86%] sm:w-[76%] max-w-[400px] block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              >
                <div className="rounded-[10px] overflow-hidden border border-white/12 shadow-[0_18px_48px_-14px_rgba(0,0,0,0.8)] [&>div]:!rounded-none [&>div]:!border-0">
                  <ConceptMockup project={project} />
                </div>
              </Link>

              <div className="relative z-10 flex flex-col items-center text-center">
                <p className="max-w-[380px] text-[15px] sm:text-[16px] font-normal leading-[1.38] text-white/82 text-balance">
                  {subtitle}
                </p>
                {ctaGroup}
              </div>
            </article>
          );
        }

        return (
          <article
            key={project.id}
            id={project.id}
            className="scroll-mt-28 group relative flex flex-col items-center justify-between overflow-hidden rounded-none bg-[#F6F4ED] text-theme-ink h-[400px] md:h-[520px] px-5 sm:px-10 pt-7 sm:pt-11 pb-4 sm:pb-6"
          >
            <div className="relative z-10 flex flex-col items-center text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze mb-1.5">
                {project.category}
              </p>
              <h3
                id={`work-title-${project.id}`}
                className="font-[family-name:var(--font-manrope)] text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.03em] leading-[1.06] text-theme-ink text-balance"
              >
                {project.title}
              </h3>

              <p className="mt-2 max-w-[380px] text-[15px] sm:text-[17px] font-normal leading-[1.35] text-theme-ink/78 text-balance">
                {subtitle}
              </p>

              {ctaGroup}
            </div>

            <Link
              href={`/work#${project.id}`}
              aria-label={`View ${project.title}`}
              className="relative z-10 mt-auto w-[86%] sm:w-[76%] max-w-[400px] block pt-3 sm:pt-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.02]"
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

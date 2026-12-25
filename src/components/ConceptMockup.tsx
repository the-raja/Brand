import Image from "next/image";
import type { ConceptProject } from "@/data/work";

interface ConceptMockupProps {
  project: ConceptProject;
}

export function ConceptMockup({ project }: ConceptMockupProps) {
  const { mockupVariant: variant, imageSrc, secondaryImageSrc, imageAlt } = project;

  if (variant === "dual-screenshot" && secondaryImageSrc) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-theme-ink/15 bg-theme-dark p-2.5 sm:p-3">
        <div className="grid grid-cols-12 gap-2 h-full">
          <div className="col-span-7 relative h-full overflow-hidden rounded-[6px] border border-white/10 bg-theme-light">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 55vw, 28vw"
              className="object-cover object-top"
            />
          </div>
          <div className="col-span-5 relative h-full overflow-hidden rounded-[6px] border border-white/10 bg-theme-light">
            <Image
              src={secondaryImageSrc}
              alt="Employee live status and timer dashboard"
              fill
              sizes="(max-width: 1024px) 38vw, 20vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "book-covers") {
    const singleTitle =
      project.id === "tear-her-pages"
        ? "Tear Her Pages"
        : project.id === "the-hollow-queen"
          ? "The Hollow Queen"
          : null;

    if (singleTitle) {
      const isCrimson = project.id === "tear-her-pages";
      return (
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/12 p-6 sm:p-8 flex flex-col justify-between ${
            isCrimson
              ? "bg-[linear-gradient(155deg,#25282A_0%,#15171A_60%,#2E1C1A_100%)]"
              : "bg-[linear-gradient(155deg,#1E2226_0%,#111316_60%,#2A241B_100%)]"
          }`}
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-champagne">
            {project.label}
          </span>
          <div>
            <div className="h-[1px] w-10 bg-champagne/65 mb-3" />
            <p className="font-[family-name:var(--font-manrope)] text-[24px] sm:text-[28px] font-bold uppercase tracking-[0.03em] leading-[1.08] text-white">
              {singleTitle}
            </p>
          </div>
          <span className="text-[11px] text-white/55">
            Published Print &amp; Kindle Cover
          </span>
        </div>
      );
    }

    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/12 bg-[linear-gradient(145deg,#1A1D20_0%,#111316_100%)] p-4 sm:p-5 flex items-center justify-center">
        <div className="grid grid-cols-2 gap-4 sm:gap-5 h-full w-full max-w-[340px] items-center">
          {/* Book 1: Tear Her Pages */}
          <div className="relative h-full rounded-[4px] border border-champagne/35 bg-[linear-gradient(165deg,#25282A_0%,#131417_65%,#2B1D1B_100%)] p-3.5 flex flex-col justify-between shadow-[0_18px_35px_-12px_rgba(0,0,0,0.85)]">
            <span className="text-[7px] uppercase tracking-[0.18em] text-champagne/75">
              AMAZON GLOBAL
            </span>
            <div>
              <div className="h-[1px] w-7 bg-champagne/60 mb-2" />
              <p className="font-[family-name:var(--font-manrope)] text-[13px] sm:text-[15px] font-bold uppercase tracking-[0.04em] leading-[1.08] text-white">
                Tear Her Pages
              </p>
            </div>
            <span className="text-[7px] uppercase tracking-[0.14em] text-white/50">
              Cover Edition 01
            </span>
          </div>

          {/* Book 2: The Hollow Queen */}
          <div className="relative h-full rounded-[4px] border border-champagne/35 bg-[linear-gradient(165deg,#1C2024_0%,#101215_65%,#2D261C_100%)] p-3.5 flex flex-col justify-between shadow-[0_18px_35px_-12px_rgba(0,0,0,0.85)]">
            <span className="text-[7px] uppercase tracking-[0.18em] text-champagne/75">
              AMAZON GLOBAL
            </span>
            <div>
              <div className="h-[1px] w-7 bg-champagne/60 mb-2" />
              <p className="font-[family-name:var(--font-manrope)] text-[13px] sm:text-[15px] font-bold uppercase tracking-[0.04em] leading-[1.08] text-champagne-soft">
                The Hollow Queen
              </p>
            </div>
            <span className="text-[7px] uppercase tracking-[0.14em] text-white/50">
              Cover Edition 02
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-theme-ink/15 bg-theme-dark">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 1024px) 90vw, 42vw"
        className="object-cover object-top"
      />
    </div>
  );
}

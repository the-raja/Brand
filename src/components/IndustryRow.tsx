import Image from "next/image";
import Link from "next/link";
import type { SolutionItem } from "@/data/solutions";

interface IndustryRowProps {
  solution: SolutionItem;
  index?: number;
  theme?: "navy" | "white";
}

function getCardSpanClasses(index: number): string {
  if (index === 0) {
    return "md:col-span-1 lg:col-span-3 h-[300px] sm:h-[340px] md:h-[360px] lg:h-[420px]";
  }
  if (index === 1) {
    return "md:col-span-1 lg:col-span-3 h-[280px] sm:h-[320px] md:h-[360px] lg:h-[420px]";
  }
  if (index >= 2 && index <= 3) {
    return "md:col-span-1 lg:col-span-2 h-[280px] sm:h-[310px] md:h-[300px] lg:h-[340px]";
  }
  if (index === 4) {
    return "md:col-span-2 lg:col-span-2 h-[280px] sm:h-[310px] md:h-[300px] lg:h-[340px]";
  }
  return "md:col-span-1 lg:col-span-2 h-[260px] sm:h-[290px] md:h-[280px] lg:h-[310px]";
}

export function IndustryRow({
  solution,
  index = 0,
}: IndustryRowProps) {
  const isFeatured = index === 0;
  const spanClasses = getCardSpanClasses(index);

  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-[10px] bg-theme-dark-deep ${spanClasses}`}
    >
      <Image
        src={solution.imageSrc}
        alt={solution.imageAlt}
        fill
        sizes={
          index <= 1
            ? "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 50vw"
            : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
        }
        className="object-cover object-center saturate-[0.7] contrast-[1.05] brightness-[0.88] transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:saturate-[0.85]"
      />

      {/* Stronger bottom dark gradient overlay for crisp legibility on bright photos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,18,21,0.12) 0%, rgba(16,18,21,0.38) 42%, rgba(16,18,21,0.82) 68%, rgba(16,18,21,0.96) 100%)",
        }}
      />

      <div className="relative z-10 p-6 md:p-7 flex flex-col justify-start min-h-[156px]">
        <span className="block text-[11px] font-semibold tracking-[0.14em] text-champagne tabular-nums">
          {solution.number}
        </span>

        <h3
          className={`mt-2 font-[family-name:var(--font-manrope)] font-semibold tracking-[-0.025em] leading-[1.14] text-theme-on-dark ${
            isFeatured
              ? "text-[24px] sm:text-[26px] lg:text-[30px]"
              : "text-[21px] md:text-[23px]"
          }`}
        >
          {solution.title}
        </h3>

        <p className="mt-1.5 max-w-[420px] text-[14px] font-normal leading-[1.52] text-theme-on-dark/82 line-clamp-2">
          {solution.shortDescription}
        </p>

        <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-champagne transition-colors duration-200 group-hover:text-theme-on-dark">
          <span>Explore</span>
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
}

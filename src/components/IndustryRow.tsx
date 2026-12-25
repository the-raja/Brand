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
      className={`group relative flex flex-col justify-end overflow-hidden rounded-[6px] bg-theme-dark-card border border-theme-on-dark/12 ${spanClasses}`}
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
        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />

      {/* Bottom dark gradient overlay for legible white typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 20%, color-mix(in srgb, var(--color-theme-dark) 50%, transparent) 58%, color-mix(in srgb, var(--color-theme-dark) 92%, transparent) 100%)",
        }}
      />

      <div className="relative z-10 p-6 md:p-7">
        <span className="block text-[11px] font-medium tracking-[0.14em] text-champagne">
          {solution.number}
        </span>

        <h3
          id={`industry-${solution.slug}`}
          className={`mt-2 font-[family-name:var(--font-manrope)] font-semibold tracking-[-0.025em] leading-[1.14] text-theme-on-dark ${isFeatured
            ? "text-[24px] sm:text-[26px] lg:text-[30px]"
            : "text-[21px] md:text-[23px]"
            }`}
        >
          {solution.title}
        </h3>

        <p className="mt-1.5 max-w-[420px] text-[14px] font-normal leading-[1.55] text-theme-on-dark/80">
          {solution.shortDescription}
        </p>

        <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-champagne transition-colors duration-200 group-hover:text-theme-on-dark">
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

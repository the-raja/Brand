"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicePreview } from "@/components/ServicePreview";

export interface CapabilityCardItem {
  number: string;
  category?: string;
  title: string;
  description: string;
  deliverables: readonly string[];
  href: string;
  previewSlug: string;
  imageSrc?: string;
  imageAlt?: string;
}

interface CapabilitiesShowcaseProps {
  services: readonly CapabilityCardItem[];
}

export function CapabilitiesShowcase({ services }: CapabilitiesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = services.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const totalLabel = String(total).padStart(2, "0");

  return (
    <section
      id="capabilities"
      data-theme="stone"
      className="relative bg-theme-stone text-theme-ink border-t border-theme-ink/12 py-[72px] md:py-[96px] lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-10 xl:px-12">
        {/* Centered Header */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
            OUR CAPABILITIES
          </p>
          <h2 className="mt-3 mx-auto max-w-[820px] font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] md:text-[46px] lg:text-[clamp(2.4rem,3.4vw,3.5rem)] font-bold tracking-[-0.035em] leading-[1.06] text-theme-ink">
            Everything you need to grow, from one team
          </h2>
        </div>

        {/* Interactive Horizontal Accordion Dock (Desktop lg+) */}
        <div
          role="region"
          aria-label="Our capabilities showcase"
          onKeyDown={handleKeyDown}
          className="hidden lg:flex items-stretch gap-2.5 xl:gap-3 h-[450px] xl:h-[550px] w-full rounded-[26px] xl:rounded-[30px] bg-theme-dark p-2.5 xl:p-3 border border-theme-on-dark/10 shadow-[0_36px_90px_-32px_rgba(12,14,18,0.45)]"
        >
          {services.map((service, index) => {
            const isActive = index === activeIndex;
            const categoryLabel = service.category ?? "Capability";

            return (
              <article
                key={service.number}
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className={`group relative overflow-hidden rounded-[18px] xl:rounded-[20px] border transition-[flex-grow,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                  isActive
                    ? "flex-[4.8] xl:flex-[5.2] bg-theme-dark-card border-theme-on-dark/15 cursor-default"
                    : "flex-[1] bg-theme-dark border-theme-on-dark/10 hover:border-champagne/40 cursor-pointer"
                }`}
              >
                {/* Collapsed Background Layer (Full-bleed dimmed image + scrim + top number + bottom title) */}
                <div
                  aria-hidden={isActive}
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isActive
                      ? "opacity-0 pointer-events-none delay-0"
                      : "opacity-100 delay-100"
                  }`}
                >
                  {service.imageSrc ? (
                    <Image
                      src={service.imageSrc}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 18vw, 100vw"
                      className="object-cover object-center brightness-[0.68] saturate-[0.75] transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-[0.82] group-hover:saturate-100"
                    />
                  ) : (
                    <div className="h-full w-full opacity-50">
                      <ServicePreview slug={service.previewSlug} size="featured" />
                    </div>
                  )}

                  {/* Rich dark gradient scrim for crisp legibility on bright and dark images */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/95 via-[#0B0D10]/45 to-[#0B0D10]/80" />

                  {/* Collapsed Content */}
                  <div className="relative z-10 flex h-full flex-col justify-between p-3 xl:p-4">
                    <div className="space-y-1">
                      <span className="block font-[family-name:var(--font-manrope)] text-[12px] font-semibold tracking-[0.06em] text-white/95 tabular-nums">
                        {service.number}
                      </span>
                      <span className="block text-[10px] font-medium uppercase tracking-[0.1em] text-white/55 truncate">
                        {categoryLabel.split(" ")[0]}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-manrope)] text-[11.5px] xl:text-[13.5px] font-semibold tracking-[-0.02em] leading-[1.18] text-white/95">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Expanded Active Card Layer */}
                <div
                  aria-hidden={!isActive}
                  className={`relative z-10 flex h-full w-full flex-col justify-between p-4 xl:p-5 transition-opacity ${
                    isActive
                      ? "opacity-100 duration-300 delay-150"
                      : "opacity-0 duration-150 pointer-events-none"
                  }`}
                >
                  <div className="flex h-full min-w-[360px] xl:min-w-[490px] flex-col gap-3.5 xl:gap-4">
                    {/* Top Meta + Header Row */}
                    <div className="shrink-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-4 text-[11px] xl:text-[12px] tracking-[0.02em]">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-semibold text-champagne tabular-nums">
                            {service.number}
                          </span>
                          <span className="text-white/30" aria-hidden="true">
                            •
                          </span>
                          <span className="text-white/60 truncate">
                            {categoryLabel}
                          </span>
                        </div>
                        <span className="text-white/45 tabular-nums shrink-0">
                          {service.number} / {totalLabel}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-[family-name:var(--font-manrope)] text-[22px] xl:text-[26px] font-semibold tracking-[-0.03em] leading-[1.12] text-white truncate">
                          {service.title}
                        </h3>

                        <Link
                          href={service.href}
                          tabIndex={isActive ? 0 : -1}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!isActive) e.preventDefault();
                          }}
                          className="group/cta inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white bg-white/[0.06] border border-white/12 hover:bg-champagne hover:text-[#111316] hover:border-champagne transition-colors duration-200 whitespace-nowrap"
                        >
                          <span>Explore service</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>

                    {/* Dominant Rounded Media Frame */}
                    <div className="relative flex-1 min-h-0 w-full overflow-hidden rounded-[14px] border border-white/10 bg-[#0D0F12]">
                      {service.imageSrc ? (
                        <Image
                          src={service.imageSrc}
                          alt={service.imageAlt ?? service.title}
                          fill
                          sizes="(min-width: 1280px) 660px, (min-width: 1024px) 520px, 100vw"
                          priority={index === 0}
                          className="object-cover object-center"
                        />
                      ) : (
                        <div className="h-full w-full [&>div]:!aspect-auto [&>div]:h-full [&>div]:p-4">
                          <ServicePreview slug={service.previewSlug} size="featured" />
                        </div>
                      )}
                    </div>

                    {/* Compact Bottom Description */}
                    <div className="shrink-0 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-3">
                      <p className="text-[13px] xl:text-[13.5px] leading-[1.45] text-white/72 line-clamp-2">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Responsive Vertical Accordion Dock (Mobile & Tablet < lg) */}
        <div
          role="region"
          aria-label="Our capabilities showcase"
          onKeyDown={handleKeyDown}
          className="flex lg:hidden flex-col gap-2.5 w-full rounded-[22px] sm:rounded-[26px] bg-[#111316] p-2.5 sm:p-3 border border-white/10 shadow-[0_28px_70px_-28px_rgba(12,14,18,0.5)]"
        >
          {services.map((service, index) => {
            const isActive = index === activeIndex;
            const categoryLabel = service.category ?? "Capability";

            return (
              <article
                key={service.number}
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className={`relative overflow-hidden rounded-[16px] sm:rounded-[18px] border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                  isActive
                    ? "bg-theme-dark-card border-theme-on-dark/15"
                    : "bg-theme-dark border-theme-on-dark/10 cursor-pointer"
                }`}
              >
                {isActive ? (
                  <div className="flex flex-col gap-3.5 p-4 sm:p-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-3 text-[11px]">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-semibold text-champagne tabular-nums">
                            {service.number}
                          </span>
                          <span className="text-white/30" aria-hidden="true">
                            •
                          </span>
                          <span className="text-white/60 truncate">
                            {categoryLabel}
                          </span>
                        </div>
                        <span className="text-white/45 tabular-nums shrink-0">
                          {service.number} / {totalLabel}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <h3 className="font-[family-name:var(--font-manrope)] text-[20px] sm:text-[23px] font-semibold tracking-[-0.025em] leading-[1.14] text-white">
                          {service.title}
                        </h3>
                        <Link
                          href={service.href}
                          onClick={(e) => e.stopPropagation()}
                          className="group/cta inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium text-white bg-white/[0.06] border border-white/12 hover:bg-champagne hover:text-[#111316] hover:border-champagne transition-colors duration-200"
                        >
                          <span>Explore</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="relative w-full aspect-[16/9] overflow-hidden rounded-[12px] border border-white/10 bg-[#0D0F12]">
                      {service.imageSrc ? (
                        <Image
                          src={service.imageSrc}
                          alt={service.imageAlt ?? service.title}
                          fill
                          sizes="(max-width: 1024px) 92vw, 660px"
                          className="object-cover object-center"
                        />
                      ) : (
                        <div className="h-full w-full [&>div]:!aspect-auto [&>div]:h-full [&>div]:p-4">
                          <ServicePreview slug={service.previewSlug} size="featured" />
                        </div>
                      )}
                    </div>

                    <div className="border-t border-white/[0.08] pt-3 space-y-2.5">
                      <p className="text-[13px] leading-[1.5] text-white/74">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex items-center justify-between gap-4 px-4 py-4 sm:px-5 sm:py-4.5 min-h-[68px]">
                    {service.imageSrc && (
                      <Image
                        src={service.imageSrc}
                        alt=""
                        fill
                        sizes="95vw"
                        className="object-cover object-center brightness-[0.5] saturate-[0.7]"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/95 via-[#0B0D10]/78 to-[#0B0D10]/55" />

                    <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                      <span className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold tracking-[0.06em] text-champagne tabular-nums shrink-0">
                        {service.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-[family-name:var(--font-manrope)] text-[16px] sm:text-[17px] font-semibold tracking-[-0.02em] leading-[1.2] text-white truncate">
                          {service.title}
                        </h3>
                        <span className="block text-[11px] text-white/55 truncate">
                          {categoryLabel}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="relative z-10 text-white/55 text-[18px] leading-none shrink-0"
                    >
                      +
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

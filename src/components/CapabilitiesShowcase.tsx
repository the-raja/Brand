"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicePreview } from "@/components/ServicePreview";

export interface CapabilityCardItem {
  number: string;
  category?: string;
  shortTag?: string;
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
      data-theme="white"
      className="relative bg-theme-light text-theme-ink border-t border-theme-ink/12 py-[72px] md:py-[96px] lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-10 xl:px-12">
        {/* Centered Header */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
            OUR CAPABILITIES
          </p>
          <h2 className="mt-3 mx-auto max-w-[780px] font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] md:text-[46px] lg:text-[clamp(2.4rem,3.4vw,3.45rem)] font-bold tracking-[-0.035em] leading-[1.06] text-theme-ink text-balance">
            Everything you need to grow, from one team
          </h2>
        </div>

        {/* Single-DOM Responsive Accordion Dock:
            Vertical stack on < lg, Horizontal accordion dock on lg+ (1 <Image> per card = 6 total) */}
        <div
          role="region"
          aria-label="Our capabilities showcase"
          onKeyDown={handleKeyDown}
          className="flex flex-col lg:flex-row items-stretch gap-2.5 xl:gap-3 lg:h-[440px] xl:h-[496px] w-full rounded-[18px] sm:rounded-[20px] bg-[#111316] p-2.5 xl:p-3 border border-white/10 shadow-[0_32px_80px_-32px_rgba(12,14,18,0.48)]"
        >
          {services.map((service, index) => {
            const isActive = index === activeIndex;
            const categoryLabel = service.category ?? "Capability";
            const compactTag =
              service.shortTag ?? categoryLabel.split(" ")[0] ?? service.number;

            return (
              <article
                key={service.number}
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => {
                  if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                    setActiveIndex(index);
                  }
                }}
                onClick={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className={`group relative overflow-hidden rounded-[12px] border transition-[flex-grow,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-1 focus-visible:ring-champagne ${
                  isActive
                    ? "lg:flex-[4.8] xl:flex-[5.2] bg-[#1A1D21] border-white/15 cursor-default"
                    : "lg:flex-[1] bg-[#15181C] border-white/10 hover:border-champagne/40 cursor-pointer"
                }`}
              >
                {/* Collapsed Background Overlay — single Image stays mounted for smooth continuity */}
                <div
                  className={
                    isActive
                      ? "hidden"
                      : "relative flex items-center justify-between gap-4 px-4 py-4 min-h-[72px] lg:block lg:p-0 lg:min-h-0 lg:h-full lg:w-full"
                  }
                >
                  {service.imageSrc && (
                    <Image
                      src={service.imageSrc}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 16vw, 95vw"
                      className="object-cover object-center brightness-[0.65] saturate-[0.9] transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-[0.82]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/92 via-[#0B0D10]/70 to-[#0B0D10]/45 lg:bg-gradient-to-t lg:from-[#0B0D10]/92 lg:via-[#0B0D10]/38 lg:to-[#0B0D10]/78" />

                  {/* Mobile / Tablet collapsed strip content */}
                  <div className="relative z-10 flex items-center justify-between w-full lg:hidden">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold tracking-[0.06em] text-champagne tabular-nums shrink-0">
                        {service.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-[family-name:var(--font-manrope)] text-[16px] sm:text-[17px] font-semibold tracking-[-0.02em] leading-[1.2] text-white truncate">
                          {service.title}
                        </h3>
                        <span className="block text-[11px] text-white/60 truncate">
                          {categoryLabel}
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-white/60 text-[18px] leading-none shrink-0 pl-2"
                    >
                      +
                    </span>
                  </div>

                  {/* Desktop collapsed vertical strip content */}
                  <div className="relative z-10 hidden lg:flex h-full flex-col justify-between p-3 xl:p-4">
                    <div className="space-y-1">
                      <span className="block font-[family-name:var(--font-manrope)] text-[12px] font-semibold tracking-[0.06em] text-champagne tabular-nums">
                        {service.number}
                      </span>
                      <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-white/60">
                        {compactTag}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-manrope)] text-[11.5px] xl:text-[13px] font-semibold tracking-[-0.015em] leading-[1.22] text-white/95">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Expanded Active Card Layout — instant unmount/mount on collapse prevents text ghosting */}
                {isActive && (
                  <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-5 gap-3.5 xl:gap-4">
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
                          <span className="text-white/65 truncate">
                            {categoryLabel}
                          </span>
                        </div>
                        <span className="text-white/45 tabular-nums shrink-0">
                          {service.number} / {totalLabel}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
                        <h3 className="font-[family-name:var(--font-manrope)] text-[20px] sm:text-[22px] xl:text-[26px] font-semibold tracking-[-0.03em] leading-[1.12] text-white truncate">
                          {service.title}
                        </h3>

                        <Link
                          href={service.href}
                          onClick={(e) => e.stopPropagation()}
                          className="group/cta inline-flex shrink-0 items-center gap-1.5 rounded-[4px] px-3.5 py-1.5 text-[12.5px] xl:text-[13px] font-medium text-white bg-white/[0.08] border border-white/15 hover:bg-champagne hover:text-[#111316] hover:border-champagne transition-colors duration-200 whitespace-nowrap"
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
                    <div className="relative aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-0 w-full overflow-hidden rounded-[8px] border border-white/10 bg-[#0D0F12]">
                      {service.imageSrc ? (
                        <Image
                          src={service.imageSrc}
                          alt={service.imageAlt ?? service.title}
                          fill
                          sizes="(min-width: 1280px) 680px, (min-width: 1024px) 520px, 94vw"
                          priority={index === 0}
                          className="object-cover object-center contrast-[1.04] saturate-[0.82] brightness-[0.94]"
                        />
                      ) : (
                        <div className="h-full w-full [&>div]:!aspect-auto [&>div]:h-full [&>div]:p-4">
                          <ServicePreview slug={service.previewSlug} size="featured" />
                        </div>
                      )}
                    </div>

                    {/* Compact Bottom Description */}
                    <div className="shrink-0 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-3">
                      <p className="text-[13px] xl:text-[13.5px] leading-[1.48] text-white/75 text-balance">
                        {service.description}
                      </p>
                    </div>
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

"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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
  const touchStartX = useRef<number | null>(null);
  const total = services.length;
  const isAtStart = activeIndex === 0;
  const isAtEnd = activeIndex === total - 1;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => Math.min(total - 1, prev + 1));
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

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  return (
    <section
      id="capabilities"
      data-theme="stone"
      className="relative bg-theme-stone text-theme-ink border-t border-theme-ink/12 py-[72px] md:py-[96px] lg:py-[112px] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
            OUR CAPABILITIES
          </p>
          <h2 id="capabilities-heading" className="mt-3 mx-auto max-w-[820px] font-[family-name:var(--font-manrope)] text-[32px] sm:text-[40px] md:text-[46px] lg:text-[clamp(2.4rem,3.4vw,3.5rem)] font-bold tracking-[-0.035em] leading-[1.06] text-theme-ink">
            Everything you need to grow, from one team
          </h2>
        </div>

        {/* Interactive Depth Carousel Stage */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Our capabilities"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex items-center justify-center min-h-[430px] sm:min-h-[460px] lg:min-h-[470px] focus:outline-none"
        >
          {/* Left Arrow Control */}
          <button
            type="button"
            onClick={goPrev}
            disabled={isAtStart}
            aria-label="Previous capability"
            className={`hidden sm:inline-flex items-center justify-center absolute left-0 lg:left-2 z-30 h-11 w-11 rounded-full border border-theme-ink/20 bg-theme-light-card/90 text-theme-ink transition-colors duration-200 ${
              isAtStart
                ? "opacity-30 cursor-not-allowed pointer-events-none"
                : "hover:bg-theme-dark hover:text-theme-on-dark hover:border-theme-dark cursor-pointer"
            }`}
          >
            <span aria-hidden="true" className="text-lg leading-none">
              ←
            </span>
          </button>

          {/* Cards Track */}
          <div className="relative w-full flex items-center justify-center min-h-[430px] sm:min-h-[460px] lg:min-h-[470px]">
            {services.map((service, index) => {
              let offset = (index - activeIndex + total) % total;
              if (offset > total / 2) offset -= total;

              const isActive = offset === 0;
              const isPrev = offset === -1;
              const isNext = offset === 1;
              const isVisible = isActive || isPrev || isNext;
              const isSideInteractive =
                (isPrev && !isAtStart) || (isNext && !isAtEnd);

              const xValue =
                offset === 0
                  ? "0%"
                  : offset < 0
                    ? offset === -1
                      ? "-74%"
                      : "-110%"
                    : offset === 1
                      ? "74%"
                      : "110%";

              return (
                <motion.article
                  key={service.number}
                  initial={false}
                  animate={{
                    x: xValue,
                    scale: isActive ? 1 : isVisible ? 0.88 : 0.75,
                    opacity: isActive ? 1 : isVisible ? 0.6 : 0,
                    filter: isActive ? "blur(0px)" : isVisible ? "blur(2px)" : "blur(6px)",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 28,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex: isActive ? 20 : isVisible ? 10 : 0,
                  }}
                  onClick={() => {
                    if (isSideInteractive) {
                      setActiveIndex(index);
                    }
                  }}
                  aria-hidden={!isActive}
                  className={`absolute overflow-hidden w-[min(288px,calc(100vw-48px))] h-[412px] sm:w-[440px] sm:h-auto lg:w-[500px] rounded-2xl bg-theme-dark text-theme-on-dark border border-theme-on-dark/12 p-2 sm:p-2.5 flex flex-col justify-between gap-2.5 sm:gap-3.5 ${
                    isActive
                      ? "shadow-2xl"
                      : isSideInteractive
                        ? "cursor-pointer shadow-lg"
                        : "pointer-events-none cursor-default shadow-lg"
                  }`}
                >
                  {/* YouTube-style Ambient Mode glow sampled from the card's image */}
                  {service.imageSrc && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-45"
                      }`}
                    >
                      <Image
                        src={service.imageSrc}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 340px, 500px"
                        className="object-cover object-center scale-135 blur-[40px] saturate-[1.6] opacity-60"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-theme-dark/25 via-theme-dark/55 to-theme-dark/86" />
                    </div>
                  )}

                  {/* Top Half: Full-Width Visual */}
                  <div className="relative z-10 w-full h-[148px] sm:h-[225px] lg:h-[250px] rounded-[12px] overflow-hidden border border-theme-on-dark/12 bg-theme-dark-deep/50 shrink-0">
                    {service.imageSrc ? (
                      <Image
                        src={service.imageSrc}
                        alt={service.imageAlt ?? service.title}
                        fill
                        sizes="(max-width: 640px) 300px, 440px"
                        className="object-cover object-center"
                      />
                    ) : (
                      <div className="h-full w-full [&>div]:!aspect-auto [&>div]:h-full [&>div]:p-4">
                        <ServicePreview slug={service.previewSlug} size="featured" />
                      </div>
                    )}
                  </div>

                  {/* Divider + Bottom Half: 2-Column Text Grid */}
                  <div className="relative z-10 flex-1 min-h-0 flex flex-col border-t border-theme-on-dark/12 pt-2.5 sm:pt-3.5 px-2 sm:px-2.5 pb-1.5 sm:pb-2">
                    <div className="flex-1 flex flex-col sm:grid sm:grid-cols-2 gap-2.5 sm:gap-6 items-stretch sm:items-start">
                      {/* Left Column: Warm-Gold Number, Title, Description */}
                      <div>
                        <span className="inline-block text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-champagne">
                          {service.number}
                        </span>
                        <h3 id={`capability-${service.number}`} className="mt-1 sm:mt-1.5 font-[family-name:var(--font-manrope)] text-[17.5px] sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.15] text-theme-on-dark">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 sm:mt-2 text-[12px] sm:text-[13px] font-normal leading-[1.45] sm:leading-[1.52] text-theme-on-dark/74">
                          {service.description}
                        </p>
                      </div>

                      {/* Right Column: 3 Bullet Deliverables + Explore Link */}
                      <div className="flex-1 flex flex-col">
                        <ul className="space-y-1 sm:space-y-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-[11.5px] sm:text-[12.5px] leading-[1.35] sm:leading-[1.42] text-theme-on-dark/72"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[5px] sm:mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto pt-2.5 sm:mt-4 sm:pt-0">
                          <Link
                            href={service.href}
                            onClick={(e) => {
                              if (!isActive) {
                                e.preventDefault();
                              }
                            }}
                            className="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-champagne hover:text-theme-on-dark transition-colors duration-200"
                          >
                            <span>Explore {service.title}</span>
                            <span
                              aria-hidden="true"
                              className="inline-block transition-transform duration-200 group-hover/link:translate-x-1"
                            >
                              →
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Right Arrow Control */}
          <button
            type="button"
            onClick={goNext}
            disabled={isAtEnd}
            aria-label="Next capability"
            className={`hidden sm:inline-flex items-center justify-center absolute right-0 lg:right-2 z-30 h-11 w-11 rounded-full border border-theme-ink/20 bg-theme-light-card/90 text-theme-ink transition-colors duration-200 ${
              isAtEnd
                ? "opacity-30 cursor-not-allowed pointer-events-none"
                : "hover:bg-theme-dark hover:text-theme-on-dark hover:border-theme-dark cursor-pointer"
            }`}
          >
            <span aria-hidden="true" className="text-lg leading-none">
              →
            </span>
          </button>
        </div>

        {/* Pagination Dots + Mobile Arrows */}
        <div className="mt-4 sm:mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            disabled={isAtStart}
            aria-label="Previous capability"
            className={`sm:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border border-theme-ink/20 bg-theme-light-card text-theme-ink transition-colors ${
              isAtStart
                ? "opacity-30 cursor-not-allowed pointer-events-none"
                : "hover:bg-theme-dark hover:text-theme-on-dark cursor-pointer"
            }`}
          >
            <span aria-hidden="true" className="text-base leading-none">
              ←
            </span>
          </button>

          <div
            className="flex items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Select capability"
          >
            {services.map((service, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={service.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${service.number} — ${service.title}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? "w-6 bg-theme-ink"
                      : "w-2 bg-theme-ink/25 hover:bg-theme-ink/50"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={isAtEnd}
            aria-label="Next capability"
            className={`sm:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border border-theme-ink/20 bg-theme-light-card text-theme-ink transition-colors ${
              isAtEnd
                ? "opacity-30 cursor-not-allowed pointer-events-none"
                : "hover:bg-theme-dark hover:text-theme-on-dark cursor-pointer"
            }`}
          >
            <span aria-hidden="true" className="text-base leading-none">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

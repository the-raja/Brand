"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ServicePreview } from "@/components/ServicePreview";

export interface CapabilityCardItem {
  number: string;
  title: string;
  description: string;
  deliverables: readonly string[];
  href: string;
  previewSlug: string;
}

interface CapabilitiesShowcaseProps {
  services: readonly CapabilityCardItem[];
}

export function CapabilitiesShowcase({ services }: CapabilitiesShowcaseProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateScrollState = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const current = scroller.scrollLeft;

    if (maxScroll <= 1) {
      setProgress(1);
      setAtStart(true);
      setAtEnd(true);
      return;
    }

    setProgress(Math.min(1, Math.max(0, current / maxScroll)));
    setAtStart(current <= 2);
    setAtEnd(current >= maxScroll - 2);
  }, []);

  useEffect(() => {
    updateScrollState();

    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller) return;

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(scroller);
    if (track) resizeObserver.observe(track);

    scroller.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      resizeObserver.disconnect();
      scroller.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const step = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    const cards = track.children;
    let stride = 484;
    if (cards.length >= 2) {
      stride =
        (cards[1] as HTMLElement).offsetLeft -
        (cards[0] as HTMLElement).offsetLeft;
    } else if (cards.length === 1) {
      stride = (cards[0] as HTMLElement).offsetWidth;
    }

    scroller.scrollBy({
      left: direction * stride,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="capabilities"
      data-theme="white"
      className="relative bg-theme-light text-theme-ink border-t border-theme-ink/12 py-[72px] md:py-[96px] lg:py-[112px]"
    >
      {/* Centered Header */}
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-8 lg:px-12 text-center mb-8 lg:mb-10">
        <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
          OUR CAPABILITIES
        </p>
        <h2 className="mt-2 mx-auto max-w-[820px] font-[family-name:var(--font-manrope)] text-[30px] sm:text-[38px] md:text-[44px] lg:text-[clamp(2.2rem,3.1vw,3.15rem)] font-bold tracking-[-0.035em] leading-[1.06] text-theme-ink">
          Everything you need to grow, from one team
        </h2>
      </div>

      {/* Horizontal Card Track with Left/Right Arrows on the Track */}
      <div className="relative">
        {!atStart && (
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={atStart}
          aria-label="Previous capability"
          className="absolute left-3 sm:left-5 lg:left-8 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-light/95 text-theme-ink shadow-[0_10px_28px_-6px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-200 hover:bg-theme-ink hover:text-theme-light hover:border-theme-ink disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-ink cursor-pointer"
        >
          <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
        )}

        {!atEnd && (
        <button
          type="button"
          onClick={() => step(1)}
          disabled={atEnd}
          aria-label="Next capability"
          className="absolute right-3 sm:right-5 lg:right-8 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-light/95 text-theme-ink shadow-[0_10px_28px_-6px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-200 hover:bg-theme-ink hover:text-theme-light hover:border-theme-ink disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-ink cursor-pointer"
        >
          <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
        )}

      <div
        ref={scrollerRef}
        className="w-full overflow-x-auto snap-x snap-mandatory lg:snap-none no-scrollbar scroll-pl-[max(1.5rem,calc((100vw-80rem)/2))] lg:scroll-pl-[max(2rem,calc((100vw-80rem)/2))]"
      >
        <div
          ref={trackRef}
          className="flex flex-row items-stretch gap-6 pl-[max(1.5rem,calc((100vw-80rem)/2))] pr-[max(1.5rem,calc((100vw-80rem)/2))] lg:pl-[max(2rem,calc((100vw-80rem)/2))] lg:pr-[max(2rem,calc((100vw-80rem)/2))] w-max"
        >
          {services.map((service) => (
            <article
              key={service.number}
              className="snap-start shrink-0 w-[340px] sm:w-[420px] lg:w-[460px] md:aspect-[4/5] rounded-2xl bg-[#181A1F] text-theme-on-dark border border-white/10 p-6 sm:p-7 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)] flex flex-col justify-between gap-4 overflow-hidden"
            >
              {/* Top: Full-Width Visual */}
              <div className="w-full h-[195px] sm:h-[215px] lg:h-[225px] rounded-xl overflow-hidden border border-white/10 bg-theme-dark-deep/50 shrink-0 [&>div]:!aspect-auto [&>div]:h-full [&>div]:p-4 [&>div]:lg:p-5">
                <ServicePreview slug={service.previewSlug} size="featured" />
              </div>

              {/* Middle: Divider + Number, Title, Description */}
              <div className="border-t border-white/10 pt-4">
                <span className="inline-block text-[11px] font-medium uppercase tracking-[0.16em] text-champagne">
                  {service.number}
                </span>
                <h3 className="mt-1.5 font-[family-name:var(--font-manrope)] text-[22px] sm:text-[24px] lg:text-[26px] font-bold tracking-[-0.025em] leading-[1.14] text-theme-on-dark">
                  {service.title}
                </h3>
                <p className="mt-2 text-[13px] sm:text-[14px] font-normal leading-[1.52] text-theme-on-dark/74 line-clamp-2">
                  {service.description}
                </p>
              </div>

              {/* Bottom: 3 Bullet Deliverables + Explore Link */}
              <div className="mt-auto">
                <ul className="space-y-1.5 border-t border-white/10 pt-3.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[12px] sm:text-[13px] leading-[1.42] text-theme-on-dark/72"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <Link
                    href={service.href}
                    className="group/link inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-champagne hover:text-theme-on-dark transition-colors duration-200"
                  >
                    <span>Explore</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover/link:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      </div>

      {/* Progress Bar */}
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 mt-6">
        <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-theme-ink/15">
          <div
            style={{
              transform: `scaleX(${progress})`,
              transformOrigin: "left",
            }}
            className="h-full w-full bg-theme-ink"
          />
        </div>
      </div>
    </section>
  );
}

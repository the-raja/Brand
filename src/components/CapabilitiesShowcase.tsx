"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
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
  const outerRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = useState(false);
  const [maxTranslate, setMaxTranslate] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    const updateLayout = () => {
      const desktop = media.matches;
      setIsDesktop(desktop);

      if (desktop && viewportRef.current && trackRef.current) {
        const overflow =
          trackRef.current.scrollWidth - viewportRef.current.clientWidth;
        setMaxTranslate(Math.max(0, overflow));
      } else {
        setMaxTranslate(0);
      }
    };

    updateLayout();

    const resizeObserver = new ResizeObserver(updateLayout);
    if (viewportRef.current) resizeObserver.observe(viewportRef.current);
    if (trackRef.current) resizeObserver.observe(trackRef.current);

    media.addEventListener("change", updateLayout);
    window.addEventListener("resize", updateLayout);

    return () => {
      resizeObserver.disconnect();
      media.removeEventListener("change", updateLayout);
      window.removeEventListener("resize", updateLayout);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  return (
    <section
      id="capabilities"
      ref={outerRef}
      data-theme="white"
      className="relative bg-theme-light text-theme-ink border-t border-theme-ink/12 py-[64px] md:py-[84px] lg:py-0 lg:h-[320vh]"
    >
      <div
        ref={viewportRef}
        className="lg:sticky lg:top-0 lg:h-screen lg:w-full lg:overflow-hidden lg:flex lg:flex-col lg:justify-center lg:pt-[92px] lg:pb-6"
      >
        {/* Centered Header */}
        <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-8 lg:px-12 text-center mb-6 lg:mb-5 shrink-0">
          <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.14em] text-theme-ink/60">
            OUR CAPABILITIES
          </p>
          <h2 className="mt-2 mx-auto max-w-[820px] font-[family-name:var(--font-manrope)] text-[30px] sm:text-[38px] md:text-[44px] lg:text-[clamp(2.2rem,3.1vw,3.15rem)] font-bold tracking-[-0.035em] leading-[1.06] text-theme-ink">
            Everything you need to grow, from one team
          </h2>
        </div>

        {/* Horizontal 4:3 Card Track */}
        <div className="w-full overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none no-scrollbar">
          <motion.div
            ref={trackRef}
            style={isDesktop ? { x } : undefined}
            className="flex flex-row items-stretch gap-6 pl-[max(1.5rem,calc((100vw-80rem)/2))] pr-[max(1.5rem,calc((100vw-80rem)/2))] lg:pl-[max(2rem,calc((100vw-80rem)/2))] lg:pr-[max(2rem,calc((100vw-80rem)/2))] w-max lg:will-change-transform"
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
          </motion.div>
        </div>

        {/* Desktop Scroll Progress Bar */}
        <div className="hidden lg:block mx-auto w-full max-w-7xl px-8 mt-5 shrink-0">
          <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-theme-ink/15">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
              className="h-full w-full bg-theme-ink"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

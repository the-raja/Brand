"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Logo } from "./Logo";
import { Container } from "./Container";
import { WhyWorkWithUs } from "./WhyWorkWithUs";
import { NAV_LINKS } from "@/data/site";

interface IsometricHeroStackProps {
  heroBody: ReactNode;
  challengeBody: ReactNode;
}

type Stage = "overview" | "hero" | "challenge" | "why";

export function IsometricHeroStack({
  heroBody,
  challengeBody,
}: IsometricHeroStackProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [stage, setStage] = useState<Stage>("overview");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enable3D = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 24,
    mass: 0.55,
  });

  useMotionValueEvent(smooth, "change", (v) => {
    if (!enable3D) return;
    if (v < 0.16) setStage("overview");
    else if (v < 0.46) setStage("hero");
    else if (v < 0.78) setStage("challenge");
    else setStage("why");
  });

  useEffect(() => {
    if (enable3D && stage === "overview") {
      document.body.dataset["3dOverview"] = "true";
    } else {
      delete document.body.dataset["3dOverview"];
    }
    return () => {
      delete document.body.dataset["3dOverview"];
    };
  }, [enable3D, stage]);

  // // Camera transforms: tilted 3D stack at 0 -> flat crisp viewport from 0.25..1
  // const camRotateX = useTransform(smooth, [0, 0.24, 1], [46, 0, 0]);
  // const camRotateY = useTransform(smooth, [0, 0.24, 1], [8, 0, 0]);
  // const camRotateZ = useTransform(smooth, [0, 0.24, 1], [-14, 0, 0]);
  // const camScale = useTransform(smooth, [0, 0.24, 1], [0.62, 1, 1]);

  // // Ambient backdrop & decorative floating browser strip
  // const backdropOpacity = useTransform(smooth, [0, 0.22], [1, 0]);
  // const chromeOpacity = useTransform(smooth, [0, 0.16], [1, 0]);
  // const chromeZ = useTransform(smooth, [0, 0.22], [270, 0]);
  // const chromeY = useTransform(smooth, [0, 0.22], [-330, -40]);

  // // Layer 1 (Hero Slab)
  // const heroZ = useTransform(smooth, [0, 0.25, 0.44], [160, 0, 0]);
  // const heroY = useTransform(smooth, [0, 0.25, 0.44], [-185, 0, 0]);
  // const heroOpacity = useTransform(smooth, [0, 0.25, 0.42, 0.50], [1, 1, 1, 0]);

  // // Layer 2 (The Challenge Slab)
  // const challengeZ = useTransform(smooth, [0, 0.25, 0.56, 0.72], [20, 40, 0, 0]);
  // const challengeY = useTransform(smooth, [0, 0.25, 0.56, 0.72], [5, 0, 0, 0]);
  // const challengeOpacity = useTransform(
  //   smooth,
  //   [0, 0.2, 0.46, 0.56, 0.72, 0.80],
  //   [1, 0, 0, 1, 1, 0]
  // );

  // // Layer 3 (Why Work With Us Slab)
  // const whyZ = useTransform(smooth, [0, 0.25, 0.86, 1], [-120, -80, 0, 0]);
  // const whyY = useTransform(smooth, [0, 0.25, 0.86, 1], [195, 0, 0, 0]);
  // const whyOpacity = useTransform(
  //   smooth,
  //   [0, 0.2, 0.76, 0.86, 1],
  //   [1, 0, 0, 1, 1]
  // );


 // Camera transforms — controlled 3D perspective
const camRotateX = useTransform(smooth, [0, 0.24, 1], [28, 0, 0]);
const camRotateY = useTransform(smooth, [0, 0.24, 1], [4, 0, 0]);
const camRotateZ = useTransform(smooth, [0, 0.24, 1], [-7, 0, 0]);
const camScale = useTransform(smooth, [0, 0.24, 1], [0.70, 0.96, 0.96]);

// Ambient backdrop & decorative floating browser strip
const backdropOpacity = useTransform(smooth, [0, 0.20, 0.28], [1, 0.3, 0]);
const chromeOpacity = useTransform(smooth, [0, 0.12, 0.20], [1, 0.5, 0]);
const chromeZ = useTransform(smooth, [0, 0.22], [180, 0]);
const chromeY = useTransform(smooth, [0, 0.22], [-220, -40]);

// Layer 1 — Hero Slab
const heroZ = useTransform(smooth, [0, 0.24, 0.42], [110, 0, 0]);
const heroY = useTransform(smooth, [0, 0.24, 0.42], [-110, 0, 0]);
const heroOpacity = useTransform(
  smooth, [0, 0.24, 0.42, 0.50], [1, 1, 1, 0]
);

// Layer 2 — Challenge Slab
const challengeZ = useTransform(smooth, [0, 0.24, 0.54, 0.70], [0, 20, 0, 0]);
const challengeY = useTransform(smooth, [0, 0.24, 0.54, 0.70], [30, 0, 0, 0]);
const challengeOpacity = useTransform(
  smooth,
  [0, 0.20, 0.46, 0.56, 0.70, 0.78],
  [1, 0, 0, 1, 1, 0]
);

// Layer 3 — Why Work With Us Slab
const whyZ = useTransform(smooth, [0, 0.24, 0.84, 1], [-80, -40, 0, 0]);
const whyY = useTransform(smooth, [0, 0.24, 0.84, 1], [120, 0, 0, 0]);
const whyOpacity = useTransform(
  smooth,
  [0, 0.20, 0.74, 0.84, 1],
  [1, 0, 0, 1, 1]
);


  const scrollToFraction = (fraction: number) => {
    if (!outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    const startTop = rect.top + window.scrollY;
    const maxTravel = outerRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: startTop + maxTravel * fraction,
      behavior: "smooth",
    });
  };

  // Reduced motion or mobile (< 768px): clean flat vertical layout
  if (!enable3D) {
    return (
      <>
        {heroBody}
        <section data-theme="white" className="bg-theme-light text-theme-ink py-[72px] md:py-[104px]">
          <Container>{challengeBody}</Container>
        </section>
        <section
          id="why-work-with-us"
          data-theme="white"
          className="bg-theme-light text-theme-ink border-t border-theme-ink/12 py-[72px] md:py-[104px]"
        >
          <Container>
            <WhyWorkWithUs />
          </Container>
        </section>
      </>
    );
  }

  const isOverview = stage === "overview";

  return (
    <div ref={outerRef} className="relative md:h-[380vh] bg-[#0E0F11]">
      <div className="md:sticky md:top-0 md:h-screen md:w-full md:overflow-hidden">
        {/* Outer Stage Backdrop (Deep Matte Charcoal + Upper-Right Amber Glow + Subtle Grain) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: backdropOpacity }}
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#0E0F11] via-[#121211] to-[#151412]"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 82% 16%, rgba(204, 163, 114, 0.22) 0%, rgba(204, 163, 114, 0.06) 38%, transparent 66%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
        </motion.div>

        {/* 3D Perspective Stage */}
        <div
          className="relative z-10 h-full w-full flex items-center justify-center"
          style={{
            perspective: "2000px",
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            style={{
              rotateX: camRotateX,
              rotateY: camRotateY,
              rotateZ: camRotateZ,
              scale: camScale,
              transformStyle: "preserve-3d",
            }}
            className="relative w-full h-full flex items-center justify-center will-change-transform"
          >
            {/* Optional Top Floating Browser Chrome Strip (Decorative, fades out on zoom) */}
            <motion.div
              aria-hidden="true"
              style={{
                opacity: chromeOpacity,
                z: chromeZ,
                y: chromeY,
              }}
              className="pointer-events-none absolute w-[min(92vw,1360px)] h-11 rounded-full border border-white/15 bg-[#1B1D20]/75 backdrop-blur-md px-5 flex items-center justify-between shadow-[0_24px_48px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
              </div>
              <div className="h-5 w-52 rounded-full border border-white/10 bg-white/5" />
              <div className="h-2 w-12 rounded-full bg-champagne/40" />
            </motion.div>

            {/* LAYER 1 — TOP SLAB: HERO */}
            <motion.div
              style={{
                z: heroZ,
                y: heroY,
                opacity: heroOpacity,
                transformStyle: "preserve-3d",
              }}
              onClick={() => {
                if (isOverview) scrollToFraction(0.31);
              }}
              className={`absolute inset-0 w-full h-full will-change-transform ${
                isOverview
                  ? "cursor-pointer rounded-[18px] border border-white/15 overflow-hidden shadow-[0_12px_0_#0b0c0e,0_38px_72px_rgba(0,0,0,0.72)]"
                  : stage === "hero"
                    ? "pointer-events-auto"
                    : "pointer-events-none"
              }`}
            >
              {/* Integrated Hero Slab Navbar (visible inside slab during 3D Overview) */}
              {isOverview && (
                <div className="absolute top-0 left-0 right-0 z-30 pointer-events-auto">
                  <Container>
                    <div className="flex h-[75px] items-center justify-between">
                      <Logo theme="navy" />
                      <div className="hidden lg:flex items-center gap-8">
                        <ul className="flex items-center gap-7">
                          {NAV_LINKS.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={(e) => e.stopPropagation()}
                                className="py-1.5 text-[14px] font-medium tracking-[-0.01em] text-theme-on-dark/85 hover:text-theme-on-dark"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href="/contact"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold tracking-[-0.01em] rounded-[2px] bg-theme-on-dark text-theme-dark"
                        >
                          Let&apos;s Talk
                        </Link>
                      </div>
                    </div>
                  </Container>
                </div>
              )}

              {/* Subtle diagonal glass rim / specular highlight on top-right edge */}
              {isOverview && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20"
                  style={{
                    background:
                      "linear-gradient(135deg, transparent 58%, rgba(204,163,114,0.14) 84%, rgba(255,255,255,0.16) 100%)",
                  }}
                />
              )}

              {heroBody}
            </motion.div>

            {/* LAYER 2 — MIDDLE SLAB: THE CHALLENGE */}
            <motion.div
              style={{
                z: challengeZ,
                y: challengeY,
                opacity: challengeOpacity,
                transformStyle: "preserve-3d",
              }}
              onClick={() => {
                if (isOverview) scrollToFraction(0.62);
              }}
              className={`absolute inset-0 w-full h-full bg-theme-light text-theme-ink flex items-center will-change-transform ${
                isOverview
                  ? "cursor-pointer rounded-[18px] border border-black/12 overflow-hidden shadow-[0_12px_0_#c2bfb2,0_38px_72px_rgba(0,0,0,0.62)]"
                  : stage === "challenge"
                    ? "pointer-events-auto"
                    : "pointer-events-none"
              }`}
            >
              <Container className="py-12">{challengeBody}</Container>
            </motion.div>

            {/* LAYER 3 — BOTTOM SLAB: WHY WORK WITH US */}
            <motion.div
              id="why-work-with-us"
              style={{
                z: whyZ,
                y: whyY,
                opacity: whyOpacity,
                transformStyle: "preserve-3d",
              }}
              onClick={() => {
                if (isOverview) scrollToFraction(0.94);
              }}
              className={`absolute inset-0 w-full h-full bg-theme-light text-theme-ink flex items-center will-change-transform ${
                isOverview
                  ? "cursor-pointer rounded-[18px] border border-black/12 overflow-visible shadow-[0_12px_0_#c2bfb2,0_38px_72px_rgba(0,0,0,0.58)]"
                  : stage === "why"
                    ? "pointer-events-auto"
                    : "pointer-events-none"
              }`}
            >
              <Container className="py-10">
                <WhyWorkWithUs elevateCards={isOverview} />
              </Container>
            </motion.div>
          </motion.div>
        </div>

        {/* Minimal Floating "Overview" Toggle Button (visible when zoomed into Layer 1/2/3) */}
        {!isOverview && (
          <button
            type="button"
            onClick={() => scrollToFraction(0)}
            className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-medium tracking-[0.06em] uppercase backdrop-blur-md border transition-colors duration-200 cursor-pointer ${
              stage === "hero"
                ? "bg-theme-dark/85 text-theme-on-dark border-white/20 hover:border-champagne hover:text-champagne"
                : "bg-theme-light/90 text-theme-ink border-theme-ink/20 hover:bg-theme-dark hover:text-theme-on-dark"
            }`}
          >
            <span aria-hidden="true">◇</span>
            <span>Overview</span>
          </button>
        )}
      </div>
    </div>
  );
}

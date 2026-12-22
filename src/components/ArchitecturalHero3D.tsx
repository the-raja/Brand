"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Architectural 3D Glass & Champagne Light Stage for the homepage hero.
 * Strictly uses the site's Obsidian & Champagne palette tokens.
 */
export function ArchitecturalHero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 22, mass: 0.9 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 22, mass: 0.9 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-22, -4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, 2]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["15%", "85%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["15%", "80%"]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const el = containerRef.current?.closest("section");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    const handlePointerLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-[var(--color-theme-dark)] select-none"
    >
      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(185, 169, 138, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(185, 169, 138, 0.14) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 75% 75% at 68% 50%, #000 20%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 75% at 68% 50%, #000 20%, transparent 85%)",
        }}
      />

      {/* Warm Champagne ambient key light */}
      <motion.div
        className="pointer-events-none absolute -top-[18%] right-[-8%] h-[78%] w-[72%] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(185,169,138,0.22) 0%, rgba(81,70,59,0.12) 45%, transparent 72%)",
          left: shouldReduceMotion ? undefined : glareX,
          top: shouldReduceMotion ? undefined : glareY,
          transform: "translate(-35%, -35%)",
        }}
      />

      {/* 3D Perspective Stage */}
      <div
        className="relative flex h-full w-full items-center justify-center md:justify-end md:pr-[10vw] lg:pr-[13vw]"
        style={{ perspective: "1450px" }}
      >
        <motion.div
          className="relative h-[280px] w-[320px] sm:h-[360px] sm:w-[430px] md:h-[490px] md:w-[515px] lg:h-[570px] lg:w-[600px]"
          style={{
            transformStyle: "preserve-3d",
            rotateX: shouldReduceMotion ? 8 : rotateX,
            rotateY: shouldReduceMotion ? -12 : rotateY,
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -7, 0],
                }
          }
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Layer 1 (Back): Obsidian Structural Frame */}
          <div
            className="absolute inset-4 rounded-[14px] border border-champagne/18 bg-[var(--color-obsidian-light)]/55 shadow-[0_40px_100px_rgba(0,0,0,0.65)]"
            style={{ transform: "translateZ(-55px)" }}
          >
            {/* Corner registration marks */}
            <div className="absolute top-4 left-4 h-3 w-3 border-t border-l border-champagne/45" />
            <div className="absolute top-4 right-4 h-3 w-3 border-t border-r border-champagne/45" />
            <div className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-champagne/45" />
            <div className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-champagne/45" />
          </div>

          {/* Layer 2 (Mid): Primary Frosted Obsidian Glass Monolith */}
          <div
            className="absolute inset-y-0 left-6 right-10 overflow-hidden rounded-[16px] border border-champagne/28 bg-[linear-gradient(145deg,rgba(42,45,50,0.72)_0%,rgba(26,29,32,0.88)_60%,rgba(16,18,20,0.95)_100%)] shadow-[0_35px_90px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            style={{ transform: "translateZ(20px)" }}
          >
            {/* Specular top-left Champagne rim */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(223,204,173,0.65) 35%, rgba(197,167,125,0.25) 85%, transparent 100%)",
              }}
            />

            {/* Animated slow metallic light sweep */}
            {!shouldReduceMotion && (
              <motion.div
                className="pointer-events-none absolute -inset-y-1/2 w-[55%] rotate-[22deg]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(223,204,173,0.08) 50%, transparent 100%)",
                }}
                animate={{ x: ["-130%", "260%"] }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                  ease: "easeInOut",
                }}
              />
            )}

            {/* Internal architectural proportions */}
            <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-theme-on-dark/10 pb-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne/85">
                  OPERATING STANDARD
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
              </div>

              {/* Architectural Champagne diagonal ribbons */}
              <div className="relative my-auto h-[46%] w-full overflow-hidden rounded-[10px] border border-theme-on-dark/8 bg-[var(--color-theme-dark)]/55">
                <svg
                  viewBox="0 0 400 220"
                  className="h-full w-full"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="champagneRibbonA" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="var(--color-champagne-soft)" stopOpacity="0.45" />
                      <stop offset="50%" stopColor="var(--color-champagne)" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="var(--color-bronze)" stopOpacity="0.04" />
                    </linearGradient>
                    <linearGradient id="champagneRibbonB" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-champagne)" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="var(--color-obsidian)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M-20 185 C 95 140, 175 45, 420 28 L 420 96 C 195 110, 115 190, -20 220 Z"
                    fill="url(#champagneRibbonA)"
                  />
                  <path
                    d="M-20 132 C 110 95, 220 120, 420 55"
                    stroke="var(--color-champagne)"
                    strokeOpacity="0.55"
                    strokeWidth="1.25"
                  />
                  <path
                    d="M-20 164 C 125 135, 240 162, 420 108"
                    stroke="var(--color-champagne-soft)"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                  />
                  <rect
                    x="24"
                    y="24"
                    width="120"
                    height="62"
                    rx="4"
                    fill="url(#champagneRibbonB)"
                    stroke="var(--color-champagne)"
                    strokeOpacity="0.22"
                  />
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-theme-on-dark/10 pt-4 text-[10px] uppercase tracking-[0.16em] text-theme-on-dark/55">
                <div>
                  <span className="block text-champagne/85">01</span>
                  <span className="mt-1 block">Demand</span>
                </div>
                <div>
                  <span className="block text-champagne/85">02</span>
                  <span className="mt-1 block">Systems</span>
                </div>
                <div>
                  <span className="block text-champagne/85">03</span>
                  <span className="mt-1 block">Scale</span>
                </div>
              </div>
            </div>
          </div>

          {/* Layer 3 (Front): Elevated Smoked-Glass & Champagne Prism Blade */}
          <div
            className="hidden sm:flex absolute right-0 bottom-24 w-[225px] md:w-[255px] flex-col justify-between rounded-[14px] border border-champagne/38 bg-[linear-gradient(160deg,rgba(36,36,36,0.88)_0%,rgba(20,22,25,0.94)_100%)] p-5 md:p-6 shadow-[0_28px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl"
            style={{ transform: "translateZ(78px)" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                DIRECT PARTNER
              </span>
              <span className="h-4 w-4 rounded-full border border-champagne/40 bg-champagne/15" />
            </div>
            <p className="mt-4 font-[family-name:var(--font-manrope)] text-[14px] md:text-[15px] font-semibold leading-snug text-theme-on-dark">
              One team. Marketing, engineering &amp; automation aligned.
            </p>
            <div className="mt-4 h-[2px] w-12 bg-champagne/70" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

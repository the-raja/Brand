"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Full-bleed Architectural Monolith Hero Stage.
 * Performance-first GPU compositing: zero live CSS blur filters,
 * zero full-screen blend-mode readbacks, and pure transform/opacity
 * animation for locked 60–120fps scrolling and pointer response.
 */
export function ArchitecturalHero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 85, damping: 22, mass: 0.72 });
  const smoothY = useSpring(mouseY, { stiffness: 85, damping: 22, mass: 0.72 });

  // Grounded GPU-only parallax (max ±11px horizontal, ±8px vertical)
  const imageX = useTransform(smoothX, [-0.5, 0.5], [11, -11]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  // GPU-only pointer light drift (no gradient string repaints per frame)
  const lightX = useTransform(smoothX, [-0.5, 0.5], [-133, 133]);
  const lightY = useTransform(smoothY, [-0.5, 0.5], [-103, 103]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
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
      className="relative h-full w-full overflow-hidden bg-[#080808] select-none"
    >
      {/* Layer A: Exact dark marble, matte slab, fluted slats & smoked glass render */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0.85, scale: 1.045 }}
        animate={{ opacity: 1, scale: 1.028 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          x: shouldReduceMotion ? 0 : imageX,
          y: shouldReduceMotion ? 0 : imageY,
        }}
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src="/assets/hero/hero-reference-monolith.webp"
          alt=""
          fill
          priority
          fetchPriority="high"
          quality={95}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Layer B: Smooth rotating ambient champagne glow (pre-feathered gradient, zero blur filter) */}
      {!shouldReduceMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="hero-orbit-primary absolute right-[-4%] top-[8%] h-[78%] w-[54%]"
            style={{
              background:
                "radial-gradient(closest-side, rgba(226, 192, 140, 0.16) 0%, rgba(197, 167, 125, 0.08) 38%, rgba(197, 167, 125, 0.02) 66%, transparent 100%)",
            }}
          />
          <div
            className="hero-orbit-secondary absolute right-[8%] bottom-[10%] h-[58%] w-[44%]"
            style={{
              background:
                "radial-gradient(closest-side, rgba(242, 223, 192, 0.12) 0%, rgba(197, 167, 125, 0.04) 48%, transparent 100%)",
            }}
          />
        </div>
      )}

      {/* Layer C: Lightweight drifting champagne sheen across the satin floor (zero blur filter) */}
      {!shouldReduceMotion && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] overflow-hidden">
          <div
            className="hero-floor-glow absolute bottom-[4%] right-[4%] h-full w-[58%]"
            style={{
              background:
                "radial-gradient(ellipse 52% 38% at 52% 68%, rgba(226, 192, 140, 0.16) 0%, rgba(197, 167, 125, 0.06) 45%, transparent 100%)",
            }}
          />
        </div>
      )}

      {/* Layer D: Pure transform-driven champagne pointer highlight (zero repaints) */}
      {!shouldReduceMotion && (
        <motion.div
          className="pointer-events-none absolute right-[6%] top-[16%] hidden md:block h-[520px] w-[520px] will-change-transform"
          style={{
            x: lightX,
            y: lightY,
            background:
              "radial-gradient(closest-side, rgba(223, 196, 150, 0.11) 0%, rgba(197, 167, 125, 0.04) 45%, transparent 100%)",
          }}
        />
      )}
    </div>
  );
}

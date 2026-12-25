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
 * Full-bleed Architectural Light & Glass Hero Stage.
 * Keeps motion strictly restrained: one calm settle on load plus
 * subtle pointer-driven studio parallax and champagne rim highlight.
 */
export function ArchitecturalHero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 62, damping: 24, mass: 0.9 });
  const smoothY = useSpring(mouseY, { stiffness: 62, damping: 24, mass: 0.9 });

  // Grounded studio shift (max ±9px horizontal, ±6px vertical)
  const imageX = useTransform(smoothX, [-0.5, 0.5], [9, -9]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  // Whisper-quiet warm Champagne directional light reflection following cursor
  const lightX = useTransform(smoothX, [-0.5, 0.5], ["54%", "86%"]);
  const lightY = useTransform(smoothY, [-0.5, 0.5], ["25%", "65%"]);
  const lightGradient = useTransform(
    [lightX, lightY],
    ([x, y]) =>
      `radial-gradient(540px circle at ${x} ${y}, rgba(197, 167, 125, 0.11), transparent 68%)`
  );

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
      className="relative h-full w-full overflow-hidden bg-[#111110] select-none"
    >
      {/* Full-bleed architectural slate, brushed aluminum & fluted glass render */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0.72, scale: 1.045 }}
        animate={{ opacity: 1, scale: 1.02 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        style={{
          x: shouldReduceMotion ? 0 : imageX,
          y: shouldReduceMotion ? 0 : imageY,
        }}
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src="/assets/hero/hero-obsidian-monolith.jpg"
          alt=""
          fill
          priority
          quality={92}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Restrained pointer-reactive Champagne grazing light */}
      {!shouldReduceMotion && (
        <motion.div
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            background: lightGradient,
            mixBlendMode: "screen",
          }}
        />
      )}
    </div>
  );
}

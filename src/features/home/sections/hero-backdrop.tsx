"use client";

import { motion, useScroll, useTransform } from "motion/react";

import { GridBeams } from "@/components/motion/grid-beams";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Hero artwork: a blueprint grid with
 * light pulses running along the grid lines.
 *
 * This is the site's substitute for hero photography — pure CSS, so there is
 * nothing to download, nothing to lay out, and it recolours with the theme.
 *
 * The grid drifts on page scroll (`transform` and `opacity` only) and the
 * whole effect flattens to a static grid when reduced motion is requested.
 */
export function HeroBackdrop() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();

  const gridY = useTransform(scrollYProgress, [0, 0.35], ["0%", "8%"]);

  if (prefersReducedMotion) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-y absolute inset-0" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {/* Grid and beams share one parallax layer so the pulses stay welded to
          the lines they ride, and one mask so both fade out together. */}
      <motion.div
        style={{ y: gridY }}
        className="mask-fade-y absolute inset-0 will-change-transform"
      >
        <div className="bg-grid absolute inset-0" />
        <GridBeams />
      </motion.div>

      {/* Soft floor so the grid dissolves into the next section instead of
          ending on a hard edge. */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}

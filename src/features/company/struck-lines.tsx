"use client";

import { motion } from "motion/react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Lines that get crossed out as they scroll into view.
 *
 * Used for "Anyone can build a website. Anyone can launch a campaign…": the
 * copy is setting up claims only to dismiss them, so the type does the same —
 * each line is struck through in turn, and the paragraph that follows lands
 * as the answer. The strike is drawn, not a CSS `line-through`, so it can be
 * thicker than the text stroke and animate across.
 */
export function StruckLines({ lines }: { lines: readonly string[] }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="flex flex-col gap-3">
      {lines.map((line, index) => (
        <p key={line} className="font-display text-display-md text-fg-subtle">
          <span className="relative inline-block">
            {line}
            <motion.span
              aria-hidden="true"
              className="absolute top-[54%] left-[-1%] h-[0.09em] w-[102%] origin-left rounded-pill bg-accent"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-25% 0px" }}
              transition={{ duration: 0.55, delay: 0.2 + index * 0.35, ease: [0.65, 0, 0.35, 1] }}
            />
          </span>
        </p>
      ))}
    </div>
  );
}

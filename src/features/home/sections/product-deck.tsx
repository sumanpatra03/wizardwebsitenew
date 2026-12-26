"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Children, useRef, type ReactNode } from "react";

import { useIsDesktop } from "@/hooks/use-media-query";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * A scroll-stacking deck.
 *
 * Each child is a card that pins near the top of the viewport; the next card
 * slides up over it, so the products are read one at a time, in order, with
 * the earlier ones still visible as a stack of edges behind. Cards already
 * covered ease back in scale, which is what makes the pile read as depth
 * rather than overlap.
 *
 * Desktop only: on a phone a pinned card would fill the screen and trap the
 * reader, so there the cards simply follow each other.
 */
export function ProductDeck({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const cards = Children.toArray(children);
  const animate = isDesktop && !prefersReducedMotion;

  return (
    <div ref={ref} className="mt-14 flex flex-col gap-6 lg:gap-[12vh]">
      {cards.map((card, index) => (
        <DeckCard
          key={index}
          index={index}
          total={cards.length}
          progress={scrollYProgress}
          animate={animate}
        >
          {card}
        </DeckCard>
      ))}
    </div>
  );
}

function DeckCard({
  children,
  index,
  total,
  progress,
  animate,
}: {
  children: ReactNode;
  index: number;
  total: number;
  progress: MotionValue<number>;
  animate: boolean;
}) {
  // The further down the pile a card ends up, the more it recedes.
  const target = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, target]);

  return (
    <motion.div
      style={{
        ...(animate ? { scale } : {}),
        // Each card pins a little lower than the last, so the edges of the
        // ones beneath stay visible as a stack.
        top: `calc(var(--spacing-header) + 2rem + ${index * 1.25}rem)`,
      }}
      className="origin-top lg:sticky"
    >
      {children}
    </motion.div>
  );
}

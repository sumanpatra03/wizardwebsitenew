"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import type { ServiceStep } from "@/constants/service-pages";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * One connector, filled in accent as the reader scrolls. The section's scroll
 * progress (0 → 1) is split evenly across the connectors, so they fill one
 * after another — segment `index` owns the slice from `index / count` to
 * `(index + 1) / count`. `scaleX` keeps the fill on the compositor; a small
 * dot rides the leading edge while the segment is filling.
 */
function TrackSegment({
  progress,
  index,
  count,
}: {
  progress: MotionValue<number>;
  index: number;
  count: number;
}) {
  const from = index / count;
  const to = (index + 1) / count;
  const scaleX = useTransform(progress, [from, to], [0, 1], { clamp: true });
  const left = useTransform(scaleX, (v) => `${v * 100}%`);
  // Visible only mid-fill: hidden before the segment starts and once it lands.
  const headOpacity = useTransform(scaleX, [0, 0.04, 0.96, 1], [0, 1, 1, 0]);

  return (
    <span
      aria-hidden="true"
      className="relative hidden h-0.5 flex-1 rounded-pill bg-border sm:block"
    >
      <motion.span
        style={{ scaleX }}
        className={cn(
          "absolute inset-0 origin-left rounded-pill",
          "bg-gradient-to-r from-accent/60 to-accent",
        )}
      />
      <motion.span
        style={{ left, opacity: headOpacity }}
        className={cn(
          "absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-pill",
          "bg-accent",
        )}
      />
    </span>
  );
}

/**
 * Step number, which fills solid as the track reaches it: step 1 as the track
 * starts, every later step as the segment before it completes. The filled
 * state is a second layer (accent fill, dark number) faded in over the
 * outline, since opacity animates on the compositor and a colour change would
 * not. Hovering the step grows the badge.
 */
function StepBadge({
  label,
  progress,
  index,
  count,
  filled,
}: {
  label: string;
  progress: MotionValue<number>;
  index: number;
  count: number;
  /** Draw it already filled — used under reduced motion. */
  filled: boolean;
}) {
  // Each step is reached at `index / count`; the fill fades in over a short
  // run just before that point (just after it, for the first step).
  const reachedAt = count > 0 ? index / count : 0;
  const start = Math.max(0, reachedAt - 0.04);
  const end = Math.max(start + 0.04, reachedAt);
  const opacity = useTransform(progress, [start, end], [0, 1], { clamp: true });

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid size-12 shrink-0 place-items-center rounded-pill",
        "border border-accent/35 bg-accent-muted",
        "font-display text-body-sm font-semibold text-accent",
        "transition-transform duration-(--duration-fast) ease-(--ease-out-quart)",
        "group-hover/step:scale-110",
        "motion-reduce:group-hover/step:scale-100",
      )}
    >
      {label}
      {/* `place-self-stretch`: the parent centres its children, which would
          otherwise shrink this layer to the size of the number. */}
      <motion.span
        style={filled ? { opacity: 1 } : { opacity }}
        className={cn(
          "absolute -inset-px grid place-items-center place-self-stretch rounded-pill",
          "bg-accent text-accent-fg",
        )}
      >
        {label}
      </motion.span>
    </span>
  );
}

/**
 * Delivery process, as a numbered track.
 *
 * The connecting rule is drawn per step rather than as one line behind the
 * row, because the steps wrap: one absolutely-positioned line would cut
 * straight across the gap between rows at every breakpoint where the count
 * does not divide evenly. Each step draws the segment to its own right and the
 * last one draws none, so the track breaks correctly wherever it wraps.
 *
 * Below `md` the same markup reads as a vertical list — the rule is simply
 * hidden, since a stack already implies sequence.
 */
export function ServiceProcess({
  heading,
  eyebrow = "How we work",
  lead,
  steps,
  tone = "default",
}: {
  heading: string;
  /** Section kicker. Defaults to the services wording. */
  eyebrow?: string;
  lead?: string;
  steps: readonly ServiceStep[];
  tone?: "default" | "subtle";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // 0 when the track's top reaches the bottom of the viewport, 1 when its
  // bottom reaches 35% from the top — a long run, so the fill advances
  // gradually. The spring then eases it behind the scroll wheel rather than
  // tracking every notch.
  const { scrollYProgress: rawProgress } = useScroll({
    target: trackRef,
    offset: ["start end", "end 35%"],
  });
  const scrollYProgress = useSpring(rawProgress, {
    stiffness: 60,
    damping: 20,
    mass: 0.6,
    restDelta: 0.001,
  });

  const segments = steps.length - 1;

  return (
    <Section
      tone={tone}
      backdrop={tone === "subtle"}
      className={tone === "subtle" ? "border-y border-border" : undefined}
    >
      <Container>
        <SectionHeading eyebrow={eyebrow} title={heading} description={lead} />

        <div ref={trackRef}>
          <Stagger
            stagger={0.07}
            className={cn(
              "mt-14 grid gap-x-6 gap-y-10",
              "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
            )}
          >
            {steps.map((step, index) => (
              <StaggerItem key={step.title} className="group/step relative">
                <div className="flex items-center gap-4">
                  <StepBadge
                    label={String(index + 1).padStart(2, "0")}
                    progress={scrollYProgress}
                    index={index}
                    count={segments}
                    filled={prefersReducedMotion}
                  />

                  {/* Segment to the next step, filling as the section scrolls
                      past. Hidden on the last one, and on stacked layouts where
                      the sequence is already implied. Under reduced motion it
                      is drawn already full. */}
                  {index < segments ? (
                    prefersReducedMotion ? (
                      <span
                        aria-hidden="true"
                        className="hidden h-0.5 flex-1 rounded-pill bg-accent sm:block"
                      />
                    ) : (
                      <TrackSegment
                        progress={scrollYProgress}
                        index={index}
                        count={segments}
                      />
                    )
                  ) : null}
                </div>
  
                <h3 className="font-display text-heading-sm mt-5 text-fg transition-colors duration-(--duration-fast) group-hover/step:text-accent">
                  {step.title}
                </h3>
                <p className="text-body-sm mt-2.5 text-fg-muted">{step.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}

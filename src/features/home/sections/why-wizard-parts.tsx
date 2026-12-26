"use client";

import {
  motion,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { WHY_WIZARD_PHOTOS, type WhyWizardPhoto } from "@/constants/differentiators";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Photo collage                                                       */
/* ------------------------------------------------------------------ */

/**
 * Three overlapping photographs — planning at the wall, building at the desk,
 * shaking hands at the table — which is the section's argument told as a
 * sequence rather than stated. Each layer drifts at its own rate as the page
 * scrolls, so the stack reads as physical prints rather than one flat image.
 *
 * Each slot also cycles through its own set of photos (`WHY_WIZARD_PHOTOS`),
 * crossfading one slot at a time — the three are offset so the collage never
 * changes all at once. Cycling only runs while the collage is on screen, and
 * not at all under reduced motion.
 */
export function WhyWizardCollage() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const inView = useInView(ref, { margin: "-10% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const back = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const mid = useTransform(scrollYProgress, [0, 1], [56, -56]);
  const front = useTransform(scrollYProgress, [0, 1], [90, -70]);
  const still = prefersReducedMotion;
  const cycling = inView && !prefersReducedMotion;

  return (
    <div ref={ref} className="relative aspect-[6/5] w-full">
      <motion.figure
        style={still ? undefined : { y: back }}
        className="absolute top-0 left-0 w-[50%] overflow-hidden rounded-2xl border border-border"
      >
        <CyclingPhoto
          photos={WHY_WIZARD_PHOTOS.planning}
          width={900}
          height={1125}
          sizes="(min-width: 1024px) 28vw, 46vw"
          aspect="aspect-[4/5]"
          running={cycling}
          delay={0}
        />
      </motion.figure>

      <motion.figure
        style={still ? undefined : { y: mid }}
        className="absolute top-[14%] right-0 z-10 w-[60%] overflow-hidden rounded-2xl border border-border shadow-card"
      >
        <CyclingPhoto
          photos={WHY_WIZARD_PHOTOS.building}
          width={1200}
          height={800}
          sizes="(min-width: 1024px) 34vw, 56vw"
          aspect="aspect-[3/2]"
          running={cycling}
          delay={CYCLE_MS / 3}
        />
      </motion.figure>

      <motion.figure
        style={still ? undefined : { y: front }}
        className="absolute right-[10%] bottom-[2%] z-20 w-[32%] overflow-hidden rounded-2xl border border-border shadow-card"
      >
        <CyclingPhoto
          photos={WHY_WIZARD_PHOTOS.partners}
          width={900}
          height={900}
          sizes="(min-width: 1024px) 18vw, 30vw"
          aspect="aspect-square"
          running={cycling}
          delay={(CYCLE_MS * 2) / 3}
        />
      </motion.figure>

      {/* A plain fact, set like a caption pinned to the prints. */}
      <div
        className={cn(
          "absolute bottom-[6%] left-[4%] z-20 rounded-xl border border-border",
          "bg-bg/85 px-5 py-4 backdrop-blur-md sm:px-6 sm:py-5",
        )}
      >
        <p className="font-mono text-label tracking-normal text-fg-subtle">Partnering since</p>
        <p className="font-display text-display-md mt-1 leading-none text-fg tabular-nums">
          2004
        </p>
      </div>
    </div>
  );
}

/** How long each photo stays before its slot moves on. */
const CYCLE_MS = 5400;

/**
 * One collage slot: every photo stacked, the current one opaque. All are
 * mounted up front so a change is a pure opacity fade, never a wait on the
 * network. `delay` offsets this slot's first change against its neighbours.
 */
function CyclingPhoto({
  photos,
  width,
  height,
  sizes,
  aspect,
  running,
  delay,
}: {
  photos: readonly WhyWizardPhoto[];
  width: number;
  height: number;
  sizes: string;
  aspect: string;
  running: boolean;
  delay: number;
}) {
  const [index, setIndex] = useState(0);
  const count = photos.length;

  useEffect(() => {
    if (!running || count < 2) return;
    let interval: ReturnType<typeof setInterval> | undefined;
    const advance = () => setIndex((current) => (current + 1) % count);
    const start = setTimeout(() => {
      advance();
      interval = setInterval(advance, CYCLE_MS);
    }, delay + CYCLE_MS / 2);
    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [running, count, delay]);

  return (
    <div className={cn("relative w-full", aspect)}>
      {photos.map((photo, i) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={i === index ? photo.alt : ""}
          aria-hidden={i === index ? undefined : true}
          width={width}
          height={height}
          sizes={sizes}
          className={cn(
            "absolute inset-0 size-full object-cover",
            "transition-[opacity,transform] duration-[1200ms] ease-(--ease-out-quart)",
            i === index ? "scale-100 opacity-100" : "scale-[1.05] opacity-0",
            "motion-reduce:transition-none",
          )}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Manifesto                                                           */
/* ------------------------------------------------------------------ */

/**
 * The four "Because…" lines as one paragraph that is read into being: each
 * sentence lifts from a faint ghost to full strength as it scrolls through the
 * reading line, and the last — the one the others build to — lands in accent.
 * The words are always in the DOM at full contrast for assistive tech; only
 * their painted opacity moves.
 */
export function WhyWizardManifesto({ lines }: { lines: readonly string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const count = lines.length;

  return (
    <p ref={ref} className="font-display text-display-md max-w-5xl text-balance">
      {lines.map((line, index) => (
        <Sentence
          key={line}
          progress={scrollYProgress}
          range={[index / count, (index + 1) / count]}
          still={prefersReducedMotion}
          accent={index === count - 1}
        >
          {line}.
        </Sentence>
      ))}
    </p>
  );
}

function Sentence({
  children,
  progress,
  range,
  still,
  accent,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);

  return (
    <motion.span
      style={still ? undefined : { opacity }}
      className={cn(accent ? "text-accent" : "text-fg")}
    >
      {children}{" "}
    </motion.span>
  );
}

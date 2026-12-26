"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";

import { useMediaQuery } from "@/hooks/use-media-query";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export type DirectoryEntry = {
  slug: string;
  label: string;
  summary: string;
  image: string;
};

/**
 * The other services as a typographic directory.
 *
 * Each service is one large row — name, a line on what it is, an arrow — and
 * the list reads like the index of a printed brochure. On a mouse, hovering a
 * row dims the rest and floats a small preview of that service's artwork
 * beside the cursor, so the reader can glance at all eight without leaving
 * the page. On touch there is no cursor to follow, so the preview is dropped
 * and each row carries its own thumbnail instead.
 */
export function ServiceDirectory({ entries }: { entries: readonly DirectoryEntry[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = usePrefersReducedMotion();
  const showPreview = finePointer && !prefersReducedMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const box = listRef.current?.getBoundingClientRect();
    if (!box) return;
    x.set(event.clientX - box.left);
    y.set(event.clientY - box.top);
  };

  return (
    <ul
      ref={listRef}
      onPointerMove={showPreview ? onPointerMove : undefined}
      onPointerLeave={() => setActive(null)}
      className="group/list relative mt-12 border-t border-border"
    >
      {entries.map((entry, index) => (
        <li
          key={entry.slug}
          onPointerEnter={() => setActive(index)}
          className={cn(
            "transition-opacity duration-(--duration-base) ease-(--ease-out-quart)",
            active !== null && active !== index && "lg:opacity-35",
          )}
        >
          <Link
            href={`/services/${entry.slug}`}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
            className={cn(
              "group/row relative grid items-center gap-x-6 gap-y-2 border-b border-border py-6 sm:py-7",
              "grid-cols-[4.5rem_minmax(0,1fr)_auto] sm:grid-cols-[3rem_minmax(0,5fr)_minmax(0,4fr)_auto]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            )}
          >
            {/* Index on wide screens; a thumbnail on touch-sized ones. */}
            <span className="hidden font-mono text-label tracking-normal text-fg-subtle tabular-nums sm:block">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="relative aspect-[4/3] overflow-hidden rounded-md bg-surface sm:hidden">
              <Image src={entry.image} alt="" fill sizes="72px" className="object-cover" />
            </span>

            <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span
                className={cn(
                  "font-display text-heading-lg text-balance text-fg lg:text-display-md",
                  "transition-[color,transform] duration-(--duration-base) ease-(--ease-out-quart)",
                  "group-hover/row:translate-x-2 group-hover/row:text-accent",
                  "group-focus-visible/row:text-accent motion-reduce:translate-x-0",
                )}
              >
                {entry.label}
              </span>
              {index === 0 ? (
                <span className="rounded-pill border border-accent/40 px-2.5 py-0.5 font-mono text-label tracking-normal text-accent">
                  Next up
                </span>
              ) : null}
            </span>

            <span className="text-body-sm col-span-2 col-start-2 text-fg-muted sm:col-span-1 sm:col-start-auto">
              {entry.summary}
            </span>

            <span
              aria-hidden="true"
              className={cn(
                "row-start-1 font-mono text-body-base text-fg-subtle sm:row-start-auto",
                "col-start-3 sm:col-start-auto",
                "transition-[color,transform] duration-(--duration-base) ease-(--ease-out-quart)",
                "group-hover/row:translate-x-1 group-hover/row:text-accent motion-reduce:translate-x-0",
              )}
            >
              →
            </span>
          </Link>
        </li>
      ))}

      {/* Cursor preview: every image mounted, the hovered one shown. */}
      {showPreview ? (
        <motion.div
          aria-hidden="true"
          style={{ x: springX, y: springY }}
          className="pointer-events-none absolute top-0 left-0 z-20 hidden lg:block"
        >
          <div
            className={cn(
              "relative -mt-28 ml-8 aspect-[16/10] w-72 overflow-hidden rounded-xl border border-border shadow-card",
              "transition-[opacity,transform] duration-300 ease-(--ease-out-quart)",
              active === null ? "scale-90 opacity-0" : "scale-100 opacity-100",
            )}
          >
            {entries.map((entry, index) => (
              <Image
                key={entry.slug}
                src={entry.image}
                alt=""
                fill
                sizes="18rem"
                className={cn(
                  "object-cover transition-opacity duration-300",
                  index === active ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
          </div>
        </motion.div>
      ) : null}
    </ul>
  );
}

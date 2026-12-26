"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type Discipline = { name: string; body: string };

/**
 * The five disciplines as a relay, not a card grid.
 *
 * The section's claim is that work passes from one discipline to the next
 * without the client having to carry it, so the layout draws exactly that: a
 * single track from brief to launch, one stage per discipline, and each stage
 * saying who it hands to. Hovering a stage lights the track up to it — the
 * baton has reached this point — which turns the claim into something the
 * reader can trace rather than take on trust.
 *
 * The hover state is decoration only; every word is visible without it. On
 * small screens the track turns vertical and runs down the left edge.
 */
export function DisciplineRelay({
  items,
  start = "Brief",
  end = "Live, and looked after",
}: {
  items: readonly Discipline[];
  start?: string;
  end?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const last = items.length - 1;

  const handoff = (index: number) =>
    index < last ? `Hands to ${items[index + 1]?.name}` : "Stays on after launch";

  return (
    <>
      {/* Desktop: a horizontal track, one column per discipline. */}
      <div className="mt-16 hidden lg:block" onMouseLeave={() => setActive(null)}>
        <div
          aria-hidden="true"
          className="mb-6 flex justify-between font-mono text-label tracking-wide text-fg-subtle uppercase"
        >
          <span>{start}</span>
          <span>{end}</span>
        </div>

        <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
          {/* The base track draws itself in once, left to right. */}
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left bg-border"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
          />
          {/* Finish node at the far end of the track. */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute -top-[5px] right-0 size-[11px] rounded-full border transition-colors duration-(--duration-base)",
              active === last ? "border-accent bg-accent" : "border-border bg-bg",
            )}
          />

          {items.map((item, index) => {
            const lit = active !== null && index <= active;
            const current = active === index;

            return (
              <li
                key={item.name}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  "relative flex flex-col pt-10 pr-8",
                  index > 0 && "border-l border-border pl-8",
                )}
              >
                {/* This stage's stretch of track, lit once the baton passes. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-0 h-px origin-left bg-accent",
                    "transition-transform duration-500 ease-(--ease-out-quart) motion-reduce:transition-none",
                    lit ? "scale-x-100" : "scale-x-0",
                  )}
                  style={{ transitionDelay: lit ? `${index * 70}ms` : "0ms" }}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -top-[5px] -left-[5px] size-[11px] rounded-full border transition-colors duration-(--duration-base)",
                    lit ? "border-accent bg-accent" : "border-border bg-bg",
                    index === 0 && "left-0",
                  )}
                  style={{ transitionDelay: lit ? `${index * 70}ms` : "0ms" }}
                />

                <span
                  aria-hidden="true"
                  className={cn(
                    "font-display text-display-md tabular-nums transition-colors duration-(--duration-base)",
                    lit ? "text-accent" : "text-fg-subtle/50",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3
                  className={cn(
                    "font-display text-heading-md mt-6 text-balance transition-colors duration-(--duration-fast)",
                    current ? "text-accent" : "text-fg",
                  )}
                >
                  {item.name}
                </h3>
                <p
                  className={cn(
                    "text-body-sm mt-3 transition-colors duration-(--duration-fast)",
                    current ? "text-fg" : "text-fg-muted",
                  )}
                >
                  {item.body}
                </p>

                <p
                  className={cn(
                    "mt-auto pt-8 font-mono text-label tracking-normal transition-colors duration-(--duration-fast)",
                    current ? "text-accent" : "text-fg-subtle",
                  )}
                >
                  <span aria-hidden="true">{index < last ? "→ " : "↺ "}</span>
                  {handoff(index)}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Phones and tablets: the same track, turned vertical. */}
      <ol className="relative mt-12 border-l border-border lg:hidden">
        {items.map((item, index) => (
          <li key={item.name} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[6px] size-[11px] rounded-full border border-accent bg-bg"
            />
            <span aria-hidden="true" className="font-mono text-label text-accent tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-heading-md mt-2 text-balance text-fg">
              {item.name}
            </h3>
            <p className="text-body-base mt-2 text-fg-muted">{item.body}</p>
            <p className="mt-3 font-mono text-label tracking-normal text-fg-subtle">
              <span aria-hidden="true">{index < last ? "→ " : "↺ "}</span>
              {handoff(index)}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { Reveal } from "@/components/motion/reveal";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export type SpotlightIndustry = {
  label: string;
  image: string;
  caption: string;
};

/**
 * Industries as a photo spotlight.
 *
 * Names run down the left as a quiet index; the active one — by hover, focus,
 * click or arrow key — fills a single large photograph on the right with its
 * name and a line on what we build there. Every photo is mounted up front and
 * crossfaded with opacity, so switching never waits on a network request.
 *
 * Below `lg` it becomes a plain card grid: photo, name, line. Hover-driven
 * reveals do not exist on a phone, so nothing is hidden there.
 */
export function IndustrySpotlight({
  heading,
  items,
}: {
  heading: string;
  items: readonly SpotlightIndustry[];
}) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const prefersReducedMotion = usePrefersReducedMotion();
  const total = String(items.length).padStart(2, "0");
  const current = items[active] ?? items[0];

  const focusTab = (index: number) => {
    const next = (index + items.length) % items.length;
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => focusTab(index + 1),
      ArrowRight: () => focusTab(index + 1),
      ArrowUp: () => focusTab(index - 1),
      ArrowLeft: () => focusTab(index - 1),
      Home: () => focusTab(0),
      End: () => focusTab(items.length - 1),
    };
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  if (!current) return null;

  return (
    <>
      {/* Phones and tablets: every industry as a photo card. */}
      <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:hidden">
        {items.map((item) => (
          <li key={item.label}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 640px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
            <h3 className="font-display text-heading-md mt-4 text-balance text-fg">
              {item.label}
            </h3>
            <p className="text-body-sm mt-1.5 text-fg-muted">{item.caption}</p>
          </li>
        ))}
      </ul>

      {/* Desktop: name index left, the active industry's photo right. */}
      <Reveal className="mt-16 hidden gap-14 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label={heading}
          className="flex flex-col border-t border-border"
        >
          {items.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.label}
                ref={(node) => {
                  tabsRef.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "group/ind relative flex items-center gap-5 border-b border-border py-3.5 text-left",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "text-label w-6 shrink-0 font-mono tabular-nums transition-colors duration-(--duration-fast)",
                    selected ? "text-accent" : "text-fg-subtle",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display text-heading-md flex-1 text-balance",
                    "transition-[color,transform] duration-(--duration-base) ease-(--ease-out-quart)",
                    selected
                      ? "translate-x-1.5 text-fg"
                      : "text-fg-subtle group-hover/ind:text-fg-muted",
                    "motion-reduce:translate-x-0",
                  )}
                >
                  {item.label}
                </span>
                {/* Arrow slides in on the active row: it points at the photo. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-body-sm text-accent",
                    "transition-[opacity,transform] duration-(--duration-base) ease-(--ease-out-quart)",
                    selected ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0",
                  )}
                >
                  →
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active}`}
          className={cn(
            "relative aspect-[4/3] self-start overflow-hidden rounded-2xl border border-border bg-surface",
            "lg:sticky lg:top-[calc(var(--spacing-header)+3rem)]",
          )}
        >
          {items.map((item, index) => (
            <Image
              key={item.image + index}
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 55vw, 1px"
              className={cn(
                "object-cover transition-[opacity,transform] duration-700 ease-(--ease-out-quart)",
                index === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                "motion-reduce:scale-100 motion-reduce:transition-opacity",
              )}
            />
          ))}

          {/* Legibility scrim for the caption, heavier at the foot. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-transparent"
          />

          <p className="absolute top-6 right-6 rounded-pill border border-border/70 bg-bg/70 px-3 py-1 font-mono text-label tabular-nums text-fg-subtle backdrop-blur-sm">
            <span className="text-accent">{String(active + 1).padStart(2, "0")}</span> /{" "}
            {total}
          </p>

          <div className="absolute inset-x-0 bottom-0 p-8 xl:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.25, 1, 0.5, 1] }}
              >
                <h3 className="font-display text-display-md text-balance text-fg">
                  {current.label}
                </h3>
                <p className="text-body-lg mt-3 max-w-xl text-fg-muted">{current.caption}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </>
  );
}

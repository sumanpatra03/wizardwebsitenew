"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import type { ServiceItem } from "@/constants/service-pages";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

import { SectionBackdrop } from "./section-backdrop";

/**
 * "Why choose us" — set as a spotlight rather than a grid.
 *
 * These five or six claims are an argument, not a reference list, so the
 * layout presents them one at a time: the claims run down the left as a
 * large typographic index, and whichever one is active — by hover, focus,
 * click or arrow key — is opened in a single panel on the right. That keeps
 * the reader on one idea at a time and gives each claim the room a card grid
 * would split five ways.
 *
 * It is a proper tab set (`tablist` / `tab` / `tabpanel`), so it works from
 * the keyboard: Up/Down or Left/Right move between claims, Home/End jump to
 * the ends. Below `lg` there is no room for two columns, and hiding content
 * behind taps on a phone is worse than scrolling, so every claim is simply
 * listed in full.
 */
export function ServiceWhy({
  heading,
  eyebrow = "Why Wizard",
  lead,
  items,
  backdrop,
  tone = "subtle",
}: {
  heading: string;
  /** Section kicker. Defaults to the services wording. */
  eyebrow?: string;
  lead?: string;
  items: readonly ServiceItem[];
  /** Photograph behind the section, in place of the blueprint grid. */
  backdrop?: string;
  tone?: "default" | "subtle";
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
    <Section
      tone={tone}
      backdrop={tone === "subtle" && !backdrop}
      className={cn(
        tone === "subtle" && "border-y border-border",
        backdrop && "relative overflow-hidden",
      )}
    >
      {backdrop ? <SectionBackdrop src={backdrop} tone={tone} /> : null}

      <Container>
        <SectionHeading eyebrow={eyebrow} title={heading} description={lead} />

        {/* Phones and tablets: every claim in full, nothing behind a tap. */}
        <ol className="mt-12 space-y-8 lg:hidden">
          {items.map((item, index) => (
            <li key={item.title} className="flex gap-5">
              <span
                aria-hidden="true"
                className="text-label pt-1.5 font-mono text-accent tabular-nums"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-heading-md text-balance text-fg">
                  {item.title}
                </h3>
                <p className="text-body-base mt-2 text-fg-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Desktop: claim index on the left, the active claim opened right. */}
        <Reveal className="mt-16 hidden gap-16 lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={heading}
            className="flex flex-col"
          >
            {items.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.title}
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
                    "group/claim flex items-baseline gap-6 py-3 text-left",
                    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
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
                      "font-display text-display-md text-balance",
                      "transition-[color,transform] duration-(--duration-base) ease-(--ease-out-quart)",
                      selected
                        ? "translate-x-2 text-fg"
                        : "text-fg-subtle/70 group-hover/claim:text-fg-muted",
                      "motion-reduce:translate-x-0",
                    )}
                  >
                    {item.title}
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
              "relative self-start overflow-hidden rounded-2xl border border-border",
              "bg-bg-elevated/80 p-10 backdrop-blur-sm lg:sticky",
              "lg:top-[calc(var(--spacing-header)+3rem)]",
            )}
          >
            {/* Progress rail: one segment per claim, the active one lit. */}
            <div aria-hidden="true" className="flex gap-1.5">
              {items.map((item, index) => (
                <span
                  key={item.title}
                  className={cn(
                    "h-0.5 flex-1 rounded-pill transition-colors duration-(--duration-base)",
                    index <= active ? "bg-accent" : "bg-border",
                  )}
                />
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
                className="mt-10"
              >
                <p className="font-mono text-label tabular-nums text-fg-subtle">
                  <span className="text-accent">
                    {String(active + 1).padStart(2, "0")}
                  </span>{" "}
                  / {total}
                </p>
                <h3 className="font-display text-display-md mt-6 text-balance text-fg">
                  {current.title}
                </h3>
                <p className="text-body-lg mt-5 text-fg-muted">{current.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

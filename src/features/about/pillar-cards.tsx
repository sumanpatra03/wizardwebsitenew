import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type Pillar = {
  /** Small kicker in the card's corner, e.g. "Mission". */
  label: string;
  /** Title in two parts: the second is set in the card's tint. */
  title: readonly [string, string];
  /** What the card opens to on hover — the full statement. */
  body: string;
  /** Corner tint of the card's gradient, and its accent stroke. */
  tint: string;
  mark: "mission" | "values" | "vision";
};

/**
 * Mission, Values and Vision as three tinted statement cards.
 *
 * Each card is a deep navy panel washing diagonally into its own tint, a
 * line mark top-left with one stroke picked out in that tint, and a two-part
 * title whose second half carries the colour. On hover (or keyboard focus)
 * the mark draws back and the title gives way to the full statement, so the
 * section reads first as three short claims and then, card by card, as the
 * detail behind each.
 *
 * Below `lg` there is no hover, so title and statement are both shown.
 */
export function PillarCards({ items }: { items: readonly Pillar[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.label}>
          <article
            tabIndex={0}
            aria-label={`${item.label}: ${item.title.join(" ")}`}
            style={
              {
                "--tint": item.tint,
                backgroundImage:
                  "linear-gradient(135deg, #0a1730 0%, #0a1730 30%, color-mix(in oklab, var(--tint) 92%, #0a1730) 100%)",
              } as CSSProperties
            }
            className={cn(
              "group/pillar relative flex h-full flex-col overflow-hidden rounded-2xl p-8 text-white sm:p-10",
              "lg:min-h-[30rem]",
              "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
            )}
          >
            <p className="absolute top-8 right-8 font-mono text-label tracking-normal text-white/60 uppercase sm:top-10 sm:right-10">
              {item.label}
            </p>

            {/* Mark: draws back on hover to make room for the statement. */}
            <div
              aria-hidden="true"
              className={cn(
                "size-28 origin-top-left transition-transform duration-500 ease-(--ease-out-quart) sm:size-32",
                "lg:group-hover/pillar:scale-[0.6] lg:group-focus-visible/pillar:scale-[0.6]",
                "motion-reduce:transition-none",
              )}
            >
              <PillarMark kind={item.mark} />
            </div>

            <div className="relative mt-12 lg:mt-auto">
              {/* Title — fades and lifts away on hover at desktop sizes. */}
              <h3
                className={cn(
                  "font-display text-display-md text-balance",
                  "transition-[opacity,transform] duration-300 ease-(--ease-out-quart)",
                  "lg:group-hover/pillar:-translate-y-3 lg:group-hover/pillar:opacity-0",
                  "lg:group-focus-visible/pillar:-translate-y-3 lg:group-focus-visible/pillar:opacity-0",
                )}
              >
                {item.title[0]} <span style={{ color: "var(--tint)" }}>{item.title[1]}</span>
              </h3>

              {/* Statement — in flow on small screens, swaps in on desktop. */}
              <p
                className={cn(
                  "text-body-base mt-5 text-white/85",
                  "lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:translate-y-3 lg:opacity-0",
                  "lg:transition-[opacity,transform] lg:duration-300 lg:ease-(--ease-out-quart)",
                  "lg:group-hover/pillar:translate-y-0 lg:group-hover/pillar:opacity-100 lg:group-hover/pillar:delay-100",
                  "lg:group-focus-visible/pillar:translate-y-0 lg:group-focus-visible/pillar:opacity-100",
                )}
              >
                {item.body}
              </p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

/**
 * Line marks, drawn for Wizard: white strokes with one picked out in the
 * card's tint. Kept geometric and blunt so they read as a set.
 */
function PillarMark({ kind }: { kind: Pillar["mark"] }) {
  const stroke = { fill: "none", strokeWidth: 7, strokeLinecap: "round" as const };
  const marks: Record<Pillar["mark"], ReactNode> = {
    // Mission — "simple": tangled lengths resolving into one clean line.
    mission: (
      <>
        <path d="M14 22h44" stroke="white" {...stroke} />
        <path d="M14 44h72" stroke="white" {...stroke} />
        <path d="M14 66h30" stroke="white" {...stroke} />
        <path d="M14 88h92" stroke="var(--tint)" {...stroke} />
      </>
    ),
    // Values — "do the right thing": a tick set in a square frame.
    values: (
      <>
        <rect x="12" y="12" width="96" height="96" rx="20" stroke="white" {...stroke} />
        <path d="M36 62l16 16 32-36" stroke="var(--tint)" {...stroke} strokeLinejoin="round" />
      </>
    ),
    // Vision — "a partner": two circles meeting, one of them ours.
    vision: (
      <>
        <circle cx="44" cy="60" r="32" stroke="white" {...stroke} />
        <circle cx="76" cy="60" r="32" stroke="var(--tint)" {...stroke} />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 120 120" className="size-full">
      {marks[kind]}
    </svg>
  );
}

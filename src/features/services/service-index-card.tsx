"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Services card — the photograph swipes off to reveal the card beneath.
 *
 * Two interaction models, because a pointer and a finger cannot share one.
 *
 * From 560px up the whole card is a link and the reveal is CSS hover: the
 * photograph fills the frame, and on hover it slides clear to expose a solid
 * face — ink or white, alternating down the grid — carrying the paragraph,
 * the capability pills and the CTA.
 *
 * Below that the card is not a link at all. A tap opens it, a second tap
 * closes it, and only the Explore control navigates. Hover does not exist on
 * a touch screen, and a card that is both the toggle and the link means every
 * attempt to read one navigates away from it instead.
 *
 * Two layouts, one column. Header, photograph and reveal are siblings in a
 * flex column: on small screens the photograph is a flow item that takes
 * whatever is left under the header, and on wide ones it leaves the flow to
 * cover the whole frame while the reveal takes the slack instead. Pinning the
 * photograph to a fixed fraction of the height was the alternative, and it
 * leaves a band of bare card between the tagline and the image whose size
 * depends on how many lines the title happened to wrap to.
 */

/** Card ground on the ink face, and the type colour on the light one. */
const INK = "#06021C";

/** The swipe out — long, decelerating, so the photograph settles. */
const SWIPE_OUT = [
  "group-hover/card:duration-[560ms]",
  "group-hover/card:ease-[cubic-bezier(0.22,1,0.36,1)]",
  "group-data-[open=true]/card:duration-[560ms]",
  "group-data-[open=true]/card:ease-[cubic-bezier(0.22,1,0.36,1)]",
];
/** And back. `ease-in` at a shorter duration is what makes it read as brisk. */
const SWIPE_BACK = "duration-[380ms] ease-in";

type ServiceIndexCardProps = {
  href: string;
  /**
   * Position in the grid. Sets the catalogue number when no `eyebrow` is
   * given, and on every card decides which face is underneath and which way
   * the photograph leaves.
   */
  index: number;
  /**
   * Kicker above the title, in place of the catalogue number.
   *
   * The two occupy the same slot and are set identically. The services index
   * has no category in its data and numbers its nine; the home page has
   * carried a discipline label on these cards all along, and that label is
   * content, so it is what shows there.
   */
  eyebrow?: string;
  title: string;
  /** Two lines under the title, always visible. */
  tagline: string;
  /**
   * The paragraph that fills the middle of the revealed card.
   *
   * Optional, but a card without one is mostly empty once the photograph has
   * gone: the header sits at the top, the pills at the foot, and the space
   * between them is the largest thing on the card.
   */
  body?: string;
  /** Capability pills, uncovered by the swipe. */
  tags: readonly string[];
  /**
   * Optional: a card with no photograph falls back to the face beneath,
   * which is why that face is a designed one rather than a flat fill.
   */
  image?: string;
  /** `object-position` for a frame whose subject is off-centre. */
  imagePosition?: string;
  /**
   * Column widths this card renders into, for the image optimiser.
   *
   * The default describes the four-column grid the home page runs. A caller
   * on a different grid has to say so: left at 25vw in a three-column layout,
   * Next requests a file a third narrower than the slot and the browser
   * upscales it.
   */
  sizes?: string;
};

export function ServiceIndexCard({
  href,
  index,
  eyebrow,
  title,
  tagline,
  body,
  tags,
  image,
  imagePosition,
  sizes = "(min-width: 1200px) 25vw, (min-width: 900px) 33vw, (min-width: 560px) 50vw, 92vw",
}: ServiceIndexCardProps) {
  // Even cards keep the ink face and send the photograph left; odd cards take
  // the white face and send it right.
  const dark = index % 2 === 0;

  // Small screens only. Above 560px the toggle is not rendered, so this stays
  // false and the card is driven entirely by hover.
  const [open, setOpen] = useState(false);

  return (
    <article
      data-open={open}
      className={cn(
        "group/card relative isolate block overflow-hidden",
        // The frame the design is drawn to — with a floor under it, because
        // in a four-column grid the ratio alone yields a card too short for
        // a two-line title, a two-line tagline and four pills at once.
        "aspect-[37/47] min-h-[25rem]",
        // Square corners, per the brief.
        "rounded-none",
        "transition-colors duration-300",
        !dark && [
          "bg-[#dadde1]",
          "group-hover/card:bg-[#9ba3aa]",
          "group-focus-within/card:bg-[#9ba3aa]",
          "group-data-[open=true]/card:bg-[#9ba3aa]",
        ],
      )}
      style={dark ? { backgroundColor: INK } : undefined}
    >
      {/* The column. Inert as a whole, so a tap or click reaches the control
          underneath — only the Explore link takes one back. */}
      <span className="pointer-events-none absolute inset-0 flex flex-col">
        {/* Header. Sits on the solid face on small screens and over the
            photograph on wide ones, which is why its colour differs. */}
        <span className="relative z-20 block p-6 pb-4">
          <span
            className="text-accent block text-[13px] font-bold uppercase tracking-[0.08em]"
          >
            {eyebrow ?? String(index + 1).padStart(2, "0")}
          </span>

          {/* On the white face the type is dark on small screens, where it
              sits on that face from the start, and white on wide ones, where
              it starts over the photograph and flips as the frame clears. */}
          <span
            className={cn(
              "mt-2 line-clamp-2 block text-[22px] font-bold leading-[1.25]",
              "transition-colors delay-150 duration-200",
              dark
                ? "text-white"
                : [
                    "text-[#06021C]",
                    "min-[560px]:text-white",
                    "min-[560px]:group-hover/card:text-[#06021C]",
                    "min-[560px]:group-focus-within/card:text-[#06021C]",
                  ],
              "motion-reduce:transition-none",
            )}
          >
            {title}
          </span>

          {/* Wraps rather than truncating. At four columns every one of these
              summaries is wider than the card, so a single clamped line ends
              in an ellipsis on all of them and the card says nothing. */}
          <span
            className={cn(
              "mt-2 line-clamp-2 block text-[15px] leading-[1.45]",
              "transition-colors delay-150 duration-200",
              dark
                ? "text-[#cfcfd8]"
                : [
                    "text-[#4a4a58]",
                    "min-[560px]:text-[#cfcfd8]",
                    "min-[560px]:group-hover/card:text-[#4a4a58]",
                    "min-[560px]:group-focus-within/card:text-[#4a4a58]",
                  ],
              "motion-reduce:transition-none",
            )}
          >
            {tagline}
          </span>
        </span>

        {/* Everything below the header.

            On small screens this is a bounded box: it takes the rest of the
            column, and both the photograph and the reveal fill it exactly.
            That boundary is the point — a reveal panel anchored to the foot
            of the card instead grows upward as its paragraph gets longer,
            and on the longer services it climbs straight through the title.

            From 560px up it stops being a box at all (`static`), which lets
            the photograph inside resolve against the card and cover the whole
            frame, and lets the reveal take the column's slack as flow. */}
        <span
          className={cn(
            "relative z-0 block min-h-0 flex-1 overflow-hidden",
            "min-[560px]:static min-[560px]:flex min-[560px]:flex-col",
            "min-[560px]:overflow-visible",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 z-0 block transition-transform",
              SWIPE_BACK,
              ...SWIPE_OUT,
              dark
                ? [
                    "group-hover/card:-translate-x-full",
                    "group-focus-within/card:-translate-x-full",
                    "group-data-[open=true]/card:-translate-x-full",
                  ]
                : [
                    "group-hover/card:translate-x-full",
                    "group-focus-within/card:translate-x-full",
                    "group-data-[open=true]/card:translate-x-full",
                  ],
              "motion-reduce:transition-none",
            )}
          >
            {image ? (
              <Image
                src={image}
                // Decorative: the title beside it already names the service.
                alt=""
                fill
                style={
                  imagePosition ? { objectPosition: imagePosition } : undefined
                }
                sizes={sizes}
                className="object-cover"
              />
            ) : (
              <span className="absolute inset-0 block bg-[linear-gradient(160deg,#181441_0%,#06021C_100%)]" />
            )}

            {/* Only needed where the header sits over the photograph, which
                is the wide layout. Darkens both ends rather than just the
                foot: the two ramps meet around the middle, the one part of
                the image nothing is set over. */}
            <span
              className="absolute inset-0 hidden min-[560px]:block"
              style={{
                backgroundImage: [
                  "linear-gradient(to bottom, rgb(6 2 28 / 0.92) 0%, rgb(6 2 28 / 0.6) 22%, transparent 52%)",
                  "linear-gradient(to top, rgb(6 2 28 / 0.9) 0%, transparent 45%)",
                ].join(", "),
              }}
            />
          </span>

          {/* The reveal. Fills this region exactly on small screens, so it
              can never reach the header; takes the column's slack on wide
              ones, where the region is no longer a box. */}
          <span
            className={cn(
              "absolute inset-0 z-20 flex translate-y-[10px] flex-col",
              "px-6 pb-6 pt-5 opacity-0",
              "min-[560px]:relative min-[560px]:inset-auto min-[560px]:flex-1",
              "transition-all duration-[180ms] ease-in",
              "group-hover/card:translate-y-0 group-hover/card:opacity-100",
              "group-focus-within/card:translate-y-0",
              "group-focus-within/card:opacity-100",
              "group-data-[open=true]/card:translate-y-0",
              "group-data-[open=true]/card:opacity-100",
              "group-hover/card:delay-200 group-hover/card:duration-300",
              "group-hover/card:ease-out",
              "group-data-[open=true]/card:delay-200",
              "group-data-[open=true]/card:duration-300",
              "group-data-[open=true]/card:ease-out",
              "motion-reduce:transition-none",
            )}
          >
            {/* Takes whatever height is left over and clips rather than pushing
                the pills off the foot of a short card. `min-h-0` is what lets a
                flex child shrink below its content at all. */}
            <span className="min-h-0 flex-1 overflow-hidden">
              <span
                className={cn(
                  "line-clamp-6 block text-[14px] leading-[1.55]",
                  dark ? "text-[#cfcfd8]" : "text-[#4a4a58]",
                )}
              >
                {body}
              </span>
            </span>

            <span className="flex flex-wrap gap-1.5 pt-6">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className={cn(
                    "rounded-full border px-3 py-1.5",
                    "text-[14px] font-semibold leading-tight",
                    dark
                      ? "border-white/35 text-white"
                      : "border-[#06021C]/25 text-[#06021C]",
                  )}
                >
                  {tag}
                </span>
              ))}
            </span>

            {/* The one live thing inside an otherwise inert layer. On a phone it
                is the only way out of the card; under a pointer it duplicates
                the stretched link, which costs nothing. */}
            <Link
              href={href}
              className={cn(
                "group/cta mt-4 flex w-fit items-center gap-1",
                "text-[15px] font-bold",
                dark ? "text-white" : "text-[#06021C]",
                // Live only once the panel it sits in is actually showing. At
                // rest the panel is transparent but still laid out, and a link
                // at `opacity-0` is as clickable as any other — on a phone that
                // is a tap landing on nothing visible and navigating away.
                "pointer-events-none",
                "group-hover/card:pointer-events-auto",
                "group-focus-within/card:pointer-events-auto",
                "group-data-[open=true]/card:pointer-events-auto",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                "focus-visible:outline-ring",
              )}
            >
              Explore service
              <ChevronRight
                aria-hidden="true"
                className={cn(
                  "size-4 transition-transform duration-200 ease-out",
                  "group-hover/cta:translate-x-[3px]",
                  "motion-reduce:translate-none",
                )}
              />
            </Link>
          </span>
        </span>
      </span>

      {/* Wide screens: the whole card navigates, and hovering it is what
          opens the reveal. */}
      <Link
        href={href}
        className={cn(
          "absolute inset-0 z-10 hidden min-[560px]:block",
          "focus-visible:outline-2 focus-visible:-outline-offset-2",
          "focus-visible:outline-ring",
        )}
      >
        <span className="sr-only">{title}</span>
      </Link>

      {/* Small screens: the whole card is a toggle instead. Navigation is the
          Explore control's job alone. */}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        className={cn(
          "absolute inset-0 z-10 min-[560px]:hidden",
          "focus-visible:outline-2 focus-visible:-outline-offset-2",
          "focus-visible:outline-ring",
        )}
      >
        <span className="sr-only">
          {open ? `Hide details for ${title}` : `Show details for ${title}`}
        </span>
      </button>
    </article>
  );
}

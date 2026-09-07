import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Services index card — blur-and-reveal on hover.
 *
 * At rest the card is its photograph, with the number, title and tagline
 * legible over a bottom gradient. On hover the photograph blurs behind a
 * near-black scrim and a panel of capability tags rises from the bottom
 * edge. The header never moves: it belongs to the idle layer, which sits
 * above the scrim and stays put throughout, so the eye keeps its place while
 * everything behind it changes.
 *
 * Enter and leave are deliberately asymmetric — 280/300ms ease-out in,
 * 180/200ms ease-in out. Reveals that leave as slowly as they arrive feel
 * like the card is reluctant to let go when the pointer sweeps across a grid
 * of nine. The base classes carry the leave timing and the `group-hover`
 * classes the enter timing, which is how CSS resolves it: the rules in force
 * during a transition are the ones on the state being moved *to*.
 */

/** Scrim and page ground. */
const INK = "#06021C";
/** The number above each title. */
const ACCENT = "#8b8bf5";
/** Tagline grey. */
const BODY = "#cfcfd8";

type ServiceIndexCardProps = {
  href: string;
  /** Position in the grid; rendered as a zero-padded catalogue number. */
  index: number;
  title: string;
  /** One line under the title, always visible. */
  tagline: string;
  /** Three capability pills, revealed on hover. */
  tags: readonly string[];
  image: string;
  /** `object-position` for a frame whose subject is off-centre. */
  imagePosition?: string;
};

export function ServiceIndexCard({
  href,
  index,
  title,
  tagline,
  tags,
  image,
  imagePosition,
}: ServiceIndexCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group/card relative isolate block aspect-[37/47] overflow-hidden",
        // Square corners, per the brief.
        "rounded-none",
        // Sits under the photograph, so a card whose image is still loading
        // — or missing entirely — reads as designed rather than as a hole.
        "bg-[linear-gradient(160deg,#181441_0%,#06021C_100%)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "focus-visible:outline-ring",
      )}
    >
      <Image
        src={image}
        // Decorative: the title over it already names the service.
        alt=""
        fill
        style={imagePosition ? { objectPosition: imagePosition } : undefined}
        sizes="(min-width: 900px) 33vw, (min-width: 560px) 50vw, 92vw"
        className={cn(
          "object-cover",
          // A blur samples past the element's edge, so an unscaled image
          // feathers to transparent along all four sides and the card's
          // corners go pale. The 6% overscale keeps opaque pixels under the
          // whole frame; at 16px of blur it is not visible as a zoom.
          "transition-[filter,transform] duration-200 ease-in delay-[80ms]",
          "group-hover/card:scale-[1.06] group-hover/card:blur-[16px]",
          "group-focus-within/card:scale-[1.06]",
          "group-focus-within/card:blur-[16px]",
          "group-hover/card:delay-0 group-hover/card:duration-[280ms]",
          "group-hover/card:ease-out",
          "motion-reduce:transition-none",
        )}
      />

      {/* Always on, and darkening both ends rather than just the foot.
          The header is pinned to the top of the card, so a gradient that
          only rises from the bottom leaves the number, title and tagline
          sitting on bare photograph — and these nine range from a near-black
          circuit board to a white-walled office and a bright screenshot, so
          on roughly half of them white type on the raw frame is unreadable.
          The two ramps meet around the middle, which is the one part of the
          image nothing is set over. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 block"
        style={{
          backgroundImage: [
            `linear-gradient(to bottom, rgb(6 2 28 / 0.92) 0%, rgb(6 2 28 / 0.6) 22%, transparent 52%)`,
            `linear-gradient(to top, rgb(6 2 28 / 0.9) 0%, transparent 45%)`,
          ].join(", "),
        }}
      />

      {/* The hover scrim, paired with the blur on the same curve. */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 block opacity-0",
          "transition-opacity duration-200 ease-in delay-[80ms]",
          "group-hover/card:opacity-[0.82]",
          "group-focus-within/card:opacity-[0.82]",
          "group-hover/card:delay-0 group-hover/card:duration-[280ms]",
          "group-hover/card:ease-out",
          "motion-reduce:transition-none",
        )}
        style={{ backgroundColor: INK }}
      />

      {/* Idle layer. Above the scrim, and never animated — the one thing on
          the card that is identical in both states. */}
      <span className="absolute inset-x-0 top-0 block p-6">
        <span
          className="block text-[13px] font-bold tracking-[0.08em]"
          style={{ color: ACCENT }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="mt-2 line-clamp-2 block text-[21px] font-bold leading-[1.25] text-white">
          {title}
        </span>

        <span
          className="mt-2 block truncate text-[14px] leading-[1.45]"
          style={{ color: BODY }}
        >
          {tagline}
        </span>
      </span>

      {/* The reveal. Starts ~100ms behind the scrim on the way in so the
          card has already darkened before the panel arrives, and leads on
          the way out so it is gone before the photograph sharpens. */}
      <span
        className={cn(
          "absolute inset-x-0 bottom-0 block translate-y-[10px] p-6 opacity-0",
          "transition-all duration-[180ms] ease-in",
          "group-hover/card:translate-y-0 group-hover/card:opacity-100",
          "group-focus-within/card:translate-y-0",
          "group-focus-within/card:opacity-100",
          "group-hover/card:delay-100 group-hover/card:duration-300",
          "group-hover/card:ease-out",
          // Touch has no hover state, so the tags would be unreachable on a
          // phone. Shown at rest there instead — over the bottom gradient,
          // which is always on, so they stay legible without the scrim.
          "[@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100",
          "motion-reduce:transition-none",
        )}
      >
        <span className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "rounded-full border border-white/35 px-3 py-1.5",
                "text-[12px] font-bold leading-none text-white",
              )}
            >
              {tag}
            </span>
          ))}
        </span>

        <span className="group/cta mt-5 flex items-center gap-1 text-[14px] font-bold text-white">
          Explore service
          <ChevronRight
            aria-hidden="true"
            className={cn(
              "size-4 transition-transform duration-200 ease-out",
              "group-hover/cta:translate-x-[3px]",
              "motion-reduce:translate-none",
            )}
          />
        </span>
      </span>
    </Link>
  );
}

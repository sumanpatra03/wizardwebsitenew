import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import type { ServiceItem } from "@/constants/service-pages";
import { cn } from "@/lib/utils";

/**
 * The list of things a service (or product) actually delivers, set as an
 * editorial index rather than a grid of cards.
 *
 * Why not cards: these lists run to ten entries, and ten identical boxes in a
 * three-column grid give every item the same weight, leave an orphan on the
 * last row, and take four screens to read. A ruled list reads top to bottom
 * like a table of contents — title and description side by side, so the eye
 * can scan the titles alone — in about half the height.
 *
 * From `lg` the heading sits in its own column and stays pinned while the
 * list scrolls past it, so the section never loses its label. The rows are
 * not links, so they carry no arrow or pointer; the hover state is only a
 * reading aid that marks the row under the cursor.
 */
export function ServiceOfferings({
  heading,
  eyebrow = "What we offer",
  lead,
  items,
  countLabel = ["capability", "capabilities"],
  tone = "default",
}: {
  heading: string;
  /** Section kicker. Defaults to the services wording. */
  eyebrow?: string;
  lead?: string;
  items: readonly ServiceItem[];
  /** Singular and plural noun for the count under the heading. */
  countLabel?: readonly [string, string];
  tone?: "default" | "subtle";
}) {
  return (
    <Section
      tone={tone}
      backdrop={tone === "subtle"}
      className={tone === "subtle" ? "border-y border-border" : undefined}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--spacing-header)+3rem)] lg:self-start">
            <SectionHeading eyebrow={eyebrow} title={heading} description={lead} />
            <p className="text-label mt-8 uppercase text-fg-subtle">
              {items.length} {items.length === 1 ? countLabel[0] : countLabel[1]}
            </p>
          </div>

          <Stagger stagger={0.04} className="border-t border-border">
            {items.map((item, index) => (
              <StaggerItem
                key={item.title}
                className={cn(
                  "group/row relative border-b border-border",
                  "grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[3rem_minmax(0,2fr)_minmax(0,3fr)] sm:py-7",
                  "transition-colors duration-(--duration-fast)",
                  "hover:bg-surface/60",
                )}
              >
                {/* Accent rule that draws in along the row's left edge. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-0 bottom-0 left-0 w-0.5 origin-top scale-y-0 bg-accent",
                    "transition-transform duration-(--duration-fast) ease-(--ease-out-quart)",
                    "group-hover/row:scale-y-100",
                  )}
                />

                <span
                  aria-hidden="true"
                  className={cn(
                    "text-label pt-1 font-mono text-fg-subtle tabular-nums sm:pl-4",
                    "transition-colors duration-(--duration-fast)",
                    "group-hover/row:text-accent",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3
                  className={cn(
                    "font-display text-heading-sm text-balance text-fg",
                    "transition-[color,transform] duration-(--duration-fast) ease-(--ease-out-quart)",
                    "group-hover/row:translate-x-1 group-hover/row:text-accent",
                    "motion-reduce:group-hover/row:translate-x-0",
                  )}
                >
                  {item.title}
                </h3>

                <p className="text-body-sm text-fg-muted sm:pr-4">{item.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}

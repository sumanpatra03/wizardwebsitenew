import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { getIndustryVisual } from "@/constants/industry-visuals";
import { cn } from "@/lib/utils";

import { IndustrySpotlight, type SpotlightIndustry } from "./industry-spotlight";

/**
 * Industries served.
 *
 * When every label is a recognised industry it is shown as a photo spotlight
 * (see `IndustrySpotlight`). The same section is also used for lists that are
 * not industries at all — the authoring tools on the e-learning page — and
 * those have no photograph to show, so any list with an unmatched label falls
 * back to the wrapped row of pills.
 */
export function ServiceIndustries({
  heading,
  items,
  note,
  tone = "default",
}: {
  heading: string;
  items: readonly string[];
  note: string;
  tone?: "default" | "subtle";
}) {
  const visuals = items.map((label) => ({ label, visual: getIndustryVisual(label) }));
  const spotlight: SpotlightIndustry[] | null = visuals.every(({ visual }) => visual)
    ? visuals.map(({ label, visual }) => ({
        label,
        image: visual!.image,
        caption: visual!.caption,
      }))
    : null;

  return (
    <Section
      tone={tone}
      backdrop={tone === "subtle"}
      className={tone === "subtle" ? "border-y border-border" : undefined}
    >
      <Container>
        <SectionHeading eyebrow="Who we build for" title={heading} />

        {spotlight ? (
          <IndustrySpotlight heading={heading} items={spotlight} />
        ) : (
          <Stagger as="ul" stagger={0.03} className="mt-12 flex flex-wrap gap-3">
            {items.map((item) => (
              <StaggerItem key={item} as="li">
                <span
                  className={cn(
                    "text-body-sm block rounded-pill border border-border",
                    "bg-surface px-5 py-2.5 text-fg-muted",
                    "transition-[color,border-color,transform]",
                    "duration-(--duration-fast) ease-(--ease-out-quart)",
                    "hover:-translate-y-0.5 hover:border-accent/45 hover:text-fg",
                    "motion-reduce:hover:translate-y-0",
                  )}
                >
                  {item}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        )}

        <Reveal delay={0.12}>
          <p className="font-display text-heading-md mt-10 max-w-2xl text-balance text-accent">
            {note}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

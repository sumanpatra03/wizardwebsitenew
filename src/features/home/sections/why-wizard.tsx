import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { GridBeams } from "@/components/motion/grid-beams";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { MaskReveal } from "@/components/motion/text-reveal";
import {
  DIFFERENTIATORS,
  PARTNERSHIP_PROMISES,
  WHY_WIZARD_INTRO,
} from "@/constants/differentiators";
import { cn } from "@/lib/utils";

import { WhyWizardCollage, WhyWizardManifesto } from "./why-wizard-parts";

/**
 * Why Wizard.
 *
 * Laid out as a short magazine spread in three beats, each in a different
 * register so the section reads as an argument rather than a feature dump:
 *
 *  1. The claim — headline on the left, an overlapping photo collage on the
 *     right showing the work as it happens (plan, build, partner).
 *  2. The reasons — the four "Because…" lines as one large paragraph that
 *     lights up sentence by sentence as it is scrolled through.
 *  3. The proof — the nine attributes as a ruled spec sheet: numbered,
 *     hairline-divided, no icon tiles, so it reads like a datasheet.
 */
export function WhyWizard() {
  return (
    <Section tone="subtle" className="border-y border-border">
      {/* This section paints its own background, so the fixed PageBackdrop
          cannot show through — it carries its own grid and beams instead.
          Both live in one masked wrapper so they fade out together. */}
      <div
        aria-hidden="true"
        className="mask-fade-y pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="bg-grid absolute inset-0 opacity-50" />
        <GridBeams variant="ambient" />
      </div>

      <Container className="relative">
        {/* 1 — The claim. */}
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-label mb-6 uppercase text-accent">Why Wizard</p>
            </Reveal>

            <MaskReveal
              as="h2"
              lines={["Because Growth", "Doesn't Happen", "by Accident."]}
              className="text-display-lg text-fg"
            />

            <Reveal delay={0.2}>
              <p className="text-body-lg mt-7 max-w-md text-fg-muted">
                {WHY_WIZARD_INTRO}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <WhyWizardCollage />
          </Reveal>
        </div>

        {/* 2 — The reasons. */}
        <div className="mt-24 grid gap-6 border-t border-border pt-12 lg:mt-32 lg:grid-cols-12 lg:gap-12">
          <p className="font-mono text-label tracking-normal text-fg-subtle lg:col-span-3">
            Why clients stay
          </p>
          <div className="lg:col-span-9">
            <WhyWizardManifesto lines={PARTNERSHIP_PROMISES} />
          </div>
        </div>

        {/* 3 — The proof. */}
        <div className="mt-24 lg:mt-32">
          <div className="flex items-baseline justify-between gap-6">
            <h3 className="font-display text-heading-lg text-fg">
              What that looks like in practice
            </h3>
            <p
              aria-hidden="true"
              className="hidden font-mono text-label tracking-normal text-fg-subtle sm:block"
            >
              {String(DIFFERENTIATORS.length).padStart(2, "0")} commitments
            </p>
          </div>

          <Stagger
            as="ul"
            stagger={0.05}
            className="mt-8 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3"
          >
            {DIFFERENTIATORS.map((item, index) => (
              <StaggerItem
                key={item.title}
                as="li"
                className={cn(
                  "group/spec relative border-r border-b border-border p-7",
                  "transition-colors duration-(--duration-fast) hover:bg-bg/60",
                )}
              >
                {/* Accent rule that draws across the top of the cell on hover. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-accent",
                    "transition-transform duration-(--duration-base) ease-(--ease-out-quart)",
                    "group-hover/spec:scale-x-100 motion-reduce:transition-none",
                  )}
                />
                <span
                  aria-hidden="true"
                  className="font-mono text-label text-fg-subtle tabular-nums transition-colors group-hover/spec:text-accent"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="font-display text-heading-sm mt-5 text-fg">{item.title}</h4>
                <p className="text-body-sm mt-2 text-fg-muted">{item.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}

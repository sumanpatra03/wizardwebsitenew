import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SECTION_COPY } from "@/constants/home";
import { serviceHref } from "@/constants/service-pages";
import { SERVICES } from "@/constants/services";
import { ServiceIndexCard } from "@/features/services/service-index-card";
import { findPublicImage } from "@/lib/public-image";
import { cn } from "@/lib/utils";

/**
 * Services on the home page.
 *
 * The same card as the services index — see `ServiceIndexCard`. Two grids
 * that behave differently for the same seven or nine services teach the
 * visitor two interaction models for one idea, and the home page is where
 * they meet it first, so the index is the one that has to match.
 *
 * The flip cards this replaced needed a fixed height and a swipe rail on
 * small screens, because a flip has to reserve the taller of its two faces.
 * This card reveals in place inside a fixed 37:47 frame, so neither is
 * needed and the grid is the same one the index page runs.
 */
export function ServicesGrid() {
  return (
    <Section tone="subtle" className="border-y border-border">
      <Container>
        <SectionHeading
          eyebrow={SECTION_COPY.services.eyebrow}
          title={SECTION_COPY.services.title}
        />

        {/* A swipe rail below 560px, a grid above it.

            Nine cards end to end in a single column is a very long scroll
            past the same shape nine times, and the card is tall. At 82vw
            the next one stays part-visible, which is what tells a reader
            the row moves sideways without needing arrows or dots.

            Every rail property has to be unwound explicitly at the
            breakpoint: `grid-cols` on a flex container does nothing. */}
        <Stagger
          stagger={0.06}
          className={cn(
            "mt-14",
            // Rail. Bleeds to the viewport edges and puts the gutter back
            // as padding, so the first card lines up with the heading above
            // while the rail itself runs the full width.
            "no-scrollbar -mx-gutter px-gutter flex snap-x snap-mandatory",
            // Wider on the rail than in the grid: an ink card against a
            // near-black page has no edge of its own, so the gap is the
            // only thing saying where one card stops and the next starts.
            "gap-6 overflow-x-auto pb-2 min-[560px]:gap-4",
            // Grid from 560px up.
            "min-[560px]:mx-0 min-[560px]:grid min-[560px]:grid-cols-2",
            "min-[560px]:overflow-visible min-[560px]:px-0 min-[560px]:pb-0",
            "min-[900px]:grid-cols-3 min-[1200px]:grid-cols-4",
          )}
        >
          {SERVICES.map((service, index) => (
            <StaggerItem
              key={service.slug}
              className={cn(
                "w-[82vw] max-w-sm shrink-0 snap-center",
                "min-[560px]:w-auto min-[560px]:max-w-none",
                "min-[560px]:shrink min-[560px]:snap-align-none",
              )}
            >
              <ServiceIndexCard
                href={serviceHref(service.slug)}
                index={index}
                // The discipline label these cards have always carried. It
                // takes the slot the index page gives its catalogue number.
                eyebrow={service.category}
                title={service.title}
                tagline={`${service.description}.`}
                tags={service.capabilities}
                // `service.image` takes priority; otherwise fall back to the
                // slug-based drop-in convention in `public/services/`.
                image={service.image ?? findPublicImage("services", service.slug)}
                imagePosition={service.imagePosition}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

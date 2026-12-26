import { ArrowRight } from "lucide-react";
import Link from "next/link";

// import { CardsSection } from "@/components/cards/cards-section"; // "Where we have gone deepest" (commented out)
import { ClientWall } from "@/components/common/client-wall";
import { JsonLd } from "@/components/common/json-ld";

import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { CLIENTS_COPY, COMPETENCIES } from "@/constants/company";
import {
  // INDUSTRIES, // "Where we have gone deepest" (commented out)
  INDUSTRIES_PAGE,
  SECTORS,
} from "@/constants/industries";
import { getIndustryVisual } from "@/constants/industry-visuals";

import { CtaBand } from "@/features/home/sections/cta-band";
import { DisciplineRelay } from "@/features/industries/discipline-relay";
import { IndustryMosaic } from "@/features/industries/industry-mosaic";
import {
  IndustrySpotlight,
  type SpotlightIndustry,
} from "@/features/services/industry-spotlight";
import { breadcrumbJsonLd } from "@/lib/jsonld";
// import { findPublicImage } from "@/lib/public-image"; // "Where we have gone deepest" (commented out)
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
// import type { HoverCardItem } from "@/types/content"; // "Where we have gone deepest" (commented out)

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Industries" },
] as const;

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "Thirteen sectors served — manufacturing, healthcare, FMCG, hospitality, education, retail, finance, government, logistics and more, with domain specialists on every engagement.",
  path: "/industries",
});

export default function IndustriesPage() {
  /*
   * Resolve each sector's photograph the same way the home section does:
   * a file in `public/cards/` named after the card id replaces the generated
   * artwork. Doing it here rather than rendering `<Industries>` keeps the
   * panels' imagery without also nesting that component's own `<Section>`,
   * `<Container>` and heading inside this one — which would double the section
   * padding, double the gutter, and print two headings above the same row.
   */
  // const deepDive: HoverCardItem[] = INDUSTRIES.map((card) => {
  //   const image = findPublicImage("cards", card.id);
  //   return image ? { ...card, image } : card;
  // });


  /* Every sector paired with its photograph for the spotlight below. */
  const sectors: SpotlightIndustry[] = SECTORS.map((sector) => ({
    label: sector.name,
    image: getIndustryVisual(sector.name)?.image ?? "",
    caption: sector.body,
  })).filter((sector) => sector.image);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(CRUMBS)} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow={INDUSTRIES_PAGE.eyebrow}
        titleLines={INDUSTRIES_PAGE.titleLines}
        lead={INDUSTRIES_PAGE.lead}
        aside={<IndustryMosaic />}
      >
        <p className="text-body-lg max-w-3xl text-fg-muted">
          {INDUSTRIES_PAGE.body}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href="/contact">
              Talk to a domain specialist
              <ArrowRight
                aria-hidden="true"
                className={cn(
                  "size-4 transition-transform duration-(--duration-fast)",
                  "group-hover:translate-x-1 motion-reduce:translate-none",
                )}
              />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/projects">See the work</Link>
          </Button>
        </div>
      </PageHero>

      {/*
       * Industries We Serve.
       *
       * The published version is a grid of bare labels. Here each sector gets
       * a photograph and a line on what we actually build for it, set as the
       * same spotlight the service pages use — a name on its own tells a
       * reader nothing they did not already know about themselves.
       */}
      <Section tone="subtle" backdrop className="border-y border-border">
        <Container>
          <SectionHeading
            eyebrow={INDUSTRIES_PAGE.sectors.eyebrow}
            title={INDUSTRIES_PAGE.sectors.title}
            description={INDUSTRIES_PAGE.sectors.description}
          />

          <IndustrySpotlight
            heading={INDUSTRIES_PAGE.sectors.title}
            items={sectors}
          />
        </Container>
      </Section>

      {/* "Where we have gone deepest" — commented out on request.
          The five sectors with named, public work, using the expanding panels
          the home page uses. To restore, uncomment this block, the `deepDive`
          constant above, and the CardsSection / INDUSTRIES / HoverCardItem / findPublicImage
          imports.
      <Section>
        <Container>
          <SectionHeading
            eyebrow={INDUSTRIES_PAGE.deepDive.eyebrow}
            title={INDUSTRIES_PAGE.deepDive.title}
            description={INDUSTRIES_PAGE.deepDive.description}
          />
          <CardsSection
            cards={deepDive}
            label="Sectors we have gone deepest in"
            className="mt-14"
          />
        </Container>
      </Section>
      */}

      {/* What every engagement brings, whatever the sector. */}
      <Section tone="subtle" backdrop className="border-y border-border">
        <Container>
          <SectionHeading
            eyebrow="What you get either way"
            title="The industry changes. The delivery team does not."
            description="Whichever sector you are in, the same five disciplines sit on the engagement — which is why the handoffs between them never become your problem."
          />

          <DisciplineRelay
            items={COMPETENCIES.map(({ name, body }) => ({ name, body }))}
          />
        </Container>
      </Section>

      {/* Featured clients */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow={CLIENTS_COPY.eyebrow}
            title="Trusted by corporates and government alike."
            description={CLIENTS_COPY.body}
          />
          <ClientWall variant="carousel" className="mt-14" />
        </Container>
      </Section>

  

      <CtaBand />
    </>
  );
}

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { SERVICE_PAGES } from "@/constants/service-pages";

import { ServiceDirectory, type DirectoryEntry } from "./service-directory";

/**
 * The other services, from a service page.
 *
 * A dead end at the foot of a detail page is a wasted exit: someone who read
 * this far is interested but may have landed on the wrong one of the nine.
 *
 * The list starts from the service *after* this one and wraps round, so it
 * reads as "what comes next" rather than the same fixed order on every page —
 * and the first entry is marked as next up.
 */
export function RelatedServices({ currentSlug }: { currentSlug: string }) {
  const at = SERVICE_PAGES.findIndex((page) => page.slug === currentSlug);
  const ordered = at < 0 ? SERVICE_PAGES : [...SERVICE_PAGES.slice(at + 1), ...SERVICE_PAGES.slice(0, at)];

  const entries: DirectoryEntry[] = ordered
    .filter((page) => page.slug !== currentSlug)
    .map((page) => ({
      slug: page.slug,
      label: page.label,
      summary: page.summary,
      image: page.image,
    }));

  return (
    <Section tone="subtle" backdrop className="border-y border-border">
      <Container>
        <SectionHeading eyebrow="Keep exploring" title="The rest of what we do." />
        <Reveal>
          <ServiceDirectory entries={entries} />
        </Reveal>
      </Container>
    </Section>
  );
}

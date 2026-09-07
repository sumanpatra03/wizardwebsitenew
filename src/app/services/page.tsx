
import { ClientWall } from "@/components/common/client-wall";
import { JsonLd } from "@/components/common/json-ld";
import { TestimonialsCarousel } from "@/components/common/testimonials-carousel";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { CLIENTS_COPY, COMPETENCIES } from "@/constants/company";
import { SERVICES_INDEX, SERVICE_PAGES } from "@/constants/service-pages";
import { TESTIMONIALS_HEADING } from "@/constants/testimonials";
import { CtaBand } from "@/features/home/sections/cta-band";
import { ServiceIndexCard } from "@/features/services/service-index-card";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Services" },
] as const;

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Custom software, mobile apps, generative AI, cyber security, digital marketing and on-demand hiring — the full range of what Wizard builds and runs.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(CRUMBS)} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow={SERVICES_INDEX.eyebrow}
        titleLines={SERVICES_INDEX.titleLines}
        lead={SERVICES_INDEX.lead}
      />

      {/* The nine services.
          Photograph-led, with everything but the name held back until the
          card is hovered — see `ServiceIndexCard`. The breakpoints are the
          brief's own (560px, 900px) rather than the theme scale, because the
          card has a fixed 37:47 frame and those are the widths at which it
          stops holding its proportions.

          The `Stagger` wrapper stays: it is the site's reveal-on-scroll, and
          it runs once on entry, so it does not fight the hover transitions. */}
      <Section>
        <Container>
          <Stagger
            stagger={0.07}
            className={cn(
              "grid grid-cols-1 gap-4",
              "min-[560px]:grid-cols-2 min-[900px]:grid-cols-3",
            )}
          >
            {SERVICE_PAGES.map((service, index) => (
              <StaggerItem key={service.slug}>
                <ServiceIndexCard
                  href={`/services/${service.slug}`}
                  index={index}
                  title={service.label}
                  tagline={service.summary}
                  tags={service.highlights}
                  image={service.image}
                  imagePosition={service.imagePosition}
                />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* End-to-end expertise — the same five disciplines Why Wizard sets out,
          restated here because this is where someone is comparing us against
          five separate specialist agencies. */}
      <Section tone="subtle" backdrop className="border-y border-border">
        <Container>
          <SectionHeading
            eyebrow={SERVICES_INDEX.capability.eyebrow}
            title={SERVICES_INDEX.capability.title}
            description={SERVICES_INDEX.capability.description}
          />

          <Stagger
            stagger={0.07}
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {COMPETENCIES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.name}>
                  <Card interactive className="h-full p-7">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-12 place-items-center rounded-lg",
                        "bg-accent-muted text-accent transition-transform",
                        "duration-(--duration-fast) group-hover/card:scale-110",
                        "motion-reduce:group-hover/card:scale-100",
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-display text-heading-md mt-6 text-fg">
                      {item.name}
                    </h3>
                    <p className="text-body-sm mt-3 text-fg-muted">{item.body}</p>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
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

      <TestimonialsCarousel
        eyebrow="Client Voices"
        title={TESTIMONIALS_HEADING}
      />

      <CtaBand />
    </>
  );
}

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ClientWall } from "@/components/common/client-wall";
import { JsonLd } from "@/components/common/json-ld";
import { TestimonialsCarousel } from "@/components/common/testimonials-carousel";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { CLIENTS_COPY, ENGAGEMENT_MODELS, WORK_WITH_US } from "@/constants/company";
import { SITE } from "@/constants/site";
import { TECH_CATEGORIES } from "@/constants/tech-stack";
import { TESTIMONIALS_HEADING } from "@/constants/testimonials";
import { CaptionedPhoto } from "@/features/company/captioned-photo";
import { EngagementPicker } from "@/features/company/engagement-picker";
import { CtaBand } from "@/features/home/sections/cta-band";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Company" },
  { label: "Work With Us" },
] as const;

export const metadata = buildMetadata({
  title: "Work With Us",
  description:
    "Dedicated associates, flexi hiring from 40-hour blocks, or staff augmentation that blends into your existing team. Tell us your requirement and we will suggest the way out.",
  path: "/work-with-us",
});

const arrow = (
  <ArrowRight
    aria-hidden="true"
    className="size-4 transition-transform duration-(--duration-fast) group-hover:translate-x-1 motion-reduce:translate-none"
  />
);

/**
 * Work With Us — two audiences on one page: companies hiring our people
 * (the comparison sheet) and people who might join them (real photos of the
 * team, and the stack they would work in).
 */
export default function WorkWithUsPage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        eyebrow={WORK_WITH_US.eyebrow}
        titleLines={WORK_WITH_US.titleLines}
        lead={WORK_WITH_US.lead}
        aside={
          <CaptionedPhoto
            src="/gallery/team-client-group-2021.jpg"
            alt="The Wizard Communications team together with a client's team"
            caption="With a client's team — 2021"
            priority
          />
        }
      />

      {/* Engagement models — compared side by side, with a picker. */}
      <Section tone="subtle" backdrop className="border-border border-y">
        <Container>
          <SectionHeading
            eyebrow="How It Works"
            title={WORK_WITH_US.models.title}
            description={WORK_WITH_US.models.body}
            action={
              <Button asChild size="lg">
                <Link href={WORK_WITH_US.models.cta.href}>
                  {WORK_WITH_US.models.cta.label}
                  {arrow}
                </Link>
              </Button>
            }
          />
          <EngagementPicker models={ENGAGEMENT_MODELS} />
        </Container>
      </Section>

      {/* Join the team */}
      <Section>
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Two photos, staggered like prints on a desk. */}
            <div className="lg:col-span-5">
              <Reveal>
                <CaptionedPhoto
                  src="/about/join-team-huddle.webp"
                  alt="A team huddling with hands together to celebrate a win"
                  caption="Wins are shared here"
                  sizes="(min-width: 1024px) 36vw, 92vw"
                  className="lg:w-[88%]"
                />
              </Reveal>
              <Reveal delay={0.15}>
                <CaptionedPhoto
                  src="/about/join-team-ideas.webp"
                  alt="Colleagues working through ideas on sticky notes on a glass wall"
                  caption="So is the thinking"
                  sizes="(min-width: 1024px) 30vw, 92vw"
                  className="mt-8 sm:ml-auto sm:w-3/4 lg:w-[72%]"
                />
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="text-label text-accent uppercase">
                  {WORK_WITH_US.culture.eyebrow}
                </p>
                <h2 className="text-display-lg text-fg mt-5 text-balance">
                  {WORK_WITH_US.culture.title}
                </h2>
              </Reveal>

              <Stagger delay={0.12} className="mt-6 flex flex-col gap-5">
                {WORK_WITH_US.culture.paragraphs.map((paragraph) => (
                  <StaggerItem
                    key={paragraph.slice(0, 40)}
                    as="p"
                    className="text-body-lg text-fg-muted max-w-xl"
                  >
                    {paragraph}
                  </StaggerItem>
                ))}
              </Stagger>

              <Reveal delay={0.25}>
                <p className="font-display text-heading-md text-fg mt-8 border-accent border-l-2 pl-5">
                  {WORK_WITH_US.culture.closing}
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Button asChild size="lg">
                    <a href={`mailto:${SITE.contact.email}`}>
                      Send us your CV
                      {arrow}
                    </a>
                  </Button>
                  <Link
                    href="/careers"
                    className="text-body-sm text-fg-muted underline decoration-border underline-offset-4 transition-colors duration-(--duration-fast) hover:text-fg hover:decoration-accent"
                  >
                    See open roles
                  </Link>
                </div>
                <p className="font-mono text-label tracking-normal text-fg-subtle mt-4">
                  {SITE.contact.email}
                </p>
              </Reveal>

              {/* What you would be working with — a spec list, not a card. */}
              <Reveal delay={0.3} className="mt-16">
                <h3 className="font-display text-heading-sm text-fg">What you would work with</h3>
                <dl className="border-border mt-5 border-t">
                  {TECH_CATEGORIES.map((category) => (
                    <div
                      key={category.label}
                      className="border-border grid gap-2 border-b py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
                    >
                      <dt className="font-mono text-label tracking-normal text-fg-subtle">
                        {category.label}
                      </dt>
                      <dd className="text-body-sm text-fg">{category.items.join(" · ")}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Featured clients */}
      <Section tone="subtle" backdrop className="border-border border-y">
        <Container>
          <SectionHeading
            eyebrow={CLIENTS_COPY.eyebrow}
            title="Trusted by corporates and government alike."
            description={CLIENTS_COPY.body}
          />
          <ClientWall variant="carousel" className="mt-14" />
        </Container>
      </Section>

      {/* Testimonials — the same carousel the home page uses. */}
      <TestimonialsCarousel
        eyebrow="Client Voices"
        title={TESTIMONIALS_HEADING}
        tone="default"
      />

      <CtaBand />

      <JsonLd data={breadcrumbJsonLd(CRUMBS)} />
    </>
  );
}

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ClientWall } from "@/components/common/client-wall";
import { JsonLd } from "@/components/common/json-ld";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CountUp } from "@/components/motion/count-up";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import {
  BEYOND,
  CHOOSE_WIZARD,
  CLIENTS_COPY,
  COMPETENCIES,
  NUMBERS_BEHIND,
  WHY_WIZARD_PAGE,
} from "@/constants/company";
import { DIFFERENTIATORS } from "@/constants/differentiators";
import { STATS } from "@/constants/stats";
import { CaptionedPhoto } from "@/features/company/captioned-photo";
import { StruckLines } from "@/features/company/struck-lines";
import { CtaBand } from "@/features/home/sections/cta-band";
import { DisciplineRelay } from "@/features/industries/discipline-relay";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Company" },
  { label: "Why Wizard" },
] as const;

/** Captions from this page, in the same order as STATS. */
const NUMBER_CAPTIONS = [
  NUMBERS_BEHIND.captions.years,
  NUMBERS_BEHIND.captions.projects,
  NUMBERS_BEHIND.captions.clients,
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

export const metadata = buildMetadata({
  title: "Why Wizard",
  description:
    "Strategy, experience design, technology, marketing and managed services under one roof — connected ecosystems that keep creating value long after launch.",
  path: "/why-wizard",
});

/**
 * Why Wizard — laid out as an argument, in order: the claim (hero), what
 * everyone else offers struck out (Beyond), the proof in numbers, how the
 * work actually flows (the relay), and why clients stay.
 */
export default function WhyWizardPage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        eyebrow={WHY_WIZARD_PAGE.eyebrow}
        titleLines={WHY_WIZARD_PAGE.titleLines}
        lead={WHY_WIZARD_PAGE.lead}
        aside={
          <CaptionedPhoto
            src="/about/why-wizard-team.webp"
            alt="A team working together at a computer in front of a chalkboard wall of strategy sketches"
            caption="Strategy · Creativity · Technology — at one table"
            aspect="aspect-[3/2]"
            priority
          />
        }
      >
        <p className="text-body-lg text-fg-muted mb-8 max-w-2xl">
          {WHY_WIZARD_PAGE.body}
        </p>
        <p className="font-display text-heading-md text-accent mb-8">
          {WHY_WIZARD_PAGE.emphasis}
        </p>
        <Button asChild size="lg">
          <Link href={WHY_WIZARD_PAGE.cta.href}>
            {WHY_WIZARD_PAGE.cta.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-(--duration-fast) group-hover:translate-x-1 motion-reduce:translate-none"
            />
          </Link>
        </Button>
      </PageHero>

      {/* Beyond deliverables — the commodity claims, struck out. */}
      <Section tone="subtle" backdrop className="border-border border-y">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <h2 className="text-display-lg text-fg text-balance">{BEYOND.title}</h2>
            </Reveal>

            <div className="lg:col-span-7">
              <StruckLines lines={BEYOND.anyone} />

              <Reveal delay={0.2}>
                <p className="text-body-lg text-fg mt-10 max-w-2xl">{BEYOND.difference}</p>
                <p className="font-display text-display-md text-accent mt-8">{BEYOND.hook}</p>
                <p className="text-body-lg text-fg-muted mt-6 max-w-2xl">{BEYOND.body}</p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* The numbers behind the story — a ledger, not three tiles. */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-label text-accent uppercase">By the numbers</p>
              <h2 className="text-display-lg text-fg mt-4 text-balance">{NUMBERS_BEHIND.title}</h2>
            </div>

            <Stagger stagger={0.12} as="ul" className="border-border border-t lg:col-span-8">
              {STATS.map((stat, index) => (
                <StaggerItem
                  key={stat.label}
                  as="li"
                  className="border-border grid items-baseline gap-x-10 gap-y-3 border-b py-8 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
                >
                  <p className="font-display text-display-xl text-fg leading-none tabular-nums">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                  <div>
                    <p className="font-display text-heading-md text-fg">{stat.label}</p>
                    <p className="text-body-base text-fg-muted mt-2 max-w-md">
                      {NUMBER_CAPTIONS[index]}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>

      {/* End-to-end expertise — the five disciplines as one relay. */}
      <Section tone="subtle" backdrop className="border-border border-y">
        <Container>
          <SectionHeading
            eyebrow="End-to-End Expertise"
            title="Five disciplines that usually live in five different agencies."
            description="Which is why the handoffs between them are where most projects lose momentum. Here they do not exist."
          />
          <DisciplineRelay items={COMPETENCIES.map(({ name, body }) => ({ name, body }))} />
        </Container>
      </Section>

      {/* Why clients choose Wizard. */}
      <Section>
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-display-lg text-fg text-balance">{CHOOSE_WIZARD.title}</h2>
              </Reveal>

              <Stagger as="ol" delay={0.1} className="border-border mt-10 border-t">
                {CHOOSE_WIZARD.reasons.map((reason, index) => (
                  <StaggerItem
                    key={reason}
                    as="li"
                    className="border-border flex items-baseline gap-5 border-b py-5"
                  >
                    <span className="font-mono text-label text-accent tabular-nums">
                      {pad(index + 1)}
                    </span>
                    <span className="font-display text-heading-lg text-fg">{reason}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            {/* The promise, set as type: "your" becomes "our". */}
            <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7 lg:self-center">
              <div className="flex flex-col gap-4">
                {CHOOSE_WIZARD.closing.map((line) => {
                  const [before, after] = line.split(/ our /);
                  return (
                    <p key={line} className="font-display text-display-md text-fg-subtle text-balance">
                      {after !== undefined ? (
                        <>
                          {before} <span className="text-accent">our</span> {after}
                        </>
                      ) : (
                        line
                      )}
                    </p>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Nine commitments, as a two-column ledger. */}
          <div className="mt-24 lg:mt-28">
            <div className="flex items-baseline justify-between gap-6">
              <h3 className="font-display text-heading-lg text-fg">What you can hold us to</h3>
              <p className="font-mono text-label tracking-normal text-fg-subtle">
                {pad(DIFFERENTIATORS.length)} commitments
              </p>
            </div>
            <Stagger
              as="ul"
              stagger={0.04}
              className="border-border mt-8 grid border-t gap-x-14 md:grid-cols-2"
            >
              {DIFFERENTIATORS.map((item, index) => (
                <StaggerItem
                  key={item.title}
                  as="li"
                  className="border-border grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b py-5"
                >
                  <span className="font-mono text-label text-fg-subtle tabular-nums pt-1">
                    {pad(index + 1)}
                  </span>
                  <span>
                    <span className="font-display text-heading-sm text-fg block">{item.title}</span>
                    <span className="text-body-sm text-fg-muted mt-1 block">{item.description}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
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

      <CtaBand />

      <JsonLd data={breadcrumbJsonLd(CRUMBS)} />
    </>
  );
}

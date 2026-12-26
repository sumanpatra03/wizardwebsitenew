import { ClientWall } from "@/components/common/client-wall";
import { JsonLd } from "@/components/common/json-ld";
import { TestimonialsCarousel } from "@/components/common/testimonials-carousel";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CLIENTS_COPY } from "@/constants/company";
import { PRODUCTS_INDEX } from "@/constants/product-pages";
import { TESTIMONIALS_HEADING } from "@/constants/testimonials";
import { CtaBand } from "@/features/home/sections/cta-band";
import { CatalogueContents, ProductChapters } from "@/features/products/product-catalogue";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Products" },
] as const;

export const metadata = buildMetadata({
  title: "Products",
  description:
    "Smart Commerce, Asset Management System, Restaurant Back Office Management and Restaurant POS — scalable digital products built for modern enterprises.",
  path: "/products",
});

/**
 * The products index, set as a catalogue: a contents list in the hero that
 * jumps to each product, then one chapter per product — the sheet pinned on
 * the left, the product's photos, screens and modules scrolling on the right.
 */
export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(CRUMBS)} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow={PRODUCTS_INDEX.eyebrow}
        titleLines={PRODUCTS_INDEX.titleLines}
        lead={PRODUCTS_INDEX.lead}
        aside={<CatalogueContents />}
      >
        <p className="text-body-lg max-w-3xl text-fg-muted">
          {PRODUCTS_INDEX.body}
        </p>
      </PageHero>

      <ProductChapters />

      {/* Featured clients */}
      <Section tone="subtle" backdrop className="border-y border-border">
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
        tone="default"
      />

      <CtaBand />
    </>
  );
}

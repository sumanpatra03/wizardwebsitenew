import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ArrowLink } from "@/components/common/arrow-link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { SECTION_COPY } from "@/constants/home";
import { PRODUCTS } from "@/constants/products";
import { cn } from "@/lib/utils";

import { ProductDeck } from "./product-deck";

/**
 * Products.
 *
 * Four finished products, shown as a deck of large cards that stack as the
 * page scrolls (see `ProductDeck`). Each card is a product sheet: the
 * product in use on one side, and on the other what it is, the four things it
 * does, and the way in. One product at a time, at full size, reads as a
 * catalogue someone put together — not a grid of equal tiles.
 */
export function ProductsSection() {
  const total = String(PRODUCTS.length).padStart(2, "0");

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={SECTION_COPY.products.eyebrow}
          title={SECTION_COPY.products.title}
          action={
            <Button asChild variant="outline">
              <Link href={SECTION_COPY.products.cta.href}>
                {SECTION_COPY.products.cta.label}
              </Link>
            </Button>
          }
        />

        <ProductDeck>
          {PRODUCTS.map((product, index) => (
            <article
              key={product.slug}
              className={cn(
                "group/product relative grid overflow-hidden rounded-3xl border border-border bg-bg-elevated",
                "lg:min-h-[min(34rem,72vh)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
                "shadow-[0_-12px_40px_-20px_rgb(0_0_0/0.6)]",
              )}
            >
              {/* The product in use. */}
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 56vw, 92vw"
                    className={cn(
                      "object-cover transition-transform duration-700 ease-(--ease-out-quart)",
                      "group-hover/product:scale-[1.03] motion-reduce:transition-none",
                    )}
                  />
                ) : null}
                <span className="absolute top-5 left-5 rounded-pill border border-white/15 bg-black/55 px-3 py-1 font-mono text-label tracking-normal text-white/85 tabular-nums backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")} / {total}
                </span>
              </div>

              {/* The sheet. */}
              <div className="flex flex-col p-7 sm:p-9 xl:p-10">
                <p className="font-mono text-label tracking-normal text-accent">
                  {product.tagline}
                </p>
                <h3 className="font-display text-display-md mt-3 text-balance text-fg">
                  {product.name}
                </h3>
                <p className="text-body-base mt-3 text-fg-muted">{product.description}</p>

                <ul className="mt-6 border-t border-border">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-body-sm flex items-center gap-4 border-b border-border py-2.5 text-fg"
                    >
                      <span aria-hidden="true" className="h-px w-3 shrink-0 bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-3 pt-6">
                  <ArrowLink href={`/products/${product.slug}`} stretched>
                    See {product.name}
                  </ArrowLink>

                  {product.externalUrl ? (
                    // Sits above the stretched link's overlay so it stays
                    // independently clickable.
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "relative z-10 inline-flex items-center gap-1.5",
                        "text-body-sm text-fg-muted transition-colors hover:text-accent",
                        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring",
                      )}
                    >
                      Visit site
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </ProductDeck>
      </Container>
    </Section>
  );
}

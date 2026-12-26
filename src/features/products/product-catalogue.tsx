import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { PRODUCT_PAGES } from "@/constants/product-pages";
import { PRODUCTS } from "@/constants/products";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Table of contents (hero aside)                                      */
/* ------------------------------------------------------------------ */

/**
 * "In this catalogue" — the four products as a numbered contents list, each
 * a jump link to its chapter below. It answers the first question on the
 * page (what do you sell?) before any scrolling, and gets the reader straight
 * to the one they came for.
 */
export function CatalogueContents() {
  return (
    <nav
      aria-label="Products on this page"
      className="rounded-2xl border border-border bg-bg-elevated/70 p-6 backdrop-blur-sm sm:p-8"
    >
      <p className="font-mono text-label tracking-normal text-fg-subtle">
        In this catalogue — {pad(PRODUCTS.length)} products
      </p>
      <ol className="mt-5 border-t border-border">
        {PRODUCTS.map((product, index) => (
          <li key={product.slug}>
            <a
              href={`#${product.slug}`}
              className={cn(
                "group/toc grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-border py-4",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              )}
            >
              <span className="font-mono text-label text-accent tabular-nums">{pad(index + 1)}</span>
              <span>
                <span className="font-display text-heading-sm block text-fg transition-colors group-hover/toc:text-accent">
                  {product.name}
                </span>
                <span className="text-body-sm mt-1 block text-fg-muted">{product.tagline}</span>
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-body-sm text-fg-subtle transition-[color,transform] duration-(--duration-fast) group-hover/toc:translate-y-0.5 group-hover/toc:text-accent"
              >
                ↓
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Chapters                                                            */
/* ------------------------------------------------------------------ */

/**
 * One chapter per product.
 *
 * The left column is the product sheet and stays pinned while the right
 * column scrolls past it: the product in use, then the actual screens behind
 * it, then every module it ships with. Reading down the right, the claim on
 * the left keeps getting evidence — which is what a catalogue page is for.
 * Chapters alternate background tone so the boundaries are felt, not drawn.
 */
export function ProductChapters() {
  return (
    <>
      {PRODUCTS.map((product, index) => {
        const page = PRODUCT_PAGES.find((p) => p.slug === product.slug);
        const screens = page?.highlights?.items ?? [];
        const modules = page?.modules.items ?? [];
        const subtle = index % 2 === 0;

        return (
          <Section
            key={product.slug}
            id={product.slug}
            tone={subtle ? "subtle" : "default"}
            className={cn("scroll-mt-[var(--spacing-header)]", subtle && "border-y border-border")}
          >
            <Container>
              <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                {/* The sheet — pinned on desktop. */}
                <div className="lg:col-span-5">
                  <div className="lg:sticky lg:top-[calc(var(--spacing-header)+2rem)]">
                    <p className="font-mono text-label tracking-normal text-fg-subtle">
                      Product <span className="text-accent">{pad(index + 1)}</span> / {pad(PRODUCTS.length)}
                    </p>
                    <h2 className="font-display text-display-md mt-4 text-balance text-fg">
                      {product.name}
                    </h2>
                    <p className="mt-3 font-mono text-label tracking-normal text-accent">
                      {product.tagline}
                    </p>
                    <p className="text-body-base mt-5 text-fg-muted">{product.description}</p>

                    <ol className="mt-6 border-t border-border">
                      {product.features.map((feature, i) => (
                        <li
                          key={feature}
                          className="text-body-sm flex items-baseline gap-4 border-b border-border py-2.5 text-fg"
                        >
                          <span className="font-mono text-label text-fg-subtle tabular-nums">
                            {pad(i + 1)}
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ol>

                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                      <Button asChild size="lg">
                        <Link href={`/products/${product.slug}`} aria-label={`Explore ${product.name}`}>
                          Explore product
                        </Link>
                      </Button>
                      {product.externalUrl ? (
                        <a
                          href={product.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "inline-flex items-center gap-1.5 text-body-sm text-fg-muted transition-colors hover:text-accent",
                            "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring",
                          )}
                        >
                          {product.externalUrl.replace(/^https?:\/\/(www\.)?/, "")}
                          <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* The evidence — scrolls past the sheet. */}
                <div className="space-y-12 lg:col-span-7">
                  <Reveal>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
                      <Image
                        src={product.image}
                        alt={`${product.name} in use`}
                        fill
                        sizes="(min-width: 1024px) 52vw, 92vw"
                        className="object-cover"
                      />
                    </div>
                  </Reveal>

                  {screens.length > 0 ? (
                    <div>
                      <p className="font-mono text-label tracking-normal text-fg-subtle">
                        Inside the product
                      </p>
                      <div className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2">
                        {screens.map((screen, i) => (
                          <Reveal
                            key={screen.title}
                            delay={i * 0.06}
                            className={cn(i === 0 && screens.length % 2 === 1 && "sm:col-span-2")}
                          >
                            <figure>
                              <div
                                className={cn(
                                  "relative overflow-hidden rounded-xl border border-border bg-surface",
                                  i === 0 && screens.length % 2 === 1 ? "aspect-[16/8]" : "aspect-[4/3]",
                                )}
                              >
                                <Image
                                  src={screen.image}
                                  alt=""
                                  fill
                                  sizes="(min-width: 1024px) 34vw, 92vw"
                                  className="object-cover"
                                />
                              </div>
                              <figcaption className="mt-4">
                                <span className="font-display text-heading-sm block text-fg">
                                  {screen.title}
                                </span>
                                <span className="text-body-sm mt-1.5 block text-fg-muted">
                                  {screen.body}
                                </span>
                              </figcaption>
                            </figure>
                          </Reveal>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {modules.length > 0 ? (
                    <Reveal>
                      <div className="rounded-2xl border border-border bg-bg-elevated/60 p-7 sm:p-9">
                        <div className="flex items-baseline justify-between gap-4">
                          <p className="font-mono text-label tracking-normal text-fg-subtle">
                            What ships with it
                          </p>
                          <p className="font-mono text-label tracking-normal text-accent">
                            {pad(modules.length)} modules
                          </p>
                        </div>
                        <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                          {modules.map((module) => (
                            <li key={module.title} className="border-t border-border py-4">
                              <span className="font-display text-heading-sm block text-fg">
                                {module.title}
                              </span>
                              <span className="text-body-sm mt-1.5 line-clamp-3 block text-fg-muted">
                                {module.body}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  ) : null}
                </div>
              </div>
            </Container>
          </Section>
        );
      })}
    </>
  );
}

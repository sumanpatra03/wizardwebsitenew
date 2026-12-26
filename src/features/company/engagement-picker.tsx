"use client";

import { useState } from "react";

import type { EngagementModel } from "@/constants/company";
import { cn } from "@/lib/utils";

/** Plain-language needs, one per model, in the same order as the models. */
const NEEDS = [
  "A team of our own, for the long run",
  "Hours for fixes and upkeep",
  "A specialist to fill a gap",
] as const;

/** Row labels for the three detail points each model carries. */
const ROWS = ["Capacity", "How it runs", "Best for"] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The three engagement models as a comparison sheet, with a "what do you
 * need?" picker on top. Picking a need marks the matching column instead of
 * making the visitor read three cards and work it out for themselves.
 */
export function EngagementPicker({ models }: { models: readonly EngagementModel[] }) {
  const [picked, setPicked] = useState<number | null>(null);

  const dim = (index: number) => picked !== null && picked !== index;

  return (
    <div className="mt-14">
      {/* The question */}
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        <p id="engagement-need" className="font-mono text-label tracking-normal text-fg-subtle">
          What do you need?
        </p>
        <div role="radiogroup" aria-labelledby="engagement-need" className="flex flex-wrap gap-2">
          {NEEDS.map((need, index) => {
            const active = picked === index;
            return (
              <button
                key={need}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setPicked(active ? null : index)}
                className={cn(
                  "rounded-pill border px-4 py-2 text-body-sm transition-colors duration-(--duration-fast) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active
                    ? "border-accent bg-accent text-bg"
                    : "border-border text-fg-muted hover:border-fg-subtle hover:text-fg",
                )}
              >
                {need}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop: one sheet, three columns. */}
      <table className="mt-10 hidden w-full table-fixed border-collapse text-left lg:table">
        <caption className="sr-only">Engagement models compared</caption>
        <colgroup>
          <col className="w-44" />
          <col />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <td />
            {models.map((model, index) => (
              <th
                key={model.name}
                scope="col"
                className={cn(
                  "border-t-2 px-6 pt-6 pb-5 align-top font-normal transition-[border-color,opacity] duration-(--duration-base)",
                  picked === index ? "border-accent" : "border-border",
                  dim(index) && "opacity-40",
                )}
              >
                <span className="font-mono text-label text-accent tabular-nums">{pad(index + 1)}</span>
                <span className="font-display text-heading-lg text-fg mt-3 block">{model.name}</span>
                {picked === index && (
                  <span className="font-mono text-label tracking-normal text-accent mt-2 block">
                    ✓ Fits what you need
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-border border-t">
            <th scope="row" className="font-mono text-label tracking-normal text-fg-subtle py-5 pr-6 align-top font-normal">
              In short
            </th>
            {models.map((model, index) => (
              <td
                key={model.name}
                className={cn(
                  "text-body-sm text-fg-muted px-6 py-5 align-top transition-opacity duration-(--duration-base)",
                  dim(index) && "opacity-40",
                )}
              >
                {model.summary}
              </td>
            ))}
          </tr>
          {ROWS.map((row, rowIndex) => (
            <tr key={row} className="border-border border-t last:border-b">
              <th scope="row" className="font-mono text-label tracking-normal text-fg-subtle py-5 pr-6 align-top font-normal">
                {row}
              </th>
              {models.map((model, index) => (
                <td
                  key={model.name}
                  className={cn(
                    "font-display text-heading-sm text-fg px-6 py-5 align-top transition-opacity duration-(--duration-base)",
                    dim(index) && "opacity-40",
                  )}
                >
                  {model.detail[rowIndex]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile: the same sheet, one model at a time. */}
      <ol className="mt-8 flex flex-col gap-4 lg:hidden">
        {models.map((model, index) => (
          <li
            key={model.name}
            className={cn(
              "rounded-xl border p-6 transition-[border-color,opacity] duration-(--duration-base)",
              picked === index ? "border-accent" : "border-border",
              dim(index) && "opacity-50",
            )}
          >
            <span className="font-mono text-label text-accent tabular-nums">{pad(index + 1)}</span>
            <h3 className="font-display text-heading-md text-fg mt-2">{model.name}</h3>
            <p className="text-body-sm text-fg-muted mt-3">{model.summary}</p>
            <dl className="border-border mt-5 flex flex-col gap-3 border-t pt-5">
              {ROWS.map((row, rowIndex) => (
                <div key={row} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
                  <dt className="font-mono text-label tracking-normal text-fg-subtle">{row}</dt>
                  <dd className="text-body-sm text-fg">{model.detail[rowIndex]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
    </div>
  );
}

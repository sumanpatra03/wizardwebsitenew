import Image from "next/image";

import { SECTORS } from "@/constants/industries";
import { getIndustryVisual } from "@/constants/industry-visuals";
import { cn } from "@/lib/utils";

/** The sector whose photo sits behind the centre panel. */
const CENTRE = "Enterprises";

/**
 * The Industries hero artwork, built from real photographs and real text.
 *
 * It replaces a single generated composite that carried all thirteen sector
 * names as baked-in type — unreadable at hero size, invisible to screen
 * readers, and blurry on any high-density screen. Here each sector is its own
 * photo tile with a live label, set in a 4 × 4 grid around a centre panel
 * that states the count. Twelve tiles ring the panel; the thirteenth sector's
 * photo sits behind the panel itself.
 */
export function IndustryMosaic() {
  const tiles = SECTORS.map((sector) => ({
    name: sector.name,
    short: sector.name.split(" & ")[0] ?? sector.name,
    image: getIndustryVisual(sector.name)?.image,
  })).filter((tile): tile is { name: string; short: string; image: string } => Boolean(tile.image));

  const centre = tiles.find((tile) => tile.name === CENTRE);
  const ring = tiles.filter((tile) => tile.name !== CENTRE).slice(0, 12);

  return (
    <div
      role="img"
      aria-label={`The ${tiles.length} industries we serve: ${tiles.map((tile) => tile.name).join(", ")}`}
      className="grid aspect-[16/10] w-full grid-cols-4 grid-rows-4 gap-1.5 overflow-hidden rounded-xl border border-border bg-border/40 p-1.5 shadow-card sm:gap-2 sm:p-2"
    >
      {/* Centre panel — placed first so the ring flows around it. */}
      <div className="relative col-span-2 col-start-2 row-span-2 row-start-2 overflow-hidden rounded-lg bg-bg">
        {centre ? (
          <Image
            src={centre.image}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 27vw, 46vw"
            className="object-cover opacity-35"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-br from-bg/70 via-bg/40 to-accent/25" />
        <div className="relative flex h-full flex-col justify-end p-4 sm:p-6">
          <p className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.9] text-fg tabular-nums">
            {tiles.length}
          </p>
          <p className="font-display text-heading-sm mt-2 text-balance text-fg sm:text-heading-md">
            industries.{" "}
            <span className="text-accent">One delivery team.</span>
          </p>
        </div>
      </div>

      {ring.map((tile) => (
        <div
          key={tile.name}
          className="group/tile relative overflow-hidden rounded-lg bg-surface"
        >
          <Image
            src={tile.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 14vw, 23vw"
            className={cn(
              "object-cover saturate-[0.8] transition-[filter,transform] duration-500 ease-(--ease-out-quart)",
              "group-hover/tile:scale-105 group-hover/tile:saturate-100 motion-reduce:transition-none",
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <p className="absolute inset-x-2 bottom-1.5 line-clamp-2 text-[0.6875rem] leading-tight font-medium tracking-wide text-white sm:inset-x-3 sm:bottom-2.5 sm:text-body-sm">
            {tile.short}
          </p>
        </div>
      ))}
    </div>
  );
}

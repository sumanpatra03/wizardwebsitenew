import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * A real photograph with the caption a printer would set under it — where
 * and when it was taken. Used in place of generated hero art: a dated photo of
 * the actual team says more about a company than any illustration can.
 */
export function CaptionedPhoto({
  src,
  alt,
  caption,
  aspect = "aspect-[4/3]",
  priority = false,
  sizes = "(min-width: 1024px) 54vw, 92vw",
  className,
}: {
  src: string;
  alt: string;
  caption: string;
  aspect?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className={cn("relative overflow-hidden rounded-xl border border-border bg-surface", aspect)}>
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
      <figcaption className="mt-3 font-mono text-label tracking-normal text-fg-subtle">
        {caption}
      </figcaption>
    </figure>
  );
}

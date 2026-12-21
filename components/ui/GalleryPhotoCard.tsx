import { GalleryImage } from "@/components/ui/GalleryImage";
import { galleryPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { FeaturedPhoto, GalleryItem } from "@/types/content";

const TILTS = [
  "-rotate-[1.5deg]",
  "rotate-[1.25deg]",
  "-rotate-[0.9deg]",
  "rotate-[1.75deg]",
] as const;

const STICKY_TONES = [
  "bg-wash-orange text-brand-navy",
  "bg-wash-green text-brand-green",
  "bg-wash-teal text-brand-teal",
  "bg-mist text-brand-navy",
] as const;

export function captionOf(image: GalleryItem | FeaturedPhoto): string | null {
  return "caption" in image && typeof image.caption === "string"
    ? image.caption
    : null;
}

type GalleryPhotoCardProps = {
  image: GalleryItem;
  /** Position in the row, for varying tilt, tape and caption colour. */
  index: number;
  caption?: string | null;
  sizes: string;
  /** Aspect ratio (and crop) classes for the photo. */
  frame: string;
  onOpen: () => void;
};

/** Taped polaroid that opens the enlarged view; optional sticky-note caption. */
export function GalleryPhotoCard({
  image,
  index,
  caption,
  sizes,
  frame,
  onOpen,
}: GalleryPhotoCardProps) {
  return (
    <figure
      className={cn(
        "group motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-0 hover:scale-[1.02]",
        TILTS[index % TILTS.length],
      )}
    >
      <div className="relative bg-paper p-1 pb-3 shadow-soft ring-1 ring-brand-navy/10 motion-safe:transition-shadow motion-safe:duration-500 group-hover:shadow-[0_18px_36px_rgb(49_65_114/0.22)] sm:p-1.5 sm:pb-4">
        {index % 2 === 0 ? (
          <span
            className={cn(
              "gallery-tape absolute -top-1 z-10",
              index % 4 === 0 ? "left-2 -rotate-6" : "right-2 rotate-6",
            )}
          />
        ) : null}
        {index % 3 === 1 ? (
          <span
            aria-hidden="true"
            className="absolute -right-1 -bottom-1 z-10 size-2.5 rotate-12 bg-brand-orange"
          />
        ) : null}
        <button
          type="button"
          data-photo={image.src}
          onClick={onOpen}
          aria-label={`${galleryPage.enlargeLabel}: ${caption ?? image.alt}`}
          className="block w-full cursor-zoom-in overflow-hidden bg-mist focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
        >
          <GalleryImage
            image={image}
            decorative
            sizes={sizes}
            className={cn(
              "h-auto w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.03]",
              frame,
            )}
          />
        </button>
      </div>
      {caption ? (
        <figcaption
          className={cn(
            "gallery-sticky relative z-10 mx-auto -mt-2.5 w-[90%] px-2 py-1.5 text-center font-display text-xs font-semibold tracking-tight shadow-soft ring-1 ring-brand-navy/10 motion-safe:transition-transform motion-safe:duration-500 group-hover:rotate-0 sm:-mt-3 sm:text-sm",
            STICKY_TONES[index % STICKY_TONES.length],
            index % 2 === 0 ? "-rotate-1" : "rotate-1",
          )}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

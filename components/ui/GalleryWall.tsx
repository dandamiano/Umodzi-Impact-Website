"use client";

import { useEffect, useId, useState } from "react";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { GalleryPager } from "@/components/ui/GalleryPager";
import { galleryPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { FeaturedPhoto, GalleryItem } from "@/types/content";

/**
 * Flexible columns by device; fixed page sizes for stable paging.
 * Spotlight: 4 / 8 per page
 * Wall (Keep flipping): always 8 per page → 3 pages with galleryWall
 */
const LAYOUT = {
  spotlight: {
    grid: "grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-7",
    sizes: "(min-width: 1024px) 22vw, 50vw",
    pageSizeForWidth: (width: number) => (width >= 1024 ? 8 : 4),
  },
  wall: {
    grid: "grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-7",
    sizes: "(min-width: 1024px) 22vw, 50vw",
    pageSizeForWidth: () => 8,
  },
} as const;

type GalleryWallProps = {
  images: readonly GalleryItem[] | readonly FeaturedPhoto[];
  sectionId: string;
  showCaptions?: boolean;
  layout?: keyof typeof LAYOUT;
};

function hasCaption(
  image: GalleryItem | FeaturedPhoto,
): image is FeaturedPhoto {
  return "caption" in image && typeof image.caption === "string";
}

function usePageSize(layout: keyof typeof LAYOUT) {
  const [pageSize, setPageSize] = useState(4);

  useEffect(() => {
    const update = () => {
      setPageSize(LAYOUT[layout].pageSizeForWidth(window.innerWidth));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [layout]);

  return pageSize;
}

export function GalleryWall({
  images,
  sectionId,
  showCaptions = false,
  layout = "wall",
}: GalleryWallProps) {
  const labelId = useId();
  const pageSize = usePageSize(layout);
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(images.length / pageSize));
  const config = LAYOUT[layout];

  useEffect(() => {
    setPage(0);
  }, [pageSize, images.length]);

  useEffect(() => {
    if (page > totalPages - 1) {
      setPage(Math.max(0, totalPages - 1));
    }
  }, [page, totalPages]);

  if (images.length === 0) {
    return (
      <p className="mt-8 text-sm text-brand-navy/70">
        Photographs are on their way.
      </p>
    );
  }

  const start = page * pageSize;
  const visible = images.slice(start, start + pageSize);

  const goTo = (next: number) => {
    setPage(next);
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mt-6 sm:mt-7">
      <ul aria-labelledby={labelId} className={cn("grid", config.grid)}>
        {visible.map((image, index) => {
          const caption =
            showCaptions && hasCaption(image) ? image.caption : null;

          return (
            <li
              key={`${image.src}-${page}-${pageSize}`}
              className="gallery-rise group"
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <figure>
                <div className="relative overflow-hidden border border-brand-navy/12 bg-mist shadow-[2px_3px_0_0_color-mix(in_srgb,var(--color-brand-navy)_8%,transparent)] motion-safe:transition-transform motion-safe:duration-300 group-hover:-translate-y-0.5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 left-1.5 z-10 h-2.5 w-2.5 border-t border-l border-brand-orange/85"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 h-2.5 w-2.5 border-r border-b border-brand-orange/85"
                  />
                  <GalleryImage
                    image={image}
                    sizes={config.sizes}
                    className="aspect-[4/5] h-auto w-full object-cover"
                  />
                </div>
                {caption ? (
                  <figcaption className="mt-2 font-display text-[0.72rem] font-semibold tracking-tight text-brand-navy sm:text-sm">
                    {caption}
                  </figcaption>
                ) : null}
              </figure>
            </li>
          );
        })}
      </ul>

      <GalleryPager
        page={page}
        totalPages={totalPages}
        labelId={labelId}
        pageLabel={galleryPage.wallPageOf}
        prevLabel={galleryPage.wallPrev}
        nextLabel={galleryPage.wallNext}
        onPrev={() => goTo(page - 1)}
        onNext={() => goTo(page + 1)}
        onGoTo={goTo}
      />
    </div>
  );
}

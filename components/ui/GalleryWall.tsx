"use client";

import { useEffect, useId, useRef, useState } from "react";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { GalleryPager } from "@/components/ui/GalleryPager";
import { galleryPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { FeaturedPhoto, GalleryItem } from "@/types/content";

const MAX_PAGE_SIZE = 8;

/**
 * Flexible columns by device; fixed page sizes for stable paging.
 * Spotlight: 4 / 8 per page
 * Wall (Keep flipping): always 8 per page → 3 pages with galleryWall
 */
const LAYOUT = {
  spotlight: {
    grid: "grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-7",
    sizes: "(min-width: 1024px) 22vw, 50vw",
    pageSizeForWidth: (width: number) => (width >= 1024 ? MAX_PAGE_SIZE : 4),
    /** Before the width is known, CSS hides what small screens don't show. */
    preMeasureHide: (index: number) =>
      index >= 4 ? "hidden lg:block" : undefined,
  },
  wall: {
    grid: "grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-7",
    sizes: "(min-width: 1024px) 22vw, 50vw",
    pageSizeForWidth: () => MAX_PAGE_SIZE,
    preMeasureHide: () => undefined,
  },
} as const;

type GalleryWallProps = {
  images: readonly GalleryItem[] | readonly FeaturedPhoto[];
  sectionId: string;
  /** Section title, used to name the enlarged view. */
  title: string;
  /** Team-building line per photo src, shown in the enlarged view. */
  phrases?: Readonly<Record<string, string>>;
  showCaptions?: boolean;
  layout?: keyof typeof LAYOUT;
};

function captionOf(image: GalleryItem | FeaturedPhoto): string | null {
  return "caption" in image && typeof image.caption === "string"
    ? image.caption
    : null;
}

/** Photos per page for this screen, or null until it has been measured. */
function usePageSize(layout: keyof typeof LAYOUT) {
  const [pageSize, setPageSize] = useState<number | null>(null);

  useEffect(() => {
    const update = () =>
      setPageSize(LAYOUT[layout].pageSizeForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [layout]);

  return pageSize;
}

export function GalleryWall({
  images,
  sectionId,
  title,
  phrases,
  showCaptions = false,
  layout = "wall",
}: GalleryWallProps) {
  const labelId = useId();
  const config = LAYOUT[layout];
  const measuredPageSize = usePageSize(layout);
  const pageSize = measuredPageSize ?? MAX_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(images.length / pageSize));

  // Back to the first page whenever the page size or the photo count changes
  const resetKey = `${pageSize}:${images.length}`;
  const [paging, setPaging] = useState({ key: resetKey, page: 0 });
  const page =
    paging.key === resetKey ? Math.min(paging.page, totalPages - 1) : 0;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  if (images.length === 0) {
    return (
      <p className="mt-8 text-sm text-brand-navy/70">{galleryPage.wallEmpty}</p>
    );
  }

  const start = page * pageSize;
  const visible = images.slice(start, start + pageSize);

  // After closing, show the page holding the last photo viewed and put focus on it
  const closeLightbox = () => {
    const last = openIndex;
    setOpenIndex(null);
    if (last === null) return;
    setPaging({ key: resetKey, page: Math.floor(last / pageSize) });
    requestAnimationFrame(() => {
      gridRef.current
        ?.querySelector<HTMLButtonElement>(
          `[data-photo="${images[last]?.src}"]`,
        )
        ?.focus({ preventScroll: false });
    });
  };

  const goTo = (next: number) => {
    setPaging({ key: resetKey, page: next });
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mt-6 sm:mt-7">
      <ul
        ref={gridRef}
        aria-labelledby={labelId}
        className={cn("grid", config.grid)}
      >
        {visible.map((image, index) => {
          const caption = showCaptions ? captionOf(image) : null;

          return (
            <li
              key={`${image.src}-${page}-${pageSize}`}
              className={cn(
                "gallery-rise group",
                measuredPageSize === null && config.preMeasureHide(index),
              )}
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <figure>
                <button
                  type="button"
                  data-photo={image.src}
                  onClick={() => setOpenIndex(start + index)}
                  aria-label={`${galleryPage.enlargeLabel}: ${caption ?? image.alt}`}
                  className="relative block w-full cursor-zoom-in overflow-hidden border border-brand-navy/12 bg-mist text-left shadow-[2px_3px_0_0_color-mix(in_srgb,var(--color-brand-navy)_8%,transparent)] outline-offset-4 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
                >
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
                    decorative
                    sizes={config.sizes}
                    className="aspect-[4/5] h-auto w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.03]"
                  />
                </button>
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

      <GalleryLightbox
        images={images}
        index={openIndex}
        label={title}
        captionFor={showCaptions ? captionOf : undefined}
        phraseFor={(image) => phrases?.[image.src] ?? null}
        onIndexChange={setOpenIndex}
        onClose={closeLightbox}
      />
    </div>
  );
}

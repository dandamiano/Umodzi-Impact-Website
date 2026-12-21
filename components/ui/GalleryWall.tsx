"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { GalleryPager } from "@/components/ui/GalleryPager";
import { GalleryPhotoCard } from "@/components/ui/GalleryPhotoCard";
import { galleryPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/content";

// Two rows per page: 4 / 6 / 8 photos (phones and tablets / laptops / desktop)
const GRID =
  "grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-11 xl:grid-cols-4 xl:gap-x-8 xl:gap-y-12";
const SIZES = "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 50vw";
// Wide snapshots, so group scenes keep their setting; portraits keep the faces in frame
const FRAME = "aspect-[4/3] object-[center_30%]";

const MAX_PAGE_SIZE = 8;

function pageSizeForWidth(width: number) {
  if (width >= 1280) return MAX_PAGE_SIZE;
  if (width >= 1024) return 6;
  return 4;
}

/**
 * Before the screen width is known (static HTML, first paint), render a full
 * desktop page and let CSS hide what smaller screens don't show, so the wall
 * doesn't grow once the script runs.
 */
const PRE_MEASURE_HIDE = (index: number) =>
  index >= 6 ? "hidden xl:block" : index >= 4 ? "hidden lg:block" : undefined;

type GalleryWallProps = {
  images: readonly GalleryItem[];
  sectionId: string;
  /** Names the pager. */
  navLabel: string;
  /** Section title, used to name the enlarged view. */
  title: string;
  /** Team-building line per photo src, shown in the enlarged view. */
  phrases?: Readonly<Record<string, string>>;
};

/** Photos per page for this screen, or null until it has been measured. */
function usePageSize() {
  const [pageSize, setPageSize] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setPageSize(pageSizeForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return pageSize;
}

export function GalleryWall({
  images,
  sectionId,
  navLabel,
  title,
  phrases,
}: GalleryWallProps) {
  const labelId = useId();
  const measuredPageSize = usePageSize();
  const pageSize = measuredPageSize ?? MAX_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(images.length / pageSize));

  // Back to the first page whenever the page size or the photo count changes
  const resetKey = `${pageSize}:${images.length}`;
  const [paging, setPaging] = useState({ key: resetKey, page: 0 });
  const page =
    paging.key === resetKey ? Math.min(paging.page, totalPages - 1) : 0;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Photos only drop in after a page turn, not on the first (unseen) render
  const [turned, setTurned] = useState(false);
  const gridRef = useRef<HTMLUListElement>(null);

  if (images.length === 0) {
    return (
      <p className="mt-10 text-sm text-brand-navy/70">
        {galleryPage.wallEmpty}
      </p>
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
    setTurned(true);
    setPaging({ key: resetKey, page: next });
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mt-7 sm:mt-8">
      <ul
        ref={gridRef}
        aria-labelledby={labelId}
        data-animate={turned ? "true" : undefined}
        className={cn("grid", GRID)}
      >
        {visible.map((image, index) => (
          <li
            key={`${image.src}-${page}-${pageSize}`}
            className={cn(
              "photo-drop",
              measuredPageSize === null && PRE_MEASURE_HIDE(index),
            )}
            data-shown="true"
            style={{ "--drop-delay": `${index * 60}ms` } as CSSProperties}
          >
            <GalleryPhotoCard
              image={image}
              index={index}
              sizes={SIZES}
              frame={FRAME}
              onOpen={() => setOpenIndex(start + index)}
            />
          </li>
        ))}
      </ul>

      <GalleryPager
        page={page}
        totalPages={totalPages}
        labelId={labelId}
        navLabel={navLabel}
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
        phraseFor={(image) => phrases?.[image.src] ?? null}
        onIndexChange={setOpenIndex}
        onClose={closeLightbox}
      />
    </div>
  );
}

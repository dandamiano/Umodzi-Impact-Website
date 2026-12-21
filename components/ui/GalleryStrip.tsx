"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { GalleryPhotoCard, captionOf } from "@/components/ui/GalleryPhotoCard";
import { galleryPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { FeaturedPhoto } from "@/types/content";

type GalleryStripProps = {
  images: readonly FeaturedPhoto[];
  /** Section title, used to name the strip and the enlarged view. */
  title: string;
  /** Team-building line per photo src, shown in the enlarged view. */
  phrases?: Readonly<Record<string, string>>;
};

const arrowClass =
  "inline-flex size-9 items-center justify-center rounded-md border-2 border-brand-orange font-display text-base font-semibold text-brand-navy motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0";

/** One sideways-scrolling row of captioned polaroids: swipe, scroll or use the arrows. */
export function GalleryStrip({ images, title, phrases }: GalleryStripProps) {
  const rowRef = useRef<HTMLUListElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [scroll, setScroll] = useState({
    atStart: true,
    atEnd: false,
    progress: 0,
    visible: 1,
  });

  const measure = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const max = row.scrollWidth - row.clientWidth;
    setScroll({
      atStart: row.scrollLeft <= 4,
      atEnd: row.scrollLeft >= max - 4,
      progress: max > 0 ? row.scrollLeft / max : 0,
      visible: row.scrollWidth > 0 ? row.clientWidth / row.scrollWidth : 1,
    });
  }, []);

  // Each polaroid drops in and develops as it comes into view (down the page or along the row)
  useEffect(() => {
    const row = rowRef.current;
    if (
      !row ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    row.dataset.animate = "true";
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const card = entry.target as HTMLElement;
          // Stagger the photos that arrive together
          card.style.setProperty("--drop-delay", `${order * 110}ms`);
          card.dataset.shown = "true";
          order += 1;
          observer.unobserve(card);
        }
      },
      { threshold: 0.1 },
    );
    row.querySelectorAll("li").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [images]);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const frame = requestAnimationFrame(measure);
    row.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  if (images.length === 0) return null;

  // Move by however many photos fit on screen, so each tap shows a fresh set
  const step = (direction: 1 | -1) => {
    const row = rowRef.current;
    const cards = row?.querySelectorAll("li");
    if (!row || !cards || cards.length === 0) return;
    const pitch =
      cards.length > 1
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : cards[0].offsetWidth;
    const perView = Math.max(1, Math.floor((row.clientWidth + 1) / pitch));
    row.scrollBy({ left: direction * perView * pitch, behavior: "smooth" });
  };

  // After closing, bring the last photo viewed into the row and put focus on it
  const closeLightbox = () => {
    const last = openIndex;
    setOpenIndex(null);
    if (last === null) return;
    requestAnimationFrame(() => {
      const button = rowRef.current?.querySelector<HTMLButtonElement>(
        `[data-photo="${images[last]?.src}"]`,
      );
      button
        ?.closest("li")
        ?.scrollIntoView({ block: "nearest", inline: "nearest" });
      button?.focus({ preventScroll: true });
    });
  };

  const thumb = Math.min(1, scroll.visible);

  return (
    <div className="mt-7 sm:mt-8">
      {/* Bleeds to the screen edge on phones so the next photo peeks in */}
      <ul
        ref={rowRef}
        aria-label={title}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 pt-2 pb-4 [scrollbar-width:none] sm:mx-0 sm:scroll-px-1 sm:gap-5 sm:px-1 lg:gap-8 [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, index) => (
          <li
            key={image.src}
            className="photo-drop w-[44%] shrink-0 snap-start sm:w-[calc((100%-2.5rem)/3.2)] lg:w-[calc((100%-6rem)/4.25)]"
          >
            <GalleryPhotoCard
              image={image}
              index={index}
              caption={captionOf(image)}
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 44vw"
              frame="aspect-[4/5]"
              onOpen={() => setOpenIndex(index)}
            />
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-center gap-3 sm:mt-4 sm:gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={scroll.atStart}
          aria-label={galleryPage.stripPrev}
          className={cn(arrowClass, "bg-paper hover:bg-wash-orange")}
        >
          ←
        </button>

        {/* Where you are along the row */}
        <div
          aria-hidden="true"
          className="relative h-1.5 w-28 overflow-hidden rounded-full bg-brand-navy/12 sm:w-40"
        >
          <span
            className="absolute inset-y-0 rounded-full bg-brand-orange"
            style={{
              width: `${thumb * 100}%`,
              left: `${scroll.progress * (1 - thumb) * 100}%`,
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          disabled={scroll.atEnd}
          aria-label={galleryPage.stripNext}
          className={cn(arrowClass, "bg-brand-orange hover:bg-[#e07a00]")}
        >
          →
        </button>
      </div>

      <GalleryLightbox
        images={images}
        index={openIndex}
        label={title}
        captionFor={captionOf}
        phraseFor={(image) => phrases?.[image.src] ?? null}
        onIndexChange={setOpenIndex}
        onClose={closeLightbox}
      />
    </div>
  );
}

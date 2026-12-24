"use client";

import { useEffect, useId, useRef, useState } from "react";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { galleryPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { FeaturedPhoto, GalleryItem } from "@/types/content";

const PULSE_MS = 5200;

type GalleryFilmStripProps = {
  images: readonly FeaturedPhoto[];
  /** Section title, used to name the enlarged view. */
  title: string;
  /** Team-building line per photo src, shown in the enlarged view. */
  phrases?: Readonly<Record<string, string>>;
};

const captionOf = (image: GalleryItem) =>
  "caption" in image && typeof image.caption === "string" ? image.caption : null;

/**
 * Contact sheet on the left, scrapbook frame on the right.
 * Auto-advances; pauses on hover, focus, or reduced motion.
 */
export function GalleryFilmStrip({
  images,
  title,
  phrases,
}: GalleryFilmStripProps) {
  const baseId = useId();
  const labelId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const frameRef = useRef<HTMLButtonElement>(null);
  const active = images[activeIndex] ?? images[0];
  const pulsing =
    !paused && !reducedMotion && openIndex === null && images.length > 1;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pulsing) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
      setProgressKey((key) => key + 1);
    }, PULSE_MS);

    return () => window.clearInterval(timer);
  }, [pulsing, images.length, activeIndex]);

  if (!active || images.length === 0) {
    return null;
  }

  const goTo = (index: number) => {
    setActiveIndex(index);
    setProgressKey((key) => key + 1);
  };

  // After closing, show the last photo viewed in the big frame and put focus back on it
  const closeLightbox = () => {
    const last = openIndex;
    setOpenIndex(null);
    if (last !== null) goTo(last);
    requestAnimationFrame(() => frameRef.current?.focus());
  };

  const step = (delta: number) => {
    if (images.length === 0) return;
    setActiveIndex(
      (current) => (current + delta + images.length) % images.length,
    );
    setProgressKey((key) => key + 1);
  };

  return (
    <div
      className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <ul
        role="listbox"
        aria-label="Gallery moments"
        aria-activedescendant={`${baseId}-thumb-${activeIndex}`}
        className="grid h-full grid-cols-4 content-start gap-2 sm:gap-2.5 lg:grid-rows-[repeat(3,minmax(0,1fr))] lg:content-stretch"
      >
        {images.map((image, index) => {
          const selected = index === activeIndex;

          return (
            <li key={image.src} className="min-h-0 min-w-0">
              <button
                id={`${baseId}-thumb-${index}`}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => goTo(index)}
                className={cn(
                  "group relative block w-full overflow-hidden bg-mist text-left outline-offset-4 lg:h-full",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange",
                  selected
                    ? "ring-2 ring-brand-orange ring-offset-2 ring-offset-paper"
                    : "ring-1 ring-brand-navy/10 hover:ring-brand-orange/60",
                )}
              >
                <GalleryImage
                  image={image}
                  decorative
                  sizes="(min-width: 1024px) 8vw, 24vw"
                  className="aspect-square h-auto w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.04] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                />
                <span
                  className={cn(
                    "absolute top-1 left-1 px-1 font-display text-[0.55rem] font-semibold tabular-nums",
                    selected
                      ? "bg-brand-orange text-brand-navy"
                      : "bg-paper/90 text-brand-navy/70",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="sr-only">{image.caption}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div>
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-3 translate-x-3 translate-y-3 -rotate-2 bg-wash-teal/75"
          />
          <figure className="gallery-polaroid relative rotate-1 border border-brand-navy/10 bg-paper p-2.5 pb-7 shadow-[0_18px_36px_rgb(49_65_114/0.14)] sm:p-3 sm:pb-8">
          <span className="gallery-tape absolute -top-1.5 left-[16%] z-10 -rotate-6" />
          <span className="gallery-tape absolute -top-1 right-[12%] z-10 rotate-8 scale-90" />
          <button
            ref={frameRef}
            key={active.src}
            type="button"
            onClick={() => setOpenIndex(activeIndex)}
            aria-label={`${galleryPage.enlargeLabel}: ${active.caption}`}
            className="group/frame relative block w-full cursor-zoom-in overflow-hidden bg-mist text-left ring-1 ring-brand-navy/10 outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange motion-safe:animate-[home-rise_0.45s_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <GalleryImage
              image={active}
              decorative
              sizes="(min-width: 1024px) 42vw, 90vw"
              className="aspect-[16/10] h-auto w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 group-hover/frame:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="absolute top-2 right-2 inline-flex items-center gap-1.5 border border-brand-orange/70 bg-paper/95 px-2 py-1 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase opacity-0 motion-safe:transition-opacity group-hover/frame:opacity-100 group-focus-visible/frame:opacity-100"
            >
              <span className="size-1.5 rotate-45 bg-brand-orange" />
              {galleryPage.enlargeLabel}
            </span>
            {images.length > 1 ? (
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-navy/10"
              >
                <span
                  key={`${progressKey}-${pulsing ? "live" : "paused"}`}
                  className={cn(
                    "block h-full origin-left bg-brand-orange",
                    pulsing
                      ? "w-full motion-safe:animate-[team-progress_5.2s_linear_both]"
                      : "w-0",
                  )}
                />
              </div>
            ) : null}
          </button>
          <figcaption
            id={labelId}
            className="mt-3 text-center font-serif text-lg leading-snug text-brand-navy sm:text-xl"
          >
            {active.caption}
          </figcaption>
        </figure>
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <p className="font-display text-[0.62rem] font-semibold tracking-[0.14em] text-brand-navy/45 uppercase">
            Now showing · {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
            {pulsing ? " · Live" : paused || reducedMotion ? " · Paused" : null}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous moment"
              onClick={() => step(-1)}
              className="inline-flex min-h-10 min-w-10 items-center justify-center border border-brand-navy/20 bg-paper font-display text-base font-semibold text-brand-navy outline-offset-4 hover:border-brand-orange/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next moment"
              aria-describedby={labelId}
              onClick={() => step(1)}
              className="inline-flex min-h-10 min-w-10 items-center justify-center border border-brand-navy bg-brand-navy font-display text-base font-semibold text-brand-orange outline-offset-4 hover:bg-brand-navy/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
            >
              →
            </button>
          </div>
        </div>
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

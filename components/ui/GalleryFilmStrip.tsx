"use client";

import { useEffect, useId, useState } from "react";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { cn } from "@/lib/utils";
import type { FeaturedPhoto } from "@/types/content";

const PULSE_MS = 5200;

type GalleryFilmStripProps = {
  images: readonly FeaturedPhoto[];
};

/**
 * Contact sheet on the left, scrapbook frame on the right.
 * Auto-advances; pauses on hover, focus, or reduced motion.
 */
export function GalleryFilmStrip({ images }: GalleryFilmStripProps) {
  const baseId = useId();
  const labelId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const active = images[activeIndex] ?? images[0];
  const pulsing = !paused && !reducedMotion && images.length > 1;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (activeIndex > images.length - 1) {
      setActiveIndex(0);
    }
  }, [activeIndex, images.length]);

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

  const step = (delta: number) => {
    if (images.length === 0) return;
    setActiveIndex(
      (current) => (current + delta + images.length) % images.length,
    );
    setProgressKey((key) => key + 1);
  };

  return (
    <div
      className="grid items-stretch gap-6 lg:grid-cols-[minmax(16rem,0.78fr)_minmax(0,1.22fr)] lg:gap-8"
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
        className="grid h-full grid-cols-3 content-start gap-2 sm:gap-2.5"
      >
        {images.map((image, index) => {
          const selected = index === activeIndex;

          return (
            <li key={image.src} className="min-w-0">
              <button
                id={`${baseId}-thumb-${index}`}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => goTo(index)}
                className={cn(
                  "group relative block w-full overflow-hidden bg-mist text-left outline-offset-4",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange",
                  selected
                    ? "ring-2 ring-brand-orange ring-offset-2 ring-offset-paper"
                    : "ring-1 ring-brand-navy/10 hover:ring-brand-orange/60",
                )}
              >
                <GalleryImage
                  image={image}
                  decorative
                  sizes="(min-width: 1024px) 10vw, 30vw"
                  className="aspect-square h-auto w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.04]"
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
          <div
            key={active.src}
            className="relative overflow-hidden bg-mist ring-1 ring-brand-navy/10 motion-safe:animate-[home-rise_0.45s_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <GalleryImage
              image={active}
              sizes="(min-width: 1024px) 42vw, 90vw"
              className="aspect-[16/10] h-auto w-full object-cover object-center"
            />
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
          </div>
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
    </div>
  );
}

"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { homePage } from "@/lib/constants";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";
import type { FeaturedPhoto } from "@/types/content";

const AUTO_ADVANCE_MS = 3800;

type PhotographFeatureProps = {
  titleId: string;
  lead?: FeaturedPhoto;
  supports: readonly FeaturedPhoto[];
  cta: {
    href: string;
    label: string;
  };
};

/**
 * Field notes — film-leader plate + full-bleed contact strip.
 * Frames auto-scroll with captions; active frame lifts.
 */
export function PhotographFeature({
  titleId,
  lead,
  supports,
  cta,
}: PhotographFeatureProps) {
  const photos = [...(lead ? [lead] : []), ...supports];
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const labelId = useId();
  const { ref, enhanced, visible } = useScrollReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px",
  });

  const unitPhotos = useMemo(() => {
    if (photos.length === 0) {
      return [];
    }

    const copies = Math.max(3, Math.ceil(8 / photos.length));
    return Array.from({ length: copies }, () => photos).flat();
  }, [photos]);

  useEffect(() => {
    if (activeIndex >= photos.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, photos.length]);

  useEffect(() => {
    if (photos.length < 2 || paused) {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % photos.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [photos.length, paused]);

  if (photos.length === 0) {
    return null;
  }

  const active = photos[Math.min(activeIndex, photos.length - 1)]!;

  const renderGroup = (keyPrefix: string, decorative: boolean) => (
    <ul
      key={keyPrefix}
      className="photo-strip-group"
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : "Featured photographs"}
    >
      {unitPhotos.map((photo, index) => {
        const photoIndex = index % photos.length;
        const selected = photoIndex === activeIndex;
        const frame = String(photoIndex + 1).padStart(2, "0");

        return (
          <li key={`${keyPrefix}-${photo.src}-${index}`} className="photo-strip-item">
            <button
              type="button"
              tabIndex={decorative ? -1 : undefined}
              aria-pressed={decorative ? undefined : selected}
              aria-label={`Show ${photo.caption}`}
              aria-describedby={!decorative && selected ? labelId : undefined}
              onClick={() => setActiveIndex(photoIndex)}
              className={cn(
                "group relative block w-[9.75rem] text-left outline-offset-4 motion-safe:transition-[transform,box-shadow,opacity,filter] motion-safe:duration-500 sm:w-[11.5rem] lg:w-[13rem]",
                selected
                  ? "z-10 -translate-y-3"
                  : "opacity-75 hover:opacity-100 hover:-translate-y-1.5",
              )}
            >
              <span
                className={cn(
                  "relative block border bg-paper p-1.5 pb-2 shadow-[0_12px_26px_rgb(49_65_114/0.14)] sm:p-2 sm:pb-2.5",
                  selected
                    ? "border-brand-orange shadow-[0_20px_36px_rgb(49_65_114/0.22)]"
                    : "border-brand-navy/12",
                )}
              >
                {selected ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute top-1 left-1 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-brand-orange"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-1 right-1 z-10 h-2.5 w-2.5 border-t-2 border-r-2 border-brand-orange"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1 z-10 h-2.5 w-2.5 border-b-2 border-l-2 border-brand-orange"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-1 bottom-1 z-10 h-2.5 w-2.5 border-r-2 border-b-2 border-brand-orange"
                    />
                  </>
                ) : null}

                <div className="overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                  <GalleryImage
                    image={photo}
                    priority={!decorative && index < photos.length}
                    sizes="(min-width: 1024px) 13vw, 40vw"
                    className={cn(
                      "aspect-[4/5] h-auto w-full object-cover motion-safe:transition-[transform,filter] motion-safe:duration-700",
                      selected
                        ? "scale-[1.03]"
                        : "grayscale-[0.25] group-hover:grayscale-0 group-hover:scale-[1.04]",
                    )}
                  />
                </div>

                <div className="mt-1.5 space-y-0.5 px-0.5 text-center">
                  <span
                    className={cn(
                      "block font-display text-[0.5rem] font-semibold tracking-[0.16em] uppercase",
                      selected ? "text-brand-orange" : "text-brand-navy/35",
                    )}
                  >
                    {frame}
                  </span>
                  <span
                    className={cn(
                      "block truncate font-display text-[0.65rem] font-medium tracking-wide sm:text-[0.7rem]",
                      selected ? "text-brand-navy" : "text-brand-navy/55",
                    )}
                  >
                    {photo.caption}
                  </span>
                </div>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      className={cn(
        "photos-reveal relative isolate overflow-x-clip bg-paper pt-10 pb-12 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16",
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,color-mix(in_srgb,var(--color-brand-orange)_22%,transparent),transparent_46%),radial-gradient(ellipse_at_88%_100%,color-mix(in_srgb,var(--color-brand-green)_12%,transparent),transparent_48%)]" />
        <span className="absolute top-14 right-[10%] size-2.5 rotate-45 bg-brand-orange/55" />
        <span className="absolute bottom-20 left-[8%] hidden size-8 rotate-6 rounded-full border border-dashed border-brand-navy/15 sm:block" />
      </div>

      <Container className="relative">
        {/* One film unit — caption plate + live strip */}
        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <header className="photos-header relative">
            <div className="relative flex border-b border-brand-navy/10">
              <div
                aria-hidden="true"
                className="flex w-7 shrink-0 flex-col items-center justify-between gap-2 bg-brand-navy py-3 sm:w-8 sm:py-4"
              >
                {Array.from({ length: 7 }).map((_, index) => (
                  <span
                    key={index}
                    className="h-2.5 w-3.5 rounded-[1px] bg-paper/90 sm:h-3 sm:w-4"
                  />
                ))}
              </div>

              <div className="relative min-w-0 flex-1 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase sm:text-[0.65rem]">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rotate-45 bg-brand-orange"
                    />
                    {homePage.photographsStamp}
                  </span>
                  <span className="font-display text-[0.55rem] font-semibold tracking-[0.18em] text-brand-navy/30 uppercase">
                    Roll 03
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-4 sm:mt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                  <h2
                    id={titleId}
                    className="min-w-0 font-billboard text-[clamp(1.65rem,3.6vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.08]"
                  >
                    <span>{homePage.photographsTitleLead} </span>
                    <span className="text-brand-orange">
                      {homePage.photographsTitlePunch}
                    </span>
                  </h2>

                  <ButtonLink
                    href={cta.href}
                    variant="primary"
                    size="large"
                    className="shrink-0 self-start sm:self-end"
                  >
                    {cta.label}
                  </ButtonLink>
                </div>

                <p className="relative mt-4 max-w-3xl border-l-2 border-brand-orange/70 pl-3.5 font-serif text-base leading-snug text-brand-navy/80 sm:mt-5 sm:pl-4 sm:text-lg lg:max-w-none lg:text-xl lg:whitespace-nowrap">
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 left-3 font-display text-2xl leading-none text-brand-orange/45"
                  >
                    “
                  </span>
                  {homePage.photographsLede}
                </p>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-brand-navy/20"
                />
              </div>
            </div>
          </header>

          <div
            className="photos-strip relative bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-mist)_88%,white),color-mix(in_srgb,var(--color-brand-navy)_4%,var(--color-paper)))]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="flex items-center justify-between gap-3 px-4 pt-3 sm:px-5 sm:pt-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rotate-45 bg-brand-orange"
                />
                <span className="font-display text-[0.55rem] font-semibold tracking-[0.18em] text-brand-navy/45 uppercase">
                  Live strip
                </span>
              </div>
              <span className="shrink-0 font-display text-[0.55rem] tracking-[0.14em] text-brand-teal/55 uppercase">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")} frames
              </span>
            </div>

            <div className="photo-strip relative">
              <div className="photo-strip-track">
                {renderGroup("a", false)}
                {renderGroup("b", true)}
              </div>
            </div>

            <p id={labelId} className="sr-only">
              {active.caption}
            </p>

            <div
              aria-hidden="true"
              className="flex items-center justify-between gap-2 border-t border-brand-navy/10 bg-brand-navy px-3 py-1.5 sm:px-4"
            >
              {Array.from({ length: 18 }).map((_, index) => (
                <span
                  key={index}
                  className="h-2 w-2.5 shrink-0 rounded-[1px] bg-paper/85 sm:h-2.5 sm:w-3"
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

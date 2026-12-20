"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { homePage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { FeaturedPhoto } from "@/types/content";

const TILTS = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1"] as const;

type PhotographFeatureProps = {
  titleId: string;
  lead?: FeaturedPhoto;
  supports: readonly FeaturedPhoto[];
  cta: {
    href: string;
    label: string;
  };
};

export function PhotographFeature({
  titleId,
  lead,
  supports,
  cta,
}: PhotographFeatureProps) {
  const photos = useMemo(
    () => [...(lead ? [lead] : []), ...supports],
    [lead, supports],
  );
  const [stopped, setStopped] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  const unitPhotos = useMemo(() => {
    if (photos.length === 0) {
      return [];
    }

    // Repeat until one unit is wider than any screen, so the loop never shows a gap.
    const copies = Math.max(1, Math.ceil(12 / photos.length));
    return Array.from({ length: copies }, () => photos).flat();
  }, [photos]);

  // Spotlight the card nearest the middle of the strip as it scrolls past.
  // Marks the card with data-center directly, so the strip never re-renders.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    let frame = 0;
    let last = 0;
    let current: HTMLElement | null = null;

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      if (time - last < 120) return;
      last = time;

      const box = strip.getBoundingClientRect();
      const middle = box.left + box.width / 2;
      let best: HTMLElement | null = null;
      let bestDistance = Infinity;

      for (const card of strip.querySelectorAll<HTMLElement>("[data-strip-card]")) {
        const rect = card.getBoundingClientRect();
        if (rect.right < box.left || rect.left > box.right) continue;
        const distance = Math.abs(rect.left + rect.width / 2 - middle);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = card;
        }
      }

      if (best !== current) {
        current?.removeAttribute("data-center");
        best?.setAttribute("data-center", "true");
        current = best;
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        if (!frame) frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    observer.observe(strip);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      current?.removeAttribute("data-center");
    };
  }, [unitPhotos]);

  const stepTween = useRef(0);

  /** Move the strip one card forward (1) or back (-1), whether playing or paused. */
  const step = useCallback((direction: 1 | -1) => {
    const strip = stripRef.current;
    const track = strip?.querySelector<HTMLElement>(".photo-strip-track");
    const cards = strip?.querySelectorAll<HTMLElement>(".photo-strip-group:first-child [data-strip-card]");
    if (!strip || !track || !cards || cards.length < 2) return;

    const cardStep = cards[1]!.offsetLeft - cards[0]!.offsetLeft;
    const animation = track.getAnimations()[0];

    // Reduced motion: the strip is a plain scroller, so scroll it instead.
    if (!animation) {
      strip.scrollBy({ left: direction * cardStep, behavior: "smooth" });
      return;
    }

    const duration = Number(animation.effect?.getComputedTiming().duration) || 0;
    const groupWidth = track.scrollWidth / 2;
    if (!duration || !groupWidth) return;

    const delta = (direction * cardStep * duration) / groupWidth;
    const start = Number(animation.currentTime) || 0;
    const began = performance.now();
    cancelAnimationFrame(stepTween.current);

    const ease = (t: number) => 1 - (1 - t) ** 3;
    const frame = (now: number) => {
      const t = Math.min(1, (now - began) / 450);
      animation.currentTime = (((start + delta * ease(t)) % duration) + duration) % duration;
      if (t < 1) stepTween.current = requestAnimationFrame(frame);
    };
    stepTween.current = requestAnimationFrame(frame);
  }, []);

  useEffect(() => () => cancelAnimationFrame(stepTween.current), []);

  if (photos.length === 0) {
    return null;
  }

  const renderGroup = (keyPrefix: string, decorative: boolean) => (
    <ul
      key={keyPrefix}
      className="photo-strip-group"
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : "Photographs from our team days"}
    >
      {unitPhotos.map((photo, index) => {
        // Only the first pass of the first group is reachable by keyboard and screen readers.
        const repeat = decorative || index >= photos.length;
        const tilt = TILTS[index % TILTS.length];

        return (
          <li
            key={`${keyPrefix}-${photo.src}-${index}`}
            className="photo-strip-item"
            aria-hidden={!decorative && repeat ? true : undefined}
          >
            <Link
              href={cta.href}
              data-strip-card
              tabIndex={repeat ? -1 : undefined}
              aria-label={repeat ? undefined : `${photo.caption}: open the gallery`}
              className={cn(
                "gallery-polaroid group relative block w-[10.5rem] border border-brand-navy/10 bg-paper p-2 pb-5 opacity-75 shadow-[0_4px_10px_rgb(49_65_114/0.10)] outline-offset-4 motion-safe:transition-[translate,scale,rotate,opacity,box-shadow] motion-safe:duration-700 motion-safe:ease-out hover:-translate-y-2 hover:rotate-0 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal sm:w-[12.5rem] sm:p-2.5 sm:pb-6 lg:w-[14rem]",
                // Centre spotlight (set by the effect above).
                "data-[center=true]:z-10 data-[center=true]:-translate-y-5 data-[center=true]:scale-[1.14] data-[center=true]:rotate-0 data-[center=true]:opacity-100 data-[center=true]:shadow-[0_20px_40px_rgb(49_65_114/0.26)]",
                tilt,
              )}
            >
              <span
                className={cn(
                  "gallery-tape absolute -top-1 z-10 h-2.5 w-9",
                  index % 2 === 0 ? "left-3 -rotate-6" : "right-3 rotate-6",
                )}
                aria-hidden="true"
              />
              <span className="block overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                <GalleryImage
                  image={photo}
                  priority={!repeat && index < 4}
                  sizes="(min-width: 1024px) 14rem, (min-width: 640px) 12.5rem, 10.5rem"
                  className="aspect-[4/5] h-auto w-full object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-[1.04]"
                />
              </span>
              <span className="mt-2 block text-center font-display text-[0.7rem] font-medium tracking-wide text-brand-navy/70 group-hover:text-brand-navy group-data-[center=true]:text-brand-navy sm:text-xs">
                {photo.caption}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section
      aria-labelledby={titleId}
      className="relative isolate overflow-x-clip bg-paper pt-10 pb-12 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-brand-orange)_24%,transparent),transparent)]" />
        <span className="absolute top-12 right-[10%] size-2.5 rotate-12 bg-brand-orange/55" />
        <span className="absolute bottom-16 left-[8%] hidden size-8 rotate-6 rounded-full border border-dashed border-brand-navy/15 sm:block" />
      </div>

      <Container className="relative">
        {/* Phones: title, subtitle, then button. Wider screens: button beside the title. */}
        <header className="home-rise grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-x-6">
          <span
            className="gallery-stamp mb-2 inline-block justify-self-start -rotate-2 border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase sm:col-span-2"
            aria-hidden="true"
          >
            {homePage.photographsStamp}
          </span>
          <h2
            id={titleId}
            className="font-display text-[clamp(1.35rem,5.8vw,1.7rem)] font-medium tracking-tight text-brand-navy sm:col-start-1 sm:row-start-2 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
          >
            <span className="whitespace-nowrap">
              {homePage.photographsTitleLead}{" "}
              <span className="gallery-punch relative inline-block">
                {homePage.photographsTitlePunch}
              </span>
            </span>
          </h2>
          <p className="mt-2 font-serif text-lg leading-snug text-brand-navy/75 sm:col-span-2 sm:row-start-3 sm:text-xl md:whitespace-nowrap">
            {homePage.photographsLede}
          </p>
          <ButtonLink
            href={cta.href}
            variant="secondary"
            className="mt-4 shrink-0 justify-self-start sm:col-start-2 sm:row-start-2 sm:mt-0"
          >
            {cta.label}
          </ButtonLink>
        </header>
      </Container>

      <div
        ref={stripRef}
        className={cn("photo-strip relative mt-8 sm:mt-10", stopped && "is-paused")}
      >
        <div className="photo-strip-track">
          {renderGroup("a", false)}
          {renderGroup("b", true)}
        </div>
      </div>

      <Container className="relative mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label={homePage.photographsPrev}
          className="inline-flex min-h-9 items-center gap-1.5 border border-brand-navy/20 bg-paper px-3 font-display text-xs font-medium text-brand-navy/75 motion-safe:transition-colors hover:border-brand-teal hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
        >
          <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={2.25} />
        </button>
        <button
          type="button"
          onClick={() => setStopped((value) => !value)}
          aria-pressed={stopped}
          className="inline-flex min-h-9 items-center gap-1.5 border border-brand-navy/20 bg-paper px-3 font-display text-xs font-medium text-brand-navy/75 motion-safe:transition-colors hover:border-brand-teal hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal motion-reduce:hidden"
        >
          {stopped ? (
            <Play aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
          ) : (
            <Pause aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
          )}
          {stopped ? homePage.photographsPlay : homePage.photographsPause}
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label={homePage.photographsNext}
          className="inline-flex min-h-9 items-center gap-1.5 border border-brand-navy/20 bg-paper px-3 font-display text-xs font-medium text-brand-navy/75 motion-safe:transition-colors hover:border-brand-teal hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
        >
          <ChevronRight aria-hidden="true" className="size-4" strokeWidth={2.25} />
        </button>
      </Container>
    </section>
  );
}

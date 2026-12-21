"use client";

import { useEffect, useState } from "react";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { galleryPhoto } from "@/data/gallery";
import { team } from "@/data/team";
import { aboutPage } from "@/lib/constants";
import { cn } from "@/lib/utils";

const AUTO_ADVANCE_MS = 5200;

const members = team.flatMap((member) => {
  const photo = galleryPhoto(member.photo);
  return photo ? [{ ...member, image: photo }] : [];
});

/** About › The crew: one person at a time, polaroid beside their words. */
export function TeamShowcase() {
  const total = members.length;
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovering, setHovering] = useState(false);
  const paused = stopped || hovering;

  useEffect(() => {
    if (total < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // An interval (not a one-shot timeout) so a tick skipped while the tab is
    // hidden does not stop the rotation for good.
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((current) => (current + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [total, paused, active]);

  if (total === 0) return null;

  const member = members[active];
  const goTo = (index: number) => setActive((index + total) % total);

  return (
    <div
      className="home-rise mt-10 border border-brand-navy/12 bg-paper shadow-[0_14px_32px_rgb(49_65_114/0.1)] sm:mt-12"
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHovering(false);
        }
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-dashed border-brand-navy/15 px-5 py-3 sm:px-7">
        <span className="font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-navy/50 uppercase sm:text-[0.65rem]">
          {aboutPage.teamAside}
        </span>
        <span className="font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange tabular-nums">
          {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Announce only changes the visitor makes, not every auto-advance. */}
      <div
        aria-live={paused ? "polite" : "off"}
        className="flex flex-col gap-6 px-5 pt-8 pb-6 sm:px-7 lg:flex-row lg:items-center lg:gap-12 lg:px-10 lg:py-10"
      >
        <div className="relative mx-auto w-[18rem] shrink-0 sm:w-[20rem] lg:mx-0 lg:w-[22rem]">
          <div
            aria-hidden="true"
            className="absolute inset-2.5 translate-x-2 translate-y-2 rotate-3 bg-wash-teal"
          />
          <figure className="gallery-polaroid relative -rotate-1 border border-brand-navy/10 bg-paper p-1.5 pb-4 sm:p-2 sm:pb-5 shadow-[0_16px_32px_rgb(49_65_114/0.18)]">
            <span
              aria-hidden="true"
              className="gallery-tape absolute -top-1.5 left-[14%] z-10 -rotate-8 scale-90"
            />
            <span
              aria-hidden="true"
              className="gallery-tape absolute -top-1 right-[12%] z-10 rotate-10 scale-75"
            />
            <div className="relative overflow-hidden bg-mist ring-1 ring-brand-navy/10">
              <GalleryImage
                key={member.id}
                image={{ ...member.image, alt: `${member.name}, ${member.role}` }}
                sizes="(min-width: 1024px) 22rem, 20rem"
                className="h-[15.5rem] w-full object-cover object-center sm:h-[17rem] lg:h-[18rem] motion-safe:animate-[home-rise_0.55s_cubic-bezier(0.22,1,0.36,1)_both]"
              />
            </div>
          </figure>
          <span
            aria-hidden="true"
            className="absolute top-[36%] -right-1.5 size-2 rotate-45 bg-brand-orange"
          />
        </div>

        <div
          key={member.id}
          className="min-w-0 flex-1 motion-safe:animate-[home-rise_0.55s_cubic-bezier(0.22,1,0.36,1)_both]"
        >
          <span className="gallery-stamp inline-block rotate-[-4deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.62rem] font-semibold tracking-[0.14em] text-brand-orange uppercase">
            {member.role}
          </span>
          <h3 className="mt-4 font-display text-2xl font-medium tracking-tight text-brand-navy sm:text-3xl">
            {member.name}
          </h3>
          <p className="mt-3 max-w-xl font-serif text-lg leading-snug text-brand-navy/80 sm:text-xl">
            {member.statement}
          </p>
          <blockquote className="mt-5 max-w-lg border-l-2 border-brand-orange/70 pl-4 font-serif text-lg leading-snug text-brand-teal italic sm:text-xl">
            “{member.quote}”
          </blockquote>

          <CarouselControls
            items={members.map((item) => item.name)}
            active={active}
            stopped={stopped}
            onGoTo={goTo}
            onToggle={() => setStopped((value) => !value)}
            labels={{
              prev: aboutPage.teamPrev,
              next: aboutPage.teamNext,
              pause: aboutPage.teamPause,
              play: aboutPage.teamPlay,
              goTo: aboutPage.teamGoTo,
            }}
            className="mt-7"
          />

          <div aria-hidden="true" className="mt-4 h-1 overflow-hidden bg-brand-navy/10">
            <span
              key={`${member.id}-${paused}`}
              className={cn(
                "block h-full origin-left bg-brand-orange",
                paused
                  ? "scale-x-0"
                  : "motion-safe:animate-[team-progress_5.2s_linear_both]",
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

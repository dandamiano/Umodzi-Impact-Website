"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { aboutTeamHighlights } from "@/data/gallery";
import { aboutPage } from "@/lib/constants";
import { cn } from "@/lib/utils";

const AUTO_ADVANCE_MS = 5200;

export function AboutTeamShowcase() {
  const members = aboutTeamHighlights;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = members.length;

  useEffect(() => {
    if (total < 2 || paused) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [total, paused, activeIndex]);

  if (total === 0) return null;

  const member = members[activeIndex];

  const goPrev = () =>
    setActiveIndex((current) => (current - 1 + total) % total);
  const goNext = () => setActiveIndex((current) => (current + 1) % total);

  return (
    <section
      aria-labelledby="about-team-heading"
      className="relative isolate overflow-x-clip bg-paper py-12 sm:py-14 lg:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,color-mix(in_srgb,var(--color-brand-orange)_12%,transparent),transparent_44%),radial-gradient(ellipse_at_90%_100%,color-mix(in_srgb,var(--color-brand-teal)_10%,transparent),transparent_48%)]" />
      </div>

      <Container className="relative">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {aboutPage.teamStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="relative border-b border-brand-navy/10 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
            />

            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
              <h2
                id="about-team-heading"
                className="font-billboard text-[clamp(1.55rem,3.4vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]"
              >
                {aboutPage.teamTitle}
              </h2>
              <span className="pb-1 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-navy/45 uppercase sm:text-[0.65rem]">
                One voice at a time
              </span>
            </div>

            <p className="relative mt-3 max-w-xl border-l-2 border-brand-orange/70 pl-3.5 font-serif text-lg leading-snug text-brand-navy/80 sm:mt-4 sm:pl-4 sm:text-xl">
              {aboutPage.teamLede}
            </p>
          </div>

          <div
            className="flex flex-col bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-mist)_50%,white),var(--color-paper))] lg:flex-row lg:items-center lg:gap-8 lg:px-6 lg:py-6"
            aria-live="polite"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setPaused(false);
              }
            }}
          >
            <div className="relative shrink-0 px-4 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4 lg:px-0 lg:py-0">
              <div className="relative mx-auto w-[18rem] sm:w-[20rem] lg:mx-0 lg:w-[22rem]">
                <div className="absolute inset-2.5 translate-x-2 translate-y-2 rotate-[3deg] bg-wash-teal/70" />
                <div className="gallery-polaroid relative -rotate-[1deg] border border-white/85 bg-paper p-1.5 pb-4 shadow-[0_16px_32px_rgb(0_0_0/0.24)] sm:p-2 sm:pb-5">
                  <span className="gallery-tape absolute -top-1 left-[14%] z-10 -rotate-8 scale-90" />
                  <span className="gallery-tape absolute -top-0.5 right-[12%] z-10 rotate-[10deg] scale-75 opacity-90" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 left-1.5 z-20 h-3 w-3 border-t border-l border-brand-orange/85"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1.5 bottom-4 z-20 h-3 w-3 border-r border-b border-brand-orange/85"
                  />

                  <div className="relative overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                    <GalleryImage
                      key={member.id}
                      image={member.photo}
                      sizes="(min-width: 1024px) 22rem, 20rem"
                      className="h-[15.5rem] w-full object-cover object-center motion-safe:animate-[home-rise_0.55s_cubic-bezier(0.22,1,0.36,1)_both] sm:h-[17rem] lg:h-[18rem]"
                    />
                    <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 border border-brand-orange/70 bg-paper/95 px-2.5 py-1 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_35%,transparent)] backdrop-blur-[2px]">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rotate-45 bg-brand-orange"
                      />
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                <span className="absolute -right-1.5 top-[36%] size-2 rotate-45 bg-brand-orange" />
                <span className="absolute -bottom-1 left-[16%] size-2 rounded-full border border-brand-navy/25" />
              </div>
            </div>

            <div
              key={member.id}
              className="relative flex min-w-0 flex-1 flex-col justify-center px-5 pt-2 pb-6 motion-safe:animate-[home-rise_0.55s_cubic-bezier(0.22,1,0.36,1)_both] sm:px-6 sm:pt-3 sm:pb-7 lg:px-0 lg:py-0"
            >
              <div className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="size-2 rotate-45 bg-brand-orange"
                />
                <p className="font-display text-[0.72rem] font-semibold tracking-[0.16em] text-brand-orange uppercase sm:text-[0.8rem]">
                  {member.role}
                </p>
              </div>

              <h3 className="mt-3 font-billboard text-[clamp(1.45rem,3vw,2.2rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]">
                {member.name}
              </h3>

              <p className="mt-4 max-w-xl text-justify font-serif text-lg leading-snug text-brand-navy/85 sm:text-xl">
                {member.statement}
              </p>

              <p className="mt-4 max-w-lg border-l-2 border-brand-orange/60 pl-3.5 font-serif text-base italic leading-snug text-brand-teal sm:pl-4 sm:text-lg">
                “{member.quote}”
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
                <Button
                  type="button"
                  variant="secondary"
                  size="large"
                  onClick={goPrev}
                  aria-label="Previous team member"
                  className="px-4 sm:px-5"
                >
                  ← Prev
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="large"
                  onClick={goNext}
                  aria-label="Next team member"
                  className="px-4 sm:px-5"
                >
                  Next →
                </Button>

                <div className="ml-auto flex items-center gap-2">
                  {members.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Show ${item.name}`}
                      aria-current={index === activeIndex ? "true" : undefined}
                      onClick={() => setActiveIndex(index)}
                      className={cn(
                        "size-2.5 rotate-45 border border-brand-navy/20 motion-safe:transition-colors",
                        index === activeIndex
                          ? "border-brand-orange bg-brand-orange"
                          : "bg-paper hover:bg-brand-navy/20",
                      )}
                    />
                  ))}
                </div>
              </div>

              <div
                aria-hidden="true"
                className="mt-5 h-1 overflow-hidden bg-brand-navy/10"
              >
                <span
                  key={`${member.id}-progress`}
                  className={cn(
                    "block h-full origin-left bg-brand-orange",
                    !paused &&
                      "motion-safe:animate-[team-progress_5.2s_linear_both]",
                  )}
                  style={paused ? { transform: "scaleX(0)" } : undefined}
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

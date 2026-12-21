"use client";

import { CarouselControls } from "@/components/ui/CarouselControls";
import { GalleryImage } from "@/components/ui/GalleryImage";
import type { ApproachStep } from "@/data/approach";
import { aboutPage } from "@/lib/constants";
import { useAutoCarousel } from "@/lib/use-auto-carousel";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/content";

type ApproachStepsProps = {
  steps: readonly (ApproachStep & { image?: GalleryItem })[];
};

/**
 * How we work cards. Below xl: an auto-advancing row (no scrollbar) with
 * previous / pause / next controls and step dots. At xl: five across.
 * The row is `relative` so each card's offsetLeft is measured from it.
 */
export function ApproachSteps({ steps }: ApproachStepsProps) {
  const { trackRef, trackProps, active, stopped, setStopped, goTo } =
    useAutoCarousel<HTMLOListElement>();

  return (
    <>
      <ol
        ref={trackRef}
        aria-label="Five ideas, in the order of the day"
        {...trackProps}
        className="relative -mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-3 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-10 lg:scroll-px-10 lg:gap-5 lg:px-10 xl:mx-0 xl:grid xl:grid-cols-5 xl:gap-6 xl:overflow-visible xl:px-0 xl:pb-0"
      >
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;

          return (
            <li
              key={step.id}
              className="home-rise relative w-[74%] shrink-0 snap-start sm:w-[42%] lg:w-[30%] xl:w-auto"
              style={{ animationDelay: `${60 + index * 60}ms` }}
            >
              <article
                className={cn(
                  "group gallery-polaroid relative flex h-full flex-col bg-paper p-2.5 pb-6 shadow-[0_2px_4px_rgb(49_65_114/0.06),0_12px_28px_rgb(49_65_114/0.1)] ring-1 ring-brand-navy/8",
                  "motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_4px_8px_rgb(49_65_114/0.08),0_22px_40px_rgb(49_65_114/0.16)]",
                  index % 2 === 0
                    ? "xl:-rotate-[0.75deg]"
                    : "xl:rotate-[0.75deg]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "gallery-tape absolute -top-1.5 z-10 h-2.5 w-11",
                    index % 2 === 0
                      ? "left-[18%] -rotate-6"
                      : "right-[16%] rotate-6",
                  )}
                />

                {/* Photo with the step number and the moment of the day pinned on it */}
                <div className="relative overflow-hidden bg-mist">
                  {step.image ? (
                    <GalleryImage
                      image={step.image}
                      sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 30vw, (min-width: 640px) 42vw, 74vw"
                      className="aspect-[5/4] h-auto w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="aspect-[5/4]" />
                  )}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-navy/55 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="gallery-stamp absolute top-2.5 left-2.5 flex size-9 -rotate-6 items-center justify-center bg-brand-orange font-display text-xs font-semibold text-brand-navy shadow-[0_4px_10px_rgb(0_0_0/0.18)]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="absolute bottom-2.5 left-2.5 font-display text-[0.65rem] font-semibold tracking-[0.14em] text-white uppercase drop-shadow-[0_1px_2px_rgb(0_0_0/0.4)]">
                    {step.moment}
                  </p>
                </div>

                <div className="flex flex-1 flex-col px-2 pt-4">
                  <h3 className="font-display text-lg leading-tight font-medium tracking-tight text-brand-navy group-hover:text-brand-teal xl:text-xl">
                    {step.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-2.5 block h-0.5 w-8 bg-brand-orange motion-safe:transition-[width] motion-safe:duration-300 group-hover:w-12"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-brand-navy/70">
                    {step.summary}
                  </p>
                </div>
              </article>

              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="absolute top-[28%] -right-6 z-10 hidden w-6 items-center xl:flex"
                >
                  <span className="h-px w-full border-t border-dashed border-brand-orange/70" />
                  <span className="absolute right-0 size-1.5 rotate-45 bg-brand-orange/80" />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>

      {/* Controls only matter while the row scrolls */}
      <CarouselControls
        className="xl:hidden"
        items={steps.map((step) => step.name)}
        active={active}
        stopped={stopped}
        onGoTo={goTo}
        onToggle={() => setStopped((value) => !value)}
        labels={{
          prev: aboutPage.approachPrev,
          next: aboutPage.approachNext,
          pause: aboutPage.approachPause,
          play: aboutPage.approachPlay,
          goTo: aboutPage.approachGoTo,
        }}
      />
    </>
  );
}

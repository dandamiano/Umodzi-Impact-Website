"use client";

import { RotateCw } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { CarouselControls } from "@/components/ui/CarouselControls";
import { values } from "@/data/values";
import { aboutPage } from "@/lib/constants";
import { useAutoCarousel } from "@/lib/use-auto-carousel";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";

/** Note colours and tilts, cycled across the wall. */
const tones = [
  "bg-paper",
  "bg-wash-teal",
  "bg-wash-orange",
  "bg-paper",
] as const;
const tilts = [
  "-rotate-2",
  "rotate-[1.5deg]",
  "-rotate-1",
  "rotate-2",
] as const;

/**
 * Values as a sticky-note wall: name and one line on the front, the full
 * promise on the back. Flips on hover (pointer devices) and on tap / Enter.
 */
export function ValuesList() {
  const { ref, enhanced, visible } = useScrollReveal<HTMLUListElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px",
  });
  const [flipped, setFlipped] = useState<string | null>(null);
  const { trackRef, trackProps, active, stopped, setStopped, goTo } =
    useAutoCarousel<HTMLUListElement>();

  return (
    <>
      <ul
        ref={(node) => {
          ref.current = node;
          trackRef.current = node;
        }}
        {...trackProps}
        className={cn(
          "values-reveal relative -mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-3 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-auto sm:mt-10 sm:max-w-5xl sm:flex-wrap sm:justify-center sm:gap-5 sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 lg:mt-12",
          enhanced && "is-enhanced",
          visible && "is-visible",
        )}
      >
        {values.map((value, index) => {
          const isGoodVibes = value.name === "Good Vibes";
          const isFlipped = flipped === value.name;

          return (
            <li
              key={value.name}
              className="values-row w-[72%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] sm:shrink lg:w-[calc(25%-0.9375rem)]"
              style={
                {
                  "--values-row-delay": `${60 + index * 60}ms`,
                } as CSSProperties
              }
            >
              <button
                type="button"
                onClick={() => setFlipped(isFlipped ? null : value.name)}
                aria-pressed={isFlipped}
                className={cn(
                  "group relative block h-40 w-full text-left perspective-[1200px] outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal sm:h-40",
                  tilts[index % tilts.length],
                  "motion-safe:transition-transform motion-safe:duration-300 hover:rotate-0 focus-visible:rotate-0",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "gallery-tape absolute -top-1.5 left-1/2 z-20 -translate-x-1/2",
                    index % 2 === 0 ? "-rotate-3" : "rotate-3",
                  )}
                />

                <span
                  className={cn(
                    "relative block size-full transform-3d motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
                    "[@media(hover:hover)]:group-hover:rotate-y-180",
                    isFlipped && "rotate-y-180",
                  )}
                >
                  {/* Front: number, name, one line */}
                  <span
                    className={cn(
                      "absolute inset-0 flex flex-col p-4 backface-hidden shadow-[0_2px_4px_rgb(49_65_114/0.06),0_10px_22px_rgb(49_65_114/0.1)] sm:p-5",
                      isGoodVibes
                        ? "bg-brand-navy"
                        : cn(
                            tones[index % tones.length],
                            "ring-1 ring-brand-navy/8",
                          ),
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-display text-sm tabular-nums",
                        isGoodVibes ? "text-brand-orange" : "text-brand-green",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "mt-2 font-display text-xl leading-tight font-medium tracking-tight",
                        isGoodVibes ? "text-brand-orange" : "text-brand-navy",
                      )}
                    >
                      {value.name}
                    </span>
                    <span
                      className={cn(
                        "mt-1.5 font-serif text-lg leading-snug",
                        isGoodVibes ? "text-white/90" : "text-brand-navy/75",
                      )}
                    >
                      {value.short}
                    </span>
                    <RotateCw
                      aria-hidden="true"
                      className={cn(
                        "mt-auto size-3.5 self-end",
                        isGoodVibes ? "text-white/60" : "text-brand-navy/35",
                      )}
                      strokeWidth={2.25}
                    />
                  </span>

                  {/* Back: the full promise */}
                  <span
                    className={cn(
                      "absolute inset-0 flex rotate-y-180 flex-col p-4 backface-hidden shadow-[0_2px_4px_rgb(49_65_114/0.06),0_10px_22px_rgb(49_65_114/0.1)] sm:p-5",
                      isGoodVibes
                        ? "bg-brand-orange text-brand-navy"
                        : "bg-paper text-brand-navy ring-1 ring-brand-navy/8",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-display text-[0.65rem] font-semibold tracking-[0.16em] uppercase",
                        isGoodVibes ? "text-brand-navy" : "text-brand-orange",
                      )}
                    >
                      {value.name}
                    </span>
                    <span className="mt-2 text-sm leading-snug">
                      {value.description}
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Phones only: the wall is a swipe row there */}
      <CarouselControls
        className="sm:hidden"
        items={values.map((value) => value.name)}
        active={active}
        stopped={stopped}
        onGoTo={goTo}
        onToggle={() => setStopped((value) => !value)}
        labels={{
          prev: aboutPage.valuesPrev,
          next: aboutPage.valuesNext,
          pause: aboutPage.approachPause,
          play: aboutPage.approachPlay,
          goTo: aboutPage.valuesGoTo,
        }}
      />
    </>
  );
}

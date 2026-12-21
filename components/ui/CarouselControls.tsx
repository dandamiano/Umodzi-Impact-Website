"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const controlClass =
  "inline-flex min-h-9 items-center gap-1.5 border border-brand-navy/20 bg-paper px-3 font-display text-xs font-medium text-brand-navy/75 motion-safe:transition-colors hover:border-brand-teal hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal";

type CarouselControlsProps = {
  /** One accessible name per slide, used for the dots. */
  items: readonly string[];
  active: number;
  stopped: boolean;
  onGoTo: (index: number) => void;
  onToggle: () => void;
  labels: { prev: string; next: string; pause: string; play: string; goTo: string };
  className?: string;
};

/** Dots plus previous / pause / next, for rows driven by useAutoCarousel. */
export function CarouselControls({
  items,
  active,
  stopped,
  onGoTo,
  onToggle,
  labels,
  className,
}: CarouselControlsProps) {
  return (
    <div className={cn("mt-4 flex items-center justify-between gap-4", className)}>
      <div className="flex items-center gap-2">
        {items.map((item, index) => (
          <button
            key={item}
            type="button"
            onClick={() => onGoTo(index)}
            aria-label={`${labels.goTo} ${index + 1}: ${item}`}
            aria-current={index === active ? "step" : undefined}
            className={cn(
              "h-2 rounded-full motion-safe:transition-all motion-safe:duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal",
              index === active
                ? "w-6 bg-brand-orange"
                : "w-2 bg-brand-navy/25 hover:bg-brand-navy/45",
            )}
          />
        ))}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onGoTo(active - 1)}
          aria-label={labels.prev}
          className={controlClass}
        >
          <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={2.25} />
        </button>
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={stopped}
          className={cn(controlClass, "motion-reduce:hidden")}
        >
          {stopped ? (
            <Play aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
          ) : (
            <Pause aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
          )}
          {stopped ? labels.play : labels.pause}
        </button>
        <button
          type="button"
          onClick={() => onGoTo(active + 1)}
          aria-label={labels.next}
          className={controlClass}
        >
          <ChevronRight aria-hidden="true" className="size-4" strokeWidth={2.25} />
        </button>
      </div>
    </div>
  );
}

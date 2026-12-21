"use client";

import { cn } from "@/lib/utils";

type GalleryPagerProps = {
  page: number;
  totalPages: number;
  labelId: string;
  navLabel: string;
  pageLabel: string;
  prevLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (page: number) => void;
};

const MAX_DOTS = 7;

const arrowClass =
  "inline-flex size-9 items-center justify-center rounded-md border-2 border-brand-orange font-display text-base font-semibold text-brand-navy motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0";

/** One compact row: ← dots 01 / 04 → */
export function GalleryPager({
  page,
  totalPages,
  labelId,
  navLabel,
  pageLabel,
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
  onGoTo,
}: GalleryPagerProps) {
  if (totalPages <= 1) {
    return null;
  }

  const showWindow = totalPages > MAX_DOTS;
  const windowStart = showWindow
    ? Math.min(Math.max(0, page - 3), totalPages - MAX_DOTS)
    : 0;
  const visibleDots = Array.from(
    { length: Math.min(totalPages, MAX_DOTS) },
    (_, index) => windowStart + index,
  );

  return (
    <nav
      aria-label={navLabel}
      className="mt-6 flex items-center justify-center gap-3 sm:mt-8 sm:gap-4"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={page === 0}
        aria-label={prevLabel}
        className={cn(arrowClass, "bg-paper hover:bg-wash-orange")}
      >
        ←
      </button>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {visibleDots.map((index) => {
          const active = index === page;
          return (
            <button
              key={index}
              type="button"
              aria-label={`${pageLabel} ${index + 1}`}
              aria-current={active ? "page" : undefined}
              onClick={() => onGoTo(index)}
              // Small dot, but a 24px tap target around it
              className="group/dot -m-1.5 inline-flex size-6 items-center justify-center"
            >
              <span
                className={cn(
                  "block size-2 rotate-12 motion-safe:transition-all motion-safe:duration-300",
                  active
                    ? "scale-125 bg-brand-orange"
                    : "bg-brand-navy/25 group-hover/dot:rotate-0 group-hover/dot:bg-brand-teal/60",
                )}
              />
            </button>
          );
        })}
      </div>

      <p
        id={labelId}
        className="min-w-[3.25rem] text-center font-display text-xs font-semibold tracking-[0.14em] text-brand-navy/70 tabular-nums"
      >
        <span className="sr-only">{pageLabel} </span>
        {String(page + 1).padStart(2, "0")} /{" "}
        {String(totalPages).padStart(2, "0")}
      </p>

      <button
        type="button"
        onClick={onNext}
        disabled={page >= totalPages - 1}
        aria-label={nextLabel}
        className={cn(arrowClass, "bg-brand-orange hover:bg-[#e07a00]")}
      >
        →
      </button>
    </nav>
  );
}

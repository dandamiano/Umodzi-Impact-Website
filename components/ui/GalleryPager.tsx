"use client";

import { cn } from "@/lib/utils";

type GalleryPagerProps = {
  page: number;
  totalPages: number;
  labelId: string;
  pageLabel: string;
  prevLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (page: number) => void;
};

export function GalleryPager({
  page,
  totalPages,
  labelId,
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

  const dots = Array.from({ length: totalPages }, (_, index) => index);

  return (
    <nav
      aria-label="Gallery pages"
      className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-brand-navy/10 pt-5 sm:mt-9"
    >
      <p
        id={labelId}
        className="font-display text-[0.62rem] font-semibold tracking-[0.14em] text-brand-navy/50 uppercase"
      >
        {pageLabel} {String(page + 1).padStart(2, "0")} /{" "}
        {String(totalPages).padStart(2, "0")}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={page === 0}
          aria-label={prevLabel}
          className={cn(
            "inline-flex min-h-10 min-w-10 items-center justify-center border border-brand-navy/20 bg-paper font-display text-base font-semibold text-brand-navy outline-offset-4 motion-safe:transition-colors",
            "hover:border-brand-orange/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange",
            "disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-brand-navy/20",
          )}
        >
          ←
        </button>

        <div className="flex items-center gap-1.5 px-1">
          {dots.map((index) => {
            const active = index === page;
            return (
              <button
                key={index}
                type="button"
                aria-label={`${pageLabel} ${index + 1}`}
                aria-current={active ? "page" : undefined}
                onClick={() => onGoTo(index)}
                className={cn(
                  "size-2.5 motion-safe:transition-colors",
                  active
                    ? "bg-brand-orange"
                    : "bg-brand-navy/20 hover:bg-brand-navy/40",
                )}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={page >= totalPages - 1}
          aria-label={nextLabel}
          className={cn(
            "inline-flex min-h-10 min-w-10 items-center justify-center border border-brand-navy bg-brand-navy font-display text-base font-semibold text-brand-orange outline-offset-4 motion-safe:transition-colors",
            "hover:bg-brand-navy/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange",
            "disabled:cursor-not-allowed disabled:opacity-35",
          )}
        >
          →
        </button>
      </div>
    </nav>
  );
}

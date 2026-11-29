"use client";

import type { CSSProperties } from "react";
import { values } from "@/data/values";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";

type ValuesListProps = {
  namesOnly?: boolean;
};

export function ValuesList({ namesOnly = false }: ValuesListProps) {
  const { ref, enhanced, visible } = useScrollReveal<HTMLUListElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px",
  });

  if (namesOnly) {
    return (
      <ul className="mt-8 flex flex-wrap gap-2">
        {values.map((value) => (
          <li
            key={value.name}
            className="gallery-stamp border border-brand-navy/15 bg-paper px-3 py-1.5 font-display text-sm font-medium text-brand-navy"
          >
            {value.name}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul
      ref={ref}
      className={cn(
        "values-reveal grid sm:grid-cols-2",
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      {values.map((value, index) => {
        const isGoodVibes = value.name === "Good Vibes";
        const isLast = index === values.length - 1;
        const isOddCount = values.length % 2 === 1;

        return (
          <li
            key={value.name}
            className={cn(
              "values-row group relative border-brand-navy/10 px-5 py-3.5 sm:px-6 sm:py-4",
              !isLast && "border-b",
              index % 2 === 0 && !isLast && "sm:border-r",
              isOddCount && isLast && "sm:col-span-2",
            )}
            style={
              {
                "--values-row-delay": `${40 + index * 40}ms`,
              } as CSSProperties
            }
          >
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 font-display text-[0.7rem] font-semibold tabular-nums tracking-[0.08em]",
                  isGoodVibes ? "text-brand-orange" : "text-brand-teal",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="inline-flex items-center gap-2 font-display text-[0.95rem] font-semibold tracking-tight text-brand-navy sm:text-base">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rotate-45",
                      isGoodVibes ? "bg-brand-orange" : "bg-brand-teal",
                    )}
                  />
                  {isGoodVibes ? (
                    <span className="values-good-vibes text-brand-orange">
                      {value.name}
                    </span>
                  ) : (
                    value.name
                  )}
                </h3>
                <p className="mt-1.5 text-justify font-serif text-[0.95rem] leading-snug text-brand-navy/75 sm:text-base">
                  {value.description}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { PackageOffering } from "@/types/content";

type PackagePathwayProps = {
  items: readonly PackageOffering[];
  className?: string;
  /** When set, steps link to `${basePath}#id` (e.g. home → /packages). */
  basePath?: string;
  /** Highlight the in-view package. Defaults to true when browsing on /packages. */
  trackActive?: boolean;
};

export function PackagePathway({
  items,
  className,
  basePath,
  trackActive = !basePath,
}: PackagePathwayProps) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    if (!trackActive || items.length === 0) {
      return;
    }

    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (nodes.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -48% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    for (const node of nodes) {
      observer.observe(node);
    }

    return () => observer.disconnect();
  }, [items, trackActive]);

  return (
    <nav aria-label="Package depths" className={cn(className)}>
      <ol className="flex flex-wrap gap-2.5">
        {items.map((item) => {
          const isActive = trackActive && activeId === item.id;

          return (
            <li key={item.id}>
              <Link
                href={basePath ? `${basePath}#${item.id}` : `#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 border px-3 py-1.5 font-display text-[0.72rem] font-semibold tracking-[0.08em] uppercase outline-offset-4 motion-safe:transition-colors",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange",
                  isActive
                    ? "border-brand-navy bg-brand-navy text-brand-orange"
                    : "border-brand-navy/15 bg-paper text-brand-navy hover:border-brand-orange/55",
                )}
              >
                <span className="tabular-nums opacity-70">
                  {String(item.step).padStart(2, "0")}
                </span>
                <span>{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

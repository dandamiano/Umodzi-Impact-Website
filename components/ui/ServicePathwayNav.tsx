"use client";

import { useEffect, useState } from "react";
import type { ServiceGroup } from "@/data/services";
import { cn } from "@/lib/utils";

type ServicePathwayNavProps = {
  groups: readonly ServiceGroup[];
};

export function ServicePathwayNav({ groups }: ServicePathwayNavProps) {
  const [activeId, setActiveId] = useState<string | null>(groups[0]?.id ?? null);

  useEffect(() => {
    if (groups.length === 0) {
      return;
    }

    const nodes = groups
      .map((group) => document.getElementById(group.id))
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
  }, [groups]);

  return (
    <nav aria-label="Service areas" className="mt-5 sm:mt-6">
      <ol className="flex flex-wrap gap-2.5">
        {groups.map((group, index) => {
          const isActive = activeId === group.id;

          return (
            <li key={group.id}>
              <a
                href={`#${group.id}`}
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
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{group.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

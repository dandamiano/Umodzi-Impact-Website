"use client";

import { Pause, Play } from "lucide-react";
import { useState, type ReactNode } from "react";
import { homePage } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Scrolling audience ticker with a pause control. Hover and focus already
 * pause it; the button gives touch users a way to stop it too (WCAG 2.2.2).
 * The button hides under reduced motion, where the ticker is static.
 */
export function AudienceMarquee({ children }: { children: ReactNode }) {
  const [stopped, setStopped] = useState(false);

  return (
    <div className="mt-4 sm:mt-5 lg:mt-3">
      <div className={cn("audience-marquee", stopped && "is-paused")}>
        {children}
      </div>
      <button
        type="button"
        onClick={() => setStopped((value) => !value)}
        className="mt-3 inline-flex min-h-9 items-center gap-1.5 border border-brand-navy/20 bg-paper px-3 font-display text-xs font-medium text-brand-navy/75 motion-safe:transition-colors hover:border-brand-teal hover:text-brand-teal motion-reduce:hidden"
      >
        {stopped ? (
          <Play aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
        ) : (
          <Pause aria-hidden="true" className="size-3.5" strokeWidth={2.25} />
        )}
        {stopped ? homePage.audiencePlay : homePage.audiencePause}
      </button>
    </div>
  );
}

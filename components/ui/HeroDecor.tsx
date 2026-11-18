import { cn } from "@/lib/utils";

type HeroDecorProps = {
  /** `energy` = white marks on full orange heroes; `accent` = orange/navy on wash heroes */
  tone?: "energy" | "accent";
  className?: string;
};

/**
 * Scrapbook constellation for heroes — soft dotted field with a faded
 * vignette, plus playful rings, diamonds, and spark dots kept clear of copy.
 */
export function HeroDecor({ tone = "accent", className }: HeroDecorProps) {
  const energy = tone === "energy";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "hero-dots-field absolute inset-0",
          energy ? "hero-dots-field--energy" : "hero-dots-field--accent",
        )}
      />

      {/* Top-right spark cluster */}
      <span
        className={cn(
          "absolute top-[12%] right-[9%] size-2.5 rotate-12",
          energy ? "bg-white/85" : "bg-brand-orange/90",
        )}
      />
      <span
        className={cn(
          "absolute top-[18%] right-[16%] size-1.5 rounded-full",
          energy ? "bg-white/55" : "bg-brand-navy/40",
        )}
      />
      <span
        className={cn(
          "absolute top-[26%] right-[11%] size-3.5 rounded-full border",
          energy ? "border-white/45" : "border-brand-orange/65",
        )}
      />
      <span
        className={cn(
          "absolute top-[32%] right-[22%] size-1 rotate-45",
          energy ? "bg-white/70" : "bg-brand-orange/70",
        )}
      />

      {/* Left-edge play marks */}
      <span
        className={cn(
          "absolute top-[20%] left-[5%] hidden size-10 -rotate-[16deg] border-2 border-dashed sm:block",
          energy ? "border-white/30" : "border-brand-orange/40",
        )}
      />
      <span
        className={cn(
          "absolute top-[46%] left-[7%] size-2 rotate-45",
          energy ? "bg-white/65" : "bg-brand-orange/75",
        )}
      />
      <span
        className={cn(
          "absolute bottom-[30%] left-[12%] hidden size-8 rotate-12 rounded-full border lg:block",
          energy ? "border-white/28" : "border-brand-navy/25",
        )}
      />

      {/* Lower-right quiet accents */}
      <span
        className={cn(
          "absolute right-[8%] bottom-[36%] hidden size-14 rotate-6 rounded-full border border-dashed lg:block",
          energy ? "border-white/28" : "border-brand-orange/35",
        )}
      />
      <span
        className={cn(
          "absolute right-[18%] bottom-[22%] size-1.5 rounded-full",
          energy ? "bg-white/50" : "bg-brand-orange/55",
        )}
      />
      <span
        className={cn(
          "absolute top-[58%] right-[28%] hidden size-2 rotate-12 sm:block",
          energy ? "bg-white/40" : "bg-brand-navy/30",
        )}
      />

      {/* Tiny squiggle — home energy only, keeps secondary heroes quieter */}
      {energy ? (
        <svg
          className="absolute top-[40%] left-[4%] hidden h-9 w-28 -rotate-12 text-white/70 sm:block"
          viewBox="0 0 140 24"
          fill="none"
        >
          <path
            d="M2 16c20-10 40 8 60-2 18-9 34 6 52 1 10-3 18-1 24 2"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      ) : null}
    </div>
  );
}

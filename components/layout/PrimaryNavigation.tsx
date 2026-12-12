"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { availableNavigation } from "@/data/navigation";
import { cn, isCurrentPath } from "@/lib/utils";

type PrimaryNavigationProps = {
  id?: string;
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
};

export function PrimaryNavigation({
  id,
  variant = "desktop",
  onNavigate,
}: PrimaryNavigationProps) {
  const pathname = usePathname();

  return (
    <nav id={id} aria-label="Primary">
      <ul
        className={cn(
          "flex",
          variant === "desktop" && "items-center gap-1 lg:gap-1.5",
          variant === "mobile" && "flex-col gap-1.5",
        )}
      >
        {availableNavigation.map((item) => {
          const current = isCurrentPath(pathname, item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={onNavigate}
                className={cn(
                  "inline-flex items-center gap-1.5 font-display font-semibold tracking-[0.04em] text-brand-navy uppercase outline-offset-4 motion-safe:transition-[color,background-color,border-color,transform,box-shadow] motion-safe:duration-200",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange",
                  variant === "desktop" &&
                    "min-h-10 px-2.5 text-[0.7rem] lg:min-h-11 lg:px-3 lg:text-[0.75rem]",
                  variant === "mobile" &&
                    "min-h-12 w-full justify-between border-2 px-3.5 text-sm",
                  variant === "desktop" &&
                    !current &&
                    "hover:text-brand-orange",
                  variant === "desktop" &&
                    current &&
                    "relative text-brand-orange after:absolute after:right-2.5 after:bottom-1.5 after:left-2.5 after:h-0.5 after:bg-brand-orange lg:after:right-3 lg:after:left-3",
                  variant === "mobile" &&
                    !current &&
                    "border-brand-navy/12 bg-mist/70 hover:border-brand-orange/50",
                  variant === "mobile" &&
                    current &&
                    "border-brand-navy bg-brand-navy text-brand-orange shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)]",
                )}
              >
                {variant === "mobile" && current ? (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rotate-45 bg-brand-orange"
                  />
                ) : null}
                <span>{item.label}</span>
                {variant === "desktop" && current ? (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rotate-45 bg-brand-orange"
                  />
                ) : null}
                {variant === "mobile" && !current ? (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rotate-45 bg-brand-navy/20"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

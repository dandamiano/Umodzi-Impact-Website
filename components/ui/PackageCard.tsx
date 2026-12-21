import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { inclusionIcon } from "@/components/ui/packageInclusionIcons";
import { packagesPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { PackagePricing, PackageTier } from "@/types/content";

type PackageCardProps = {
  name: string;
  step: number;
  duration: string;
  outcome: string;
  idealFor?: string;
  inclusionsLead?: string;
  inclusions: readonly string[];
  pricing?: PackagePricing;
  tier: PackageTier;
  badge?: string;
  enquiry: {
    href: string;
    label: string;
  };
  as?: "h2" | "h3";
  className?: string;
};

const tierShell: Record<PackageTier, string> = {
  light: "bg-wash-orange/55 ring-1 ring-brand-orange/25",
  standard: "bg-wash-teal/55 ring-1 ring-brand-teal/20",
  featured: "bg-paper ring-2 ring-brand-navy/80 shadow-[0_18px_40px_rgb(49_65_114/0.14)] sm:p-8",
  executive: "bg-brand-navy text-white ring-1 ring-brand-navy",
};

/** Lighter steps keep a playful hover tilt; senior steps stay straight. */
const tierTilt: Record<PackageTier, string> = {
  light: "motion-safe:hover:-rotate-1",
  standard: "motion-safe:hover:rotate-1",
  featured: "motion-safe:hover:-translate-y-0.5",
  executive: "motion-safe:hover:-translate-y-0.5",
};

/** Each inclusion gets its own icon on a small stamped tile. */
const tileStyle: Record<PackageTier, string> = {
  light: "border-brand-orange/40 bg-paper text-brand-orange",
  standard: "border-brand-teal/35 bg-paper text-brand-teal",
  featured: "border-brand-orange/40 bg-wash-orange/70 text-brand-orange",
  executive: "border-white/25 bg-white/10 text-brand-orange",
};

export function PackageCard({
  name,
  step,
  duration,
  outcome,
  idealFor,
  inclusionsLead,
  inclusions,
  pricing,
  tier,
  badge,
  enquiry,
  as = "h3",
  className,
}: PackageCardProps) {
  const Title = as;
  const isExecutive = tier === "executive";
  const isFeatured = tier === "featured";
  /** Transform and Executive read calmer: no tape, and a full button. */
  const isSenior = isExecutive || isFeatured;
  const muted = isExecutive ? "text-white/75" : "text-brand-navy/65";
  const body = isExecutive ? "text-white" : "text-brand-navy";

  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden p-6 sm:p-7",
        "motion-safe:transition-transform motion-safe:duration-300",
        tierShell[tier],
        tierTilt[tier],
        isFeatured && "lg:-translate-y-1",
        className,
      )}
    >
      {isSenior ? null : (
        <span
          className="gallery-tape absolute -top-1 right-[18%] z-20 h-2.5 w-12 rotate-[8deg]"
          aria-hidden="true"
        />
      )}

      <span
        className={cn(
          "absolute inset-x-0 top-0 z-[1]",
          isSenior ? "h-1.5 bg-brand-orange" : "h-1 bg-brand-orange/90",
        )}
        aria-hidden="true"
      />

      <div className="relative z-[1] flex items-start justify-between gap-3">
        <span
          className={cn(
            "gallery-stamp inline-flex items-center border px-2 py-0.5 font-display text-[0.65rem] font-semibold tracking-[0.18em] uppercase",
            isExecutive
              ? "border-white/40 text-white"
              : "border-brand-navy/35 text-brand-navy",
          )}
        >
          Step {String(step).padStart(2, "0")}
        </span>
        {badge ? (
          <span
            className={cn(
              "gallery-stamp border px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.14em] uppercase",
              isExecutive
                ? "border-white/30 bg-white/10 text-white"
                : "border-brand-orange/50 bg-wash-orange text-brand-navy",
            )}
          >
            {badge}
          </span>
        ) : null}
      </div>

      <div className="relative z-[1] mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <Title
          className={cn("font-display text-2xl font-medium tracking-tight", body)}
        >
          {name}
        </Title>
        <p
          className={cn(
            "inline-flex w-fit border border-dashed px-2.5 py-1 text-xs font-medium",
            isExecutive
              ? "border-white/40 text-white"
              : "border-brand-teal/35 text-brand-teal",
          )}
        >
          {duration}
        </p>
      </div>

      <p className={cn("relative z-[1] mt-3 text-base font-medium leading-snug", body)}>
        {outcome}
      </p>

      {idealFor ? (
        <p className={cn("relative z-[1] mt-2 text-sm leading-relaxed", muted)}>
          <span className={cn("font-medium", body)}>
            {packagesPage.idealForLabel}{" "}
          </span>
          {idealFor}
        </p>
      ) : null}

      {inclusionsLead ? (
        <p className={cn("relative z-[1] mt-5 text-sm font-medium", body)}>
          {inclusionsLead}
        </p>
      ) : null}

      <ul className="relative z-[1] mt-3 grid flex-1 content-start gap-x-4 gap-y-2.5 text-sm leading-relaxed sm:grid-cols-2">
        {inclusions.map((item) => {
          const Icon = inclusionIcon(item);
          return (
            <li key={item} className="group/item flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-7 shrink-0 items-center justify-center border",
                  "motion-safe:transition-transform motion-safe:duration-300 group-hover/item:-rotate-6",
                  tileStyle[tier],
                )}
              >
                <Icon className="size-4" strokeWidth={2} />
              </span>
              <span className={body}>{item}</span>
            </li>
          );
        })}
      </ul>

      {pricing?.approved ? (
        <p className={cn("relative z-[1] mt-5 text-sm font-medium", body)}>
          {pricing.label}
        </p>
      ) : null}
      {pricing && !pricing.approved && pricing.note ? (
        <p className={cn("relative z-[1] mt-5 text-sm leading-relaxed", muted)}>
          {pricing.note}
        </p>
      ) : null}

      {isSenior ? (
        <ButtonLink
          href={enquiry.href}
          variant={isExecutive ? "inverse" : "primary"}
          className="relative z-[1] mt-6"
        >
          {enquiry.label}
        </ButtonLink>
      ) : (
        <Link
          href={enquiry.href}
          className="group/enquire relative z-[1] mt-6 inline-flex min-h-11 w-fit items-center gap-1.5 font-display text-sm font-medium text-brand-navy underline decoration-brand-orange/70 underline-offset-4 outline-offset-4 motion-safe:transition-colors hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal sm:text-base"
        >
          {enquiry.label}
          <ArrowRight
            aria-hidden="true"
            className="size-4 motion-safe:transition-transform motion-safe:duration-300 group-hover/enquire:translate-x-1"
          />
        </Link>
      )}
    </article>
  );
}

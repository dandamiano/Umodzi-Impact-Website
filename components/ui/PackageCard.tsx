import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { inclusionIcon } from "@/components/ui/packageInclusionIcons";
import { packagesPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { PackagePricing, PackageTier } from "@/types/content";

type PackageCardProps = {
  name: string;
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

/** Plate panels: square edges and a hard offset shadow. Transform and the forum get a bolder frame. */
const tierShell: Record<PackageTier, string> = {
  light:
    "border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]",
  standard:
    "border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-teal)_22%,transparent)]",
  featured:
    "border-2 border-brand-navy bg-paper shadow-[6px_7px_0_0_color-mix(in_srgb,var(--color-brand-orange)_45%,transparent)]",
  executive:
    "border border-brand-navy bg-brand-navy text-white shadow-[6px_7px_0_0_color-mix(in_srgb,var(--color-brand-orange)_45%,transparent)]",
};

const barColour: Record<PackageTier, string> = {
  light: "bg-brand-orange",
  standard: "bg-brand-teal",
  featured: "bg-brand-orange",
  executive: "bg-brand-orange",
};

const tileStyle: Record<PackageTier, string> = {
  light: "border-brand-navy/12 bg-wash-orange text-brand-orange",
  standard: "border-brand-navy/12 bg-wash-teal text-brand-teal",
  featured: "border-brand-navy/12 bg-wash-orange text-brand-orange",
  executive: "border-white/20 bg-white/10 text-brand-orange",
};

export function PackageCard({
  name,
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
  const isSenior = isExecutive || tier === "featured";
  const label = isExecutive ? "text-white/55" : "text-brand-navy/50";
  const muted = isExecutive ? "text-white/80" : "text-brand-navy/75";
  const body = isExecutive ? "text-white" : "text-brand-navy";
  const rule = isExecutive ? "border-white/15" : "border-brand-navy/10";

  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden py-5 pr-5 pl-6 sm:py-6 sm:pr-7 sm:pl-8",
        "motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-0.5",
        tierShell[tier],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("absolute top-0 bottom-0 left-0 w-1.5", barColour[tier])}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b",
          isExecutive ? "border-white/30" : "border-brand-navy/20",
        )}
      />

      <div className={cn("flex flex-wrap items-center justify-between gap-2 border-b pb-3", rule)}>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 border px-2.5 py-1 font-display text-[0.6rem] font-semibold tracking-[0.16em] uppercase",
            isExecutive
              ? "border-white/25 bg-white/10 text-brand-orange"
              : "border-brand-navy/15 bg-brand-navy text-brand-orange shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)]",
          )}
        >
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-brand-orange" />
          {duration}
        </span>
        {badge ? (
          <span
            className={cn(
              "border px-2.5 py-1 font-display text-[0.62rem] font-semibold tracking-[0.1em] uppercase",
              isExecutive
                ? "border-white/25 text-white"
                : "border-brand-orange/50 bg-wash-orange text-brand-navy",
            )}
          >
            {badge}
          </span>
        ) : null}
      </div>

      <Title
        className={cn(
          "font-billboard text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold tracking-[-0.03em] uppercase leading-[1.05]",
          "mt-4",
          body,
        )}
      >
        {name}
      </Title>

      <p className={cn("mt-2 font-serif text-xl leading-snug", body)}>{outcome}</p>

      {idealFor ? (
        <div className="mt-4">
          <p
            className={cn(
              "font-display text-[0.6rem] font-semibold tracking-[0.14em] uppercase",
              label,
            )}
          >
            {packagesPage.idealForLabel}
          </p>
          <p className={cn("mt-1 font-serif text-base leading-snug", muted)}>
            {idealFor}
          </p>
        </div>
      ) : null}

      <div className={cn("mt-5 flex-1 border-t pt-4", rule)}>
        {inclusionsLead ? (
          <p
            className={cn(
              "font-display text-[0.6rem] font-semibold tracking-[0.14em] uppercase",
              label,
            )}
          >
            {inclusionsLead}
          </p>
        ) : null}

        <ul className="mt-3 grid content-start gap-x-4 gap-y-2.5 sm:grid-cols-2">
          {inclusions.map((item) => {
            const Icon = inclusionIcon(item);
            return (
              <li key={item} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-7 shrink-0 items-center justify-center border",
                    tileStyle[tier],
                  )}
                >
                  <Icon className="size-4" strokeWidth={2} />
                </span>
                <span className={cn("font-serif text-base leading-snug", body)}>
                  {item}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {pricing?.approved ? (
        <p className={cn("mt-5 font-display text-sm font-semibold", body)}>
          {pricing.label}
        </p>
      ) : null}
      {pricing && !pricing.approved && pricing.note ? (
        <p className={cn("mt-5 font-serif text-base leading-snug", muted)}>
          {pricing.note}
        </p>
      ) : null}

      {isSenior ? (
        <ButtonLink
          href={enquiry.href}
          variant={isExecutive ? "inverse" : "primary"}
          className="mt-6 w-full justify-center sm:w-auto sm:self-start"
        >
          {enquiry.label}
        </ButtonLink>
      ) : (
        <Link
          href={enquiry.href}
          className="group/enquire mt-6 inline-flex min-h-11 w-fit items-center gap-1.5 font-display text-sm font-semibold tracking-[0.08em] text-brand-navy uppercase underline decoration-brand-orange decoration-2 underline-offset-4 outline-offset-4 motion-safe:transition-colors hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal"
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

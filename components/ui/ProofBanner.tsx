import { BadgeCheck } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { featuredProof } from "@/data/experiences";
import { cn } from "@/lib/utils";

type ProofBannerProps = {
  action: { href: string; label: string };
  className?: string;
};

/** Slim "Recent experience" line linking to the published case study. */
export function ProofBanner({ action, className }: ProofBannerProps) {
  if (!featuredProof) return null;

  const { client, place } = featuredProof;

  return (
    <section
      aria-label="Recent experience"
      className={cn(
        "relative z-10 border-b border-dashed border-brand-navy/15 bg-paper",
        className,
      )}
    >
      <Container className="py-3 sm:pt-5 sm:pb-3.5">
        <Link
          href={action.href}
          className="group flex items-center gap-3 outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal sm:gap-4"
        >
          <BadgeCheck
            aria-hidden="true"
            className="size-5 shrink-0 text-brand-green sm:size-6"
            strokeWidth={2.25}
          />

          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
            <span className="gallery-stamp border border-brand-navy/25 bg-paper px-2 py-0.5 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-teal uppercase sm:text-[0.65rem] sm:tracking-[0.16em]">
              Recent experience
            </span>
            <span className="text-sm text-brand-navy/65 sm:text-base">
              <span className="font-display font-medium text-brand-navy group-hover:text-brand-teal">
                {client}
              </span>
              , {place}
            </span>
          </span>

          <span className="shrink-0 font-display text-sm font-medium whitespace-nowrap text-brand-navy underline decoration-brand-orange/70 underline-offset-4 group-hover:text-brand-teal">
            {action.label}
          </span>
        </Link>
      </Container>
    </section>
  );
}

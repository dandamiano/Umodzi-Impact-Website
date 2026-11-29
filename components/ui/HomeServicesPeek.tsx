"use client";

import type { LucideIcon } from "lucide-react";
import { Camera, MapPinned, UsersRound } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { ServiceGroup } from "@/data/services";
import { homePage } from "@/lib/constants";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";

const serviceMeta: Record<
  string,
  { blurb: string; icon: LucideIcon }
> = {
  "design-facilitation": {
    blurb: "Connection, focus, and flow",
    icon: UsersRound,
  },
  logistics: {
    blurb: "Venue, timing, and care",
    icon: MapPinned,
  },
  "brand-capture": {
    blurb: "How the day gets remembered",
    icon: Camera,
  },
};

type HomeServicesPeekProps = {
  groups: readonly ServiceGroup[];
};

/**
 * Services teaser — three support areas with icons, CTA to /services.
 * Consultative framing (shaped with you), not pick-and-mix pieces.
 */
export function HomeServicesPeek({ groups }: HomeServicesPeekProps) {
  const { ref, enhanced, visible } = useScrollReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px",
  });

  return (
    <section
      ref={ref}
      aria-labelledby="services-heading"
      className={cn(
        "services-reveal relative isolate overflow-x-clip bg-wash-green py-14 sm:py-16 lg:py-20",
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,color-mix(in_srgb,var(--color-brand-green)_18%,transparent),transparent_44%),radial-gradient(ellipse_at_92%_88%,color-mix(in_srgb,var(--color-brand-orange)_10%,transparent),transparent_46%)]" />
        <span className="absolute top-14 right-[11%] size-2.5 rotate-45 bg-brand-orange/55" />
        <span className="absolute bottom-24 left-[7%] hidden h-12 w-12 border border-dashed border-brand-navy/15 sm:block" />
      </div>

      <Container className="relative">
        <div className="services-masthead mb-6 flex flex-wrap items-center gap-3 lg:mb-8">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {homePage.servicesStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            Shaped with you
          </span>
        </div>

        <div className="services-body overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="border-b border-brand-navy/10 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              <div className="min-w-0 max-w-2xl">
                <h2
                  id="services-heading"
                  className="font-billboard text-[clamp(1.55rem,3.4vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05] lg:whitespace-nowrap"
                >
                  <span>{homePage.servicesTitleLead} </span>
                  <span className="text-brand-orange">
                    {homePage.servicesTitlePunch}
                  </span>
                </h2>
                <p className="mt-3 max-w-xl border-l-2 border-brand-orange/70 pl-3.5 font-serif text-lg leading-snug text-brand-navy/80 sm:mt-4 sm:pl-4 sm:text-xl">
                  {homePage.servicesLede}
                </p>
              </div>

              <ButtonLink
                href="/services"
                variant="primary"
                size="large"
                className="shrink-0 self-start lg:self-end"
              >
                {homePage.servicesAction}
              </ButtonLink>
            </div>
          </div>

          <div className="relative bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-mist)_70%,white),color-mix(in_srgb,var(--color-brand-green)_6%,var(--color-paper)))]">
            <div className="flex items-center justify-between gap-3 px-5 pt-4 sm:px-7 lg:px-8">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 rotate-45 bg-brand-orange"
                />
                <span className="font-display text-[0.55rem] font-semibold tracking-[0.18em] text-brand-navy/45 uppercase">
                  Service areas
                </span>
              </div>
              <span className="font-display text-[0.55rem] tracking-[0.14em] text-brand-teal/55 uppercase">
                {groups.length} areas
              </span>
            </div>

            <ul className="grid gap-3 p-4 sm:grid-cols-3 sm:gap-4 sm:p-5 lg:gap-5 lg:p-6 lg:px-8">
              {groups.map((group, index) => {
                const meta = serviceMeta[group.id];
                const Icon = meta?.icon;

                return (
                  <li
                    key={group.id}
                    className="services-piece min-w-0"
                    style={
                      {
                        "--piece-delay": `${120 + index * 90}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <Link
                      href={`/services#${group.id}`}
                      className={cn(
                        "group relative flex h-full flex-col border border-dashed border-brand-navy/20 bg-paper p-4 outline-offset-4 sm:p-5",
                        "shadow-[3px_3px_0_0_color-mix(in_srgb,var(--color-brand-navy)_8%,transparent)]",
                        "motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-300",
                        "hover:-translate-y-1 hover:border-brand-orange/55 hover:border-solid hover:shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_12%,transparent)]",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-0 right-0 border-t-[1.35rem] border-l-[1.35rem] border-t-brand-orange/80 border-l-transparent"
                      />

                      <div className="flex items-start gap-3">
                        <span className="inline-flex size-10 shrink-0 items-center justify-center border border-brand-navy/12 bg-wash-green text-brand-orange shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)] motion-safe:transition-colors group-hover:border-brand-orange/40 group-hover:bg-brand-orange group-hover:text-brand-navy">
                          {Icon ? (
                            <Icon
                              aria-hidden="true"
                              className="size-5"
                              strokeWidth={1.75}
                            />
                          ) : null}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-lg font-medium tracking-tight text-brand-navy group-hover:text-brand-teal sm:text-xl">
                              {group.label}
                            </h3>
                            <span className="shrink-0 pt-1 font-display text-[0.65rem] font-semibold tabular-nums tracking-[0.14em] text-brand-orange uppercase">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-snug text-brand-navy/65">
                            {meta?.blurb ??
                              `${group.items.length} ${group.items.length === 1 ? "service" : "services"}`}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 flex items-center justify-between gap-2 border-t border-brand-navy/8 pt-3 font-display text-[0.6rem] tracking-[0.12em] text-brand-navy/45 uppercase">
                        <span>
                          <span className="tabular-nums text-brand-navy">
                            {group.items.length}
                          </span>{" "}
                          {group.items.length === 1 ? "service" : "services"}
                        </span>
                        <span className="text-brand-orange motion-safe:transition-transform group-hover:translate-x-0.5">
                          →
                        </span>
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-2 border-t border-dashed border-brand-navy/12 px-4 py-2.5"
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <span
                  key={index}
                  className={cn(
                    "size-1.5 rotate-45",
                    index === 2 ? "bg-brand-orange" : "bg-brand-navy/15",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { homePage } from "@/lib/constants";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";
import type { AudienceItem } from "@/data/audiences";
import type { GalleryItem } from "@/types/content";

type AudienceRosterProps = {
  titleId: string;
  items: readonly AudienceItem[];
  photo?: GalleryItem;
};

const stampTilt = [
  "-rotate-2",
  "rotate-1",
  "-rotate-1",
  "rotate-2",
  "-rotate-2",
  "rotate-1",
] as const;

export function AudienceRoster({ titleId, items, photo }: AudienceRosterProps) {
  const { ref, enhanced, visible } = useScrollReveal<HTMLElement>({
    threshold: 0.16,
    rootMargin: "0px 0px -6% 0px",
  });

  if (items.length === 0) {
    return null;
  }

  const loopItems = [...items, ...items];

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      className={cn(
        "audience-reveal relative z-0 -mt-px isolate overflow-x-clip bg-wash-green pt-12 pb-0 sm:pt-14 lg:pt-12 lg:pb-0",
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="topo-map absolute inset-0 opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_18%,color-mix(in_srgb,var(--color-brand-orange)_14%,transparent),transparent_42%),radial-gradient(ellipse_at_92%_12%,color-mix(in_srgb,var(--color-brand-teal)_12%,transparent),transparent_46%)]" />
        <span className="absolute top-16 right-[10%] size-2.5 rotate-45 bg-brand-orange/55" />
        <span className="absolute top-[40%] left-[5%] size-2 rotate-45 bg-brand-navy/20" />
        <span className="absolute right-[14%] bottom-[28%] hidden size-8 rotate-6 rounded-full border border-dashed border-brand-navy/15 lg:block" />
      </div>

      <Container className="relative">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,1.05fr)] lg:items-stretch lg:gap-6 xl:gap-8">
          <div className="audience-copy relative min-w-0 pb-10 lg:flex lg:flex-col lg:pb-12">
            <div className="relative pl-4 sm:pl-5 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:pl-6">
              {/* Vertical spine */}
              <div
                aria-hidden="true"
                className="absolute top-1 bottom-3 left-0 flex w-3 flex-col items-center gap-2 sm:w-3.5"
              >
                <span className="size-2.5 rotate-45 bg-brand-orange" />
                <span className="w-px flex-1 bg-gradient-to-b from-brand-orange via-brand-navy/30 to-brand-teal/45" />
                <span className="size-1.5 rounded-full bg-brand-teal" />
              </div>

              <header className="relative max-w-3xl">
                <div className="mb-5 flex items-center gap-3 sm:mb-6">
                  <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rotate-45 bg-brand-orange"
                    />
                    {homePage.audienceStamp}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-brand-navy/12 sm:block"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden font-display text-[0.55rem] font-semibold tracking-[0.2em] text-brand-navy/30 uppercase sm:inline"
                  >
                    01
                  </span>
                </div>

                <h2
                  id={titleId}
                  className="font-billboard relative text-[clamp(1.55rem,3.4vw,2.35rem)] font-extrabold tracking-[-0.035em] text-brand-navy uppercase"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1 left-2 hidden select-none text-brand-navy/[0.06] sm:block"
                  >
                    <span className="block leading-[0.94]">
                      {homePage.audienceTitleLead}
                    </span>
                  </span>

                  <span className="relative block leading-[0.94]">
                    {homePage.audienceTitleLead}
                  </span>

                  <span className="relative mt-5 block sm:mt-6">
                    <span
                      aria-hidden="true"
                      className="absolute top-3 -left-3 hidden h-[3px] w-2.5 bg-brand-teal sm:block"
                    />
                    <span className="relative inline-block bg-brand-orange px-3.5 py-2.5 leading-[0.94] text-paper shadow-[3px_4px_0_0_color-mix(in_srgb,var(--color-brand-navy)_20%,transparent)] sm:px-5 sm:py-3">
                      <span className="block">We'll bring</span>
                      <span className="block">the energy.</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute -right-2 bottom-3 size-2 rotate-45 bg-brand-teal"
                    />
                  </span>
                </h2>
              </header>

              <ul className="sr-only">
                {items.map((item) => (
                  <li key={item.label}>{item.label}</li>
                ))}
              </ul>

              <div className="relative mt-9 sm:mt-10 lg:mt-auto lg:pt-11">
                <div className="mb-3.5 flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rotate-45 bg-brand-orange"
                  />
                  <span className="font-display text-[0.55rem] font-semibold tracking-[0.18em] text-brand-navy/40 uppercase">
                    Your people
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-brand-navy/10"
                  />
                </div>

                <div className="audience-marquee" aria-hidden="true">
                  <div className="audience-marquee-track">
                    {loopItems.map((item, index) => (
                      <span
                        key={`${item.label}-${index}`}
                        className={cn(
                          "gallery-stamp relative inline-flex shrink-0 items-center border border-brand-navy/12 bg-paper px-3.5 py-2.5 font-display text-sm font-medium text-brand-navy sm:text-base",
                          stampTilt[index % stampTilt.length],
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="mr-2 size-1.5 rotate-45 bg-brand-orange/65"
                        />
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {photo ? (
            <div
              aria-hidden="true"
              className="audience-photo relative -mx-4 w-[calc(100%+2rem)] sm:-mx-6 sm:w-[calc(100%+3rem)] lg:mx-0 lg:flex lg:h-full lg:w-full lg:max-w-none lg:pb-12"
            >
              {/* Mobile: geometric capture strip */}
              <div className="relative lg:hidden">
                <AudiencePhotoFrame photo={photo} compact />
              </div>

              {/* Desktop: spans 01 top → marquee bottom */}
              <div className="relative hidden h-full min-h-0 w-full lg:flex lg:flex-1">
                <AudiencePhotoFrame photo={photo} fillHeight />
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

function AudiencePhotoFrame({
  photo,
  compact = false,
  fillHeight = false,
}: {
  photo: GalleryItem;
  compact?: boolean;
  fillHeight?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative",
        fillHeight && "flex h-full min-h-0 w-full flex-col",
        !compact && "rotate-[0.75deg]",
      )}
    >
      {/* Offset signal plate behind */}
      <div
        className={cn(
          "absolute inset-2 translate-x-2.5 translate-y-2.5 bg-brand-navy/10",
          !compact && "-rotate-1",
        )}
      />
      <div
        className={cn(
          "absolute inset-3 translate-x-4 translate-y-4 border border-dashed border-brand-orange/35",
          !compact && "rotate-[0.5deg]",
        )}
      />

      {/* Index badge matching left "01" */}
      <span className="gallery-stamp absolute top-0 right-3 z-30 bg-brand-orange px-2 py-1 font-display text-[0.55rem] font-semibold tracking-[0.16em] text-paper uppercase shadow-[2px_3px_0_0_color-mix(in_srgb,var(--color-brand-navy)_22%,transparent)] sm:right-4">
        02
      </span>

      {/* Field team — frosted chip with diamond pin */}
      <span className="absolute top-0 left-3 z-30 flex items-center gap-1.5 border border-brand-orange/70 bg-paper/90 px-2.5 py-1 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_35%,transparent)] backdrop-blur-[2px] sm:left-4 sm:text-[0.6rem]">
        <span
          aria-hidden="true"
          className="size-1.5 rotate-45 bg-brand-orange"
        />
        Field team
      </span>

      {/* Main capture frame — fills down to marquee when fillHeight */}
      <div
        className={cn(
          "relative mt-5 border border-brand-navy/15 bg-paper p-2 shadow-[0_16px_36px_rgb(49_65_114/0.14)] sm:mt-6 sm:p-3",
          fillHeight && "flex min-h-0 flex-1 flex-col",
        )}
      >
        {/* Corner brackets */}
        <span className="pointer-events-none absolute top-1.5 left-1.5 z-20 h-5 w-5 border-t-2 border-l-2 border-brand-orange" />
        <span className="pointer-events-none absolute top-1.5 right-1.5 z-20 h-5 w-5 border-t-2 border-r-2 border-brand-orange" />
        <span className="pointer-events-none absolute bottom-1.5 left-1.5 z-20 h-5 w-5 border-b-2 border-l-2 border-brand-teal" />
        <span className="pointer-events-none absolute right-1.5 bottom-1.5 z-20 h-5 w-5 border-r-2 border-b-2 border-brand-teal" />

        <div
          className={cn(
            "overflow-hidden bg-mist ring-1 ring-brand-navy/10",
            fillHeight ? "relative min-h-[18rem] flex-1" : undefined,
          )}
        >
          <GalleryImage
            image={photo}
            decorative
            sizes={
              compact
                ? "100vw"
                : "(min-width: 1280px) 42vw, 48vw"
            }
            className={cn(
              "w-full object-cover object-[center_35%]",
              compact && "aspect-[16/9] h-auto object-[center_30%]",
              fillHeight && "absolute inset-0 h-full w-full",
              !compact && !fillHeight && "aspect-[4/3] h-auto",
            )}
          />
        </div>

        {/* HUD caption bar */}
        <div className="mt-2.5 flex shrink-0 items-center gap-2 border-t border-dashed border-brand-navy/10 pt-2.5">
          <span className="size-1.5 rotate-45 bg-brand-orange" />
          <span className="font-display text-[0.5rem] font-semibold tracking-[0.16em] text-brand-navy/45 uppercase sm:text-[0.55rem]">
            Field capture
          </span>
          <span className="h-px flex-1 bg-brand-navy/10" />
          <span className="font-display text-[0.5rem] tracking-[0.14em] text-brand-teal/55 uppercase sm:text-[0.55rem]">
            Live
          </span>
        </div>
      </div>

      <span className="absolute -right-2 top-[38%] size-2 rotate-45 bg-brand-orange" />
      <span className="absolute bottom-10 -left-2 size-2 rounded-full border-2 border-brand-teal/50" />
    </div>
  );
}

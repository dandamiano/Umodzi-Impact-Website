"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { homePage } from "@/lib/constants";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";
import type { GalleryItem, PackageOffering } from "@/types/content";

type HomePackagesTeaserProps = {
  items: readonly PackageOffering[];
  photo?: GalleryItem;
};

/**
 * Packages teaser — title + punch on the left with image below;
 * packages list aligned to the title row on the right; equal column height.
 */
export function HomePackagesTeaser({ items, photo }: HomePackagesTeaserProps) {
  const { ref, enhanced, visible } = useScrollReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px",
  });

  return (
    <section
      ref={ref}
      aria-labelledby="packages-heading"
      className={cn(
        "packages-reveal relative isolate overflow-x-clip bg-wash-orange py-14 sm:py-16 lg:py-20",
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,color-mix(in_srgb,var(--color-brand-orange)_12%,transparent)_0%,transparent_38%),radial-gradient(ellipse_at_88%_12%,color-mix(in_srgb,var(--color-brand-navy)_8%,transparent),transparent_48%)]" />
        <span className="absolute top-[18%] left-[6%] hidden h-16 w-16 border-t-2 border-l-2 border-brand-orange/25 sm:block" />
        <span className="absolute right-[8%] bottom-[22%] hidden h-10 w-10 border-r-2 border-b-2 border-brand-teal/25 lg:block" />
      </div>

      <Container className="relative">
        <div className="packages-masthead mb-6 flex flex-wrap items-center gap-3 lg:mb-8">
          <span className="inline-flex items-center gap-1.5 border border-brand-orange/60 bg-paper px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-navy uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_35%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {homePage.packagesStamp}
          </span>
          <span
            aria-hidden="true"
            className="font-display text-[0.55rem] font-semibold tracking-[0.18em] text-brand-navy/30 uppercase"
          >
            Short → deep
          </span>
        </div>

        {/* Title row left · Packages list right — same top line; equal height columns */}
        <div className="packages-body grid items-stretch gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(16rem,0.95fr)] lg:gap-10 xl:gap-12">
          <div className="flex min-w-0 flex-col">
            <h2
              id="packages-heading"
              className="font-billboard text-[clamp(1.5rem,3.3vw,2.25rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase"
            >
              <span className="block leading-[0.95]">From a short</span>
              <span className="mt-1.5 flex flex-wrap items-end gap-x-3 gap-y-2 leading-[0.95] sm:mt-2 sm:gap-x-4">
                <span>session</span>
                <span className="mb-0.5 inline-flex max-w-[14rem] items-center gap-2 font-serif text-base font-normal normal-case tracking-normal text-brand-navy/75 sm:mb-1 sm:max-w-none sm:text-lg lg:text-xl">
                  <span
                    aria-hidden="true"
                    className="hidden h-px w-5 bg-brand-orange sm:block"
                  />
                  {homePage.packagesTitlePunch}
                </span>
              </span>
            </h2>

            {photo ? (
              <div className="packages-media relative mt-8 min-h-0 flex-1 lg:mt-10">
                <div className="absolute -inset-x-1 -top-1 bottom-2 bg-brand-navy/8" />
                <div className="relative h-full min-h-[14rem] overflow-hidden border border-brand-navy/10 bg-paper sm:min-h-[18rem] lg:min-h-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 z-20 border-t-[2.5rem] border-l-[2.5rem] border-t-brand-orange border-l-transparent"
                  />
                  <GalleryImage
                    image={photo}
                    decorative
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-brand-navy/80 to-transparent px-4 pt-10 pb-3">
                    <span className="size-1.5 rotate-45 bg-brand-orange" />
                    <span className="font-display text-[0.6rem] font-semibold tracking-[0.16em] text-paper uppercase">
                      {homePage.packagesPhotoStamp}
                    </span>
                    <span className="h-px flex-1 bg-paper/25" />
                    <span className="font-display text-[0.55rem] tracking-[0.14em] text-paper/70 uppercase">
                      Go deeper
                    </span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="packages-runway relative flex min-w-0 flex-col">
            <div className="mb-4 flex items-center gap-2.5 lg:min-h-[2.6rem]">
              <span
                aria-hidden="true"
                className="h-3 w-3 bg-brand-orange"
                style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }}
              />
              <span className="font-display text-[0.55rem] font-semibold tracking-[0.18em] text-brand-navy/45 uppercase">
                {homePage.packagesListLabel}
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-brand-navy/10"
              />
            </div>

            <ol className="relative flex flex-1 flex-col gap-2.5">
              <span
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[1.15rem] w-px bg-gradient-to-b from-brand-orange via-brand-orange/50 to-brand-navy/40"
              />

              {items.map((item, index) => {
                const isExecutive = item.tier === "executive";

                return (
                  <li key={item.id} className="relative">
                    <Link
                      href={`/packages#${item.id}`}
                      className={cn(
                        "packages-runway-card group relative flex items-start gap-3.5 border bg-paper py-3.5 pr-3.5 pl-3 outline-offset-4 motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-300",
                        "hover:-translate-x-0.5 hover:border-brand-orange/45 hover:shadow-[3px_4px_0_0_color-mix(in_srgb,var(--color-brand-navy)_12%,transparent)]",
                        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal",
                        item.tier === "featured"
                          ? "border-brand-orange/40"
                          : "border-brand-navy/12",
                        isExecutive &&
                          "border-brand-navy/25 bg-mist shadow-[inset_3px_0_0_0_var(--color-brand-navy)]",
                      )}
                      style={
                        {
                          ["--runway-item-delay" as string]: `${index * 60}ms`,
                        } as React.CSSProperties
                      }
                    >
                      <span
                        className={cn(
                          "relative z-10 flex size-9 shrink-0 items-center justify-center border font-billboard text-sm font-extrabold tracking-tight",
                          isExecutive
                            ? "border-brand-navy bg-brand-navy text-brand-orange"
                            : "border-brand-orange/50 bg-wash-orange text-brand-orange",
                        )}
                      >
                        {String(item.step).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="font-display text-base font-semibold tracking-tight text-brand-navy">
                            {item.name}
                          </span>
                          <span className="font-display text-[0.7rem] font-medium tracking-wide text-brand-teal uppercase">
                            {item.duration}
                          </span>
                        </span>
                        <span className="mt-1 block font-serif text-sm leading-snug text-brand-navy/65">
                          {item.outcome}
                        </span>
                        {item.badge ? (
                          <span className="mt-2 inline-flex border border-brand-orange/50 bg-brand-orange/15 px-1.5 py-0.5 font-display text-[0.5rem] font-semibold tracking-[0.12em] text-brand-orange uppercase">
                            {item.badge}
                          </span>
                        ) : null}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1 size-1.5 shrink-0 rotate-45 bg-brand-navy/20 motion-safe:transition-colors group-hover:bg-brand-orange"
                      />
                    </Link>
                  </li>
                );
              })}
            </ol>

            <div className="relative mt-auto pt-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 hidden h-16 w-16 border-r-2 border-b-2 border-brand-orange/35 sm:block"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 hidden size-2 rotate-45 bg-brand-orange sm:block"
              />
              <p className="relative max-w-sm font-serif text-base leading-snug text-brand-navy/70 sm:text-lg">
                {homePage.packagesLede}
              </p>
              <div className="relative mt-4 flex flex-wrap items-end justify-between gap-4">
                <ButtonLink href="/packages" variant="primary" size="large">
                  {homePage.packagesAction}
                </ButtonLink>
                <span className="mb-1 inline-flex items-center gap-1.5 font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
                  {items.length} levels
                  <span
                    aria-hidden="true"
                    className="size-1.5 rotate-45 bg-brand-teal/50"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

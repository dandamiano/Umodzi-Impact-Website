"use client";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { homePage } from "@/lib/constants";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/content";

type HomeClosingProps = {
  photo?: GalleryItem;
};

/**
 * Home closing — About CTA. Same plate + Unbounded language as Services / Field notes.
 * Own job: send people to /about (contact as secondary).
 */
export function HomeClosing({ photo }: HomeClosingProps) {
  const { ref, enhanced, visible } = useScrollReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px",
  });

  return (
    <section
      ref={ref}
      aria-labelledby="home-closing-heading"
      className={cn(
        "closing-reveal relative isolate overflow-x-clip bg-wash-orange py-14 sm:py-16 lg:py-20",
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,color-mix(in_srgb,var(--color-brand-orange)_22%,transparent),transparent_46%),radial-gradient(ellipse_at_92%_100%,color-mix(in_srgb,var(--color-brand-navy)_8%,transparent),transparent_48%)]" />
        <span className="absolute top-14 right-[11%] size-2.5 rotate-45 bg-brand-navy/30" />
        <span className="absolute bottom-24 left-[7%] hidden h-12 w-12 border border-dashed border-brand-navy/15 sm:block" />
      </div>

      <Container className="relative">
        <div className="closing-masthead mb-6 flex flex-wrap items-center gap-3 lg:mb-8">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {homePage.closingStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            Meet the crew
          </span>
        </div>

        <div className="closing-body overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(14rem,0.85fr)]">
            <div className="relative min-w-0 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
              />

              <h2
                id="home-closing-heading"
                className="font-billboard text-[clamp(1.65rem,3.8vw,2.65rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.06]"
              >
                <span className="block">{homePage.closingTitleLead}</span>
                <span className="mt-1 block text-brand-orange">
                  {homePage.closingTitlePunch}
                </span>
              </h2>

              <p className="relative mt-4 max-w-md border-l-2 border-brand-orange/70 pl-3.5 font-serif text-lg leading-snug text-brand-navy/80 sm:mt-5 sm:pl-4 sm:text-xl">
                {homePage.closingLede}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                <ButtonLink
                  href={homePage.closingPrimary.href}
                  variant="primary"
                  size="large"
                >
                  {homePage.closingPrimary.label}
                </ButtonLink>
                <ButtonLink
                  href={homePage.closingSecondary.href}
                  variant="secondary"
                  size="large"
                >
                  {homePage.closingSecondary.label}
                </ButtonLink>
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-brand-navy/20 lg:hidden"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-brand-navy/20 lg:hidden"
              />
            </div>

            {photo ? (
              <div className="closing-photo relative min-h-[14rem] border-t border-brand-navy/10 bg-mist lg:min-h-0 lg:border-t-0 lg:border-l">
                <span className="absolute top-3 left-3 z-20 flex items-center gap-1.5 border border-brand-orange/70 bg-paper/90 px-2 py-1 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_35%,transparent)] backdrop-blur-[2px] sm:top-4 sm:left-4">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rotate-45 bg-brand-orange"
                  />
                  {homePage.closingPhotoStamp}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 z-20 h-5 w-5 border-t-2 border-r-2 border-brand-orange sm:top-4 sm:right-4"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 z-20 h-5 w-5 border-b-2 border-l-2 border-brand-orange sm:bottom-4 sm:left-4"
                />
                <GalleryImage
                  image={photo}
                  sizes="(min-width: 1024px) 32vw, 90vw"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

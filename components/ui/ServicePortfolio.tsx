import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { PostcardClosing } from "@/components/ui/PostcardClosing";
import { ServicePathwayNav } from "@/components/ui/ServicePathwayNav";
import { ServicePathways } from "@/components/ui/ServicePathways";
import type { ServiceGroup } from "@/data/services";
import { servicesPage } from "@/lib/constants";
import type { GalleryItem } from "@/types/content";

type ServicePortfolioProps = {
  groups: readonly ServiceGroup[];
  heroPhoto?: GalleryItem;
  supportPhoto?: GalleryItem;
  closingPhoto?: GalleryItem;
  packagesHref?: string;
};

export function ServicePortfolio({
  groups,
  heroPhoto,
  supportPhoto,
  closingPhoto,
  packagesHref = "/packages",
}: ServicePortfolioProps) {
  return (
    <>
      <PageHero
        brandLabel={servicesPage.brandLabel}
        headlineLead={servicesPage.headlineLead}
        headlinePunch={servicesPage.headlinePunch}
        lede={servicesPage.lede}
        primary={servicesPage.heroPrimary}
        secondary={servicesPage.heroSecondary}
        photoStamp={servicesPage.photoStamp}
        stamp={servicesPage.stamp}
        photo={heroPhoto}
        support={supportPhoto}
      />

      <section
        id="what-we-do"
        aria-labelledby="services-list-heading"
        className="relative z-0 -mt-px scroll-mt-20 overflow-x-clip bg-paper pt-20 pb-14 sm:pt-24 sm:pb-16"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="home-dots absolute inset-0 opacity-[0.14]" />
          <span className="absolute top-16 right-[12%] size-2.5 rotate-12 bg-brand-orange/55" />
        </div>

        <Container className="relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <header className="home-rise min-w-0">
              <span
                className="gallery-stamp mb-4 inline-block rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
                aria-hidden="true"
              >
                {servicesPage.listStamp}
              </span>
              <h2
                id="services-list-heading"
                className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
              >
                {servicesPage.listTitleLead}{" "}
                <span className="gallery-punch relative inline-block text-brand-orange">
                  {servicesPage.listTitlePunch}
                </span>
              </h2>
              <p className="mt-4 font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl lg:whitespace-nowrap">
                {servicesPage.listLede}
              </p>

              <ServicePathwayNav groups={groups} label={servicesPage.listNavLabel} />
            </header>

            {/* Packages note, pinned bottom-right of the header like a clipping */}
            <div className="home-rise relative shrink-0 self-start rotate-1 border border-brand-navy/10 bg-paper px-4 py-2.5 sm:px-5 sm:py-3.5 shadow-[0_12px_28px_rgb(49_65_114/0.12)] lg:self-end">
              <span
                aria-hidden="true"
                className="gallery-tape absolute -top-1.5 left-1/2 z-10 h-2.5 w-10 -translate-x-1/2 -rotate-3"
              />
              {/* One row on phones; stacked note from tablet up */}
              <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 sm:flex-col sm:items-start sm:gap-1">
                <span className="font-serif text-base text-brand-navy/75 italic sm:text-lg">
                  {servicesPage.packagesHint}
                </span>
                <Link
                  href={packagesHref}
                  className="inline-flex min-h-11 items-center font-display text-sm font-medium whitespace-nowrap text-brand-navy underline decoration-brand-orange/70 underline-offset-4 motion-safe:transition-colors hover:text-brand-teal sm:min-h-0 sm:text-base"
                >
                  {servicesPage.packagesHintAction}
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <ServicePathways groups={groups} askLabel={servicesPage.askLabel} />
          </div>
        </Container>
      </section>

      <PostcardClosing
        titleId="services-closing-heading"
        stamp={servicesPage.closingStamp}
        titleLead={servicesPage.closingTitleLead}
        titlePunch={servicesPage.closingTitlePunch}
        lede={servicesPage.closingLede}
        signoff={servicesPage.closingSignoff}
        photoStamp={servicesPage.closingPhotoStamp}
        primary={servicesPage.closingPrimary}
        photo={closingPhoto ?? heroPhoto}
      />
    </>
  );
}

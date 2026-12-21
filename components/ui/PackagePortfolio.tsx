import { Container } from "@/components/ui/Container";
import { PackageList } from "@/components/ui/PackageList";
import { PageHero } from "@/components/ui/PageHero";
import { PostcardClosing } from "@/components/ui/PostcardClosing";
import { packagesPage } from "@/lib/constants";
import type { GalleryItem, PackageOffering } from "@/types/content";

type PackagePortfolioProps = {
  items: readonly PackageOffering[];
  heroPhoto?: GalleryItem;
  supportPhoto?: GalleryItem;
  closingPhoto?: GalleryItem;
};

export function PackagePortfolio({
  items,
  heroPhoto,
  supportPhoto,
  closingPhoto,
}: PackagePortfolioProps) {
  return (
    <>
      <PageHero
        brandLabel={packagesPage.brandLabel}
        headlineLead={packagesPage.headlineLead}
        headlinePunch={packagesPage.headlinePunch}
        lede={packagesPage.lede}
        primary={packagesPage.heroPrimary}
        secondary={packagesPage.heroSecondary}
        photoStamp={packagesPage.photoStamp}
        stamp={packagesPage.stamp}
        photo={heroPhoto}
        support={supportPhoto}
      />

      <section
        id="pathway"
        aria-labelledby="packages-pathway-heading"
        className="relative z-0 -mt-px scroll-mt-20 overflow-x-clip bg-paper pt-20 pb-14 sm:pt-24 sm:pb-16"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="home-dots absolute inset-0 opacity-[0.14]" />
          <span className="absolute top-16 right-[12%] size-2.5 rotate-12 bg-brand-orange/55" />
        </div>

        <Container className="relative">
          <header className="home-rise">
            <span
              className="gallery-stamp mb-4 inline-block rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
              aria-hidden="true"
            >
              {packagesPage.pathwayStamp}
            </span>
            <h2
              id="packages-pathway-heading"
              className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
            >
              {packagesPage.pathwayTitleLead}{" "}
              <span className="gallery-punch relative inline-block text-brand-orange">
                {packagesPage.pathwayTitlePunch}
              </span>
            </h2>
            <p className="mt-4 font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl lg:whitespace-nowrap">
              {packagesPage.pathwayLede}
            </p>
          </header>

          <div className="mt-10 sm:mt-12">
            <PackageList items={items} heading="h3" />
          </div>
        </Container>
      </section>

      <PostcardClosing
        titleId="packages-closing-heading"
        stamp={packagesPage.closingStamp}
        titleLead={packagesPage.closingTitleLead}
        titlePunch={packagesPage.closingTitlePunch}
        lede={packagesPage.closingLede}
        signoff={packagesPage.closingSignoff}
        photoStamp={packagesPage.closingPhotoStamp}
        primary={packagesPage.closingPrimary}
        photo={closingPhoto ?? heroPhoto}
      />
    </>
  );
}

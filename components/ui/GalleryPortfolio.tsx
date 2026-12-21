import { Container } from "@/components/ui/Container";
import { GalleryStrip } from "@/components/ui/GalleryStrip";
import { GalleryWall } from "@/components/ui/GalleryWall";
import { PageHero } from "@/components/ui/PageHero";
import { PostcardClosing } from "@/components/ui/PostcardClosing";
import { galleryPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { FeaturedPhoto, GalleryItem } from "@/types/content";

type GalleryPortfolioProps = {
  spotlight: readonly FeaturedPhoto[];
  wall: readonly GalleryItem[];
  heroPhoto?: GalleryItem;
  supportPhoto?: GalleryItem;
  closingPhoto?: GalleryItem;
  /** Team-building line per photo src, shown in the enlarged view. */
  phrases?: Readonly<Record<string, string>>;
};

export function GalleryPortfolio({
  spotlight,
  wall,
  heroPhoto,
  supportPhoto,
  closingPhoto,
  phrases,
}: GalleryPortfolioProps) {
  const hasSpotlight = spotlight.length > 0;

  return (
    <>
      <PageHero
        brandLabel={galleryPage.brandLabel}
        headlineLead={galleryPage.headlineLead}
        headlinePunch={galleryPage.headlinePunch}
        lede={galleryPage.lede}
        primary={
          hasSpotlight
            ? galleryPage.heroPrimary
            : { ...galleryPage.heroPrimary, href: "#gallery-wall" }
        }
        secondary={galleryPage.heroSecondary}
        photoStamp={galleryPage.photoStamp}
        stamp={galleryPage.stamp}
        photo={heroPhoto}
        support={supportPhoto}
      />

      {hasSpotlight ? (
        <section
          id="gallery-spotlight"
          aria-labelledby="gallery-spotlight-heading"
          className="relative z-0 -mt-px scroll-mt-20 overflow-x-clip bg-paper pt-12 pb-12 sm:pt-14 sm:pb-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="home-dots absolute inset-0 opacity-[0.14]" />
            <span className="absolute top-16 right-[12%] size-2.5 rotate-12 bg-brand-orange/55" />
          </div>

          <Container className="relative">
            <SectionHeader
              id="gallery-spotlight-heading"
              stamp={galleryPage.spotlightStamp}
              title={galleryPage.spotlightTitle}
            />

            <GalleryStrip
              images={spotlight}
              title={galleryPage.spotlightTitle}
              phrases={phrases}
            />
          </Container>
        </section>
      ) : null}

      <section
        id="gallery-wall"
        aria-labelledby="gallery-wall-heading"
        className={cn(
          "relative z-0 scroll-mt-20 overflow-x-clip bg-wash-teal py-12 sm:py-14",
          !hasSpotlight && "-mt-px",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <span className="absolute top-12 left-[10%] size-2 rotate-12 bg-brand-orange/60" />
          <span className="absolute top-20 right-[9%] hidden size-3 rounded-full border border-brand-green/40 sm:block" />
        </div>

        <Container className="relative">
          <SectionHeader
            id="gallery-wall-heading"
            stamp={galleryPage.wallStamp}
            title={galleryPage.wallTitle}
            lede={galleryPage.wallLede}
          />

          <GalleryWall
            images={wall}
            sectionId="gallery-wall"
            navLabel={galleryPage.wallNavLabel}
            title={galleryPage.wallTitle}
            phrases={phrases}
          />
        </Container>
      </section>

      <PostcardClosing
        titleId="gallery-closing-heading"
        stamp={galleryPage.closingStamp}
        titleLead={galleryPage.closingTitleLead}
        titlePunch={galleryPage.closingTitlePunch}
        lede={galleryPage.closingLede}
        signoff={galleryPage.closingSignoff}
        photoStamp={galleryPage.closingPhotoStamp}
        primary={galleryPage.closingPrimary}
        photo={closingPhoto ?? heroPhoto}
      />
    </>
  );
}

function SectionHeader({
  id,
  stamp,
  title,
  lede,
}: {
  id: string;
  stamp: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="home-rise relative max-w-2xl">
      <span
        className="gallery-stamp mb-3 inline-block rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
        aria-hidden="true"
      >
        {stamp}
      </span>
      <h2
        id={id}
        className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {lede ? (
        <p className="mt-4 max-w-lg font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl">
          {lede}
        </p>
      ) : null}
    </header>
  );
}

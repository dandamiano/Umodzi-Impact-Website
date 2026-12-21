import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { HeroDecor } from "@/components/ui/HeroDecor";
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
      <ServicesHero photo={heroPhoto} support={supportPhoto} />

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

function ServicesHero({
  photo,
  support,
}: {
  photo?: GalleryItem;
  support?: GalleryItem;
}) {
  return (
    <section className="motion-enter relative z-20 isolate overflow-visible bg-wash-orange text-brand-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-accent-glow absolute inset-0" />
        <HeroDecor tone="accent" />
      </div>

      <Container className="relative z-40 pt-12 pb-5 sm:pt-14 sm:pb-6 lg:pt-16 lg:pb-7">
        <div className="flex flex-col gap-8 sm:grid sm:grid-cols-[minmax(0,1.05fr)_minmax(16rem,1fr)] sm:items-start sm:gap-5 lg:gap-8">
          <header className="home-rise relative order-1 min-w-0 sm:pt-2 lg:pt-3">
            <p className="font-display text-[0.65rem] font-semibold tracking-[0.2em] text-brand-orange uppercase sm:text-xs sm:tracking-[0.22em]">
              {servicesPage.brandLabel}
            </p>

            <h1 className="mt-3 max-w-xl font-display text-4xl font-medium tracking-tight text-brand-navy sm:mt-4 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.02]">
              <span className="block text-brand-navy/88">
                {servicesPage.headlineLead}
              </span>
              <span className="gallery-punch relative mt-1 inline-block text-brand-orange sm:mt-1.5">
                {servicesPage.headlinePunch}
              </span>
            </h1>

            <p className="mt-4 max-w-md font-serif text-lg leading-snug text-brand-navy/75 sm:mt-5 sm:text-xl">
              {servicesPage.lede}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7">
              <ButtonLink
                href={servicesPage.heroPrimary.href}
                variant="primary"
                size="large"
                className="motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5"
              >
                {servicesPage.heroPrimary.label}
              </ButtonLink>
              <Link
                href={servicesPage.heroSecondary.href}
                className="font-display text-sm font-medium text-brand-navy/70 underline decoration-brand-orange/80 underline-offset-4 motion-safe:transition-colors hover:text-brand-navy"
              >
                {servicesPage.heroSecondary.label}
              </Link>
            </div>
          </header>

          {photo ? (
            <div
              aria-hidden="true"
              className="gallery-rise relative order-2 mx-auto mb-16 w-full max-w-[19rem] sm:mt-10 sm:mb-0 sm:max-w-[22rem] sm:justify-self-end lg:mt-14 lg:max-w-[28rem]"
            >
              <div className="relative -rotate-2">
                <div className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,color-mix(in_srgb,var(--color-brand-orange)_42%,transparent),transparent_70%)] opacity-90" />
                <div className="absolute inset-3 translate-x-2.5 translate-y-2.5 rotate-[3deg] bg-wash-green/65" />

                <span className="gallery-stamp absolute -top-4 left-1/2 z-20 -translate-x-1/2 -rotate-3 whitespace-nowrap border border-brand-orange/80 bg-paper px-2.5 py-0.5 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-orange uppercase sm:-top-5 sm:text-[0.65rem]">
                  {servicesPage.photoStamp}
                </span>

                <div className="gallery-polaroid relative border border-brand-navy/10 bg-paper p-2 pb-5 shadow-[0_18px_40px_rgb(49_65_114/0.16)] sm:p-2.5 sm:pb-6">
                  <span className="gallery-tape absolute -top-1.5 left-[14%] z-10 -rotate-6" />
                  <span className="gallery-tape absolute -top-1 right-[12%] z-10 rotate-[9deg] scale-90 opacity-95" />
                  <div className="overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                    <GalleryImage
                      image={photo}
                      priority
                      sizes="(min-width: 1024px) 26vw, (min-width: 640px) 36vw, 80vw"
                      className="aspect-[3/2] h-auto w-full object-cover object-[center_35%]"
                    />
                  </div>
                </div>

                <span className="absolute -right-2.5 top-[42%] size-2.5 rotate-12 bg-brand-orange/85" />

                {/* Second photo: tucked into the main photo's lower-right corner and hanging below it (matches the About hero) */}
                {support ? (
                  <div className="absolute right-3 -bottom-20 z-30 w-[6.5rem] sm:right-4 sm:-bottom-24 sm:w-[7.75rem] lg:right-5 lg:-bottom-28 lg:w-[8.5rem]">
                    <div className="gallery-polaroid relative rotate-3 border border-brand-navy/10 bg-paper p-1.5 pb-4 shadow-[0_16px_32px_rgb(0_0_0/0.28)] sm:p-2 sm:pb-5">
                      <span className="gallery-tape absolute -top-1 left-2 z-10 -rotate-6 scale-90" />
                      <span className="gallery-tape absolute -top-0.5 right-2 z-10 rotate-6 scale-75 opacity-90" />
                      <div className="overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                        <GalleryImage
                          image={support}
                          sizes="(min-width: 1024px) 9rem, (min-width: 640px) 8rem, 7rem"
                          className="aspect-[4/5] h-auto w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </Container>

      <div className="relative z-20 -mb-px" aria-hidden="true">
        {/* Straight, borderless bottom edge (matches the About hero) */}
        <div className="h-10 sm:h-12" />

        <div className="pointer-events-none absolute bottom-0 left-[12%] z-30 translate-y-[35%] sm:left-[18%] lg:left-[42%] lg:translate-y-[42%]">
          <div className="relative -rotate-2">
            <span className="gallery-tape absolute -top-1 left-1/2 z-10 h-2.5 w-10 -translate-x-1/2 rotate-[-4deg]" />
            <div className="relative border-2 border-brand-navy bg-paper px-3.5 py-2 shadow-[0_12px_28px_rgb(49_65_114/0.2)] sm:px-4 sm:py-2.5">
              <span className="absolute inset-1 border border-dashed border-brand-orange/55" />
              <p className="relative font-display text-[0.6rem] font-semibold tracking-[0.18em] text-brand-navy uppercase sm:text-[0.65rem]">
                {servicesPage.stamp}
              </p>
            </div>
            <span className="absolute -right-1.5 -bottom-1.5 size-2 rotate-12 bg-brand-orange" />
          </div>
        </div>
      </div>
    </section>
  );
}

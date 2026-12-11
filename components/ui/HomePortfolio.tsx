import { AudienceRoster } from "@/components/ui/AudienceRoster";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { HeroDecor } from "@/components/ui/HeroDecor";
import { HomePackagesTeaser } from "@/components/ui/HomePackagesTeaser";
import { PhotographFeature } from "@/components/ui/PhotographFeature";
import { HomeClosing } from "@/components/ui/HomeClosing";
import { HomeServicesPeek } from "@/components/ui/HomeServicesPeek";
import type { AudienceItem } from "@/data/audiences";
import type { ServiceGroup } from "@/data/services";
import { homePage } from "@/lib/constants";
import type { FeaturedPhoto, GalleryItem, PackageOffering } from "@/types/content";

type HomePortfolioProps = {
  heroPhoto?: GalleryItem;
  supportPhoto?: GalleryItem;
  accentPhoto?: GalleryItem;
  audiencePhoto?: GalleryItem;
  packagesPhoto?: GalleryItem;
  closingPhoto?: GalleryItem;
  audiences: readonly AudienceItem[];
  packages: readonly PackageOffering[];
  featuredPhoto?: FeaturedPhoto;
  featuredSupports: readonly FeaturedPhoto[];
  serviceGroups: readonly ServiceGroup[];
};

export function HomePortfolio({
  heroPhoto,
  supportPhoto,
  accentPhoto,
  audiencePhoto,
  packagesPhoto,
  closingPhoto,
  audiences,
  packages,
  featuredPhoto,
  featuredSupports,
  serviceGroups,
}: HomePortfolioProps) {
  return (
    <>
      <HomeHero
        photo={heroPhoto}
        support={supportPhoto}
        accent={accentPhoto}
      />

      <AudienceRoster
        titleId="audiences-heading"
        items={audiences}
        photo={audiencePhoto}
      />

      <HomePackagesTeaser items={packages} photo={packagesPhoto} />

      <PhotographFeature
        titleId="photographs-heading"
        lead={featuredPhoto}
        supports={featuredSupports}
        cta={{ href: "/gallery", label: homePage.photographsAction }}
      />

      <HomeServicesPeek groups={serviceGroups} />

      <HomeClosing photo={closingPhoto ?? heroPhoto} />
    </>
  );
}

/**
 * Home hero — orange energy ground + plate composition.
 * Quote-paper keeps the scrapbook subtitle; billboard + photo panel match the redesign.
 */
function HomeHero({
  photo,
  support,
  accent,
}: {
  photo?: GalleryItem;
  support?: GalleryItem;
  accent?: GalleryItem;
}) {
  const sidePhoto = support ?? accent;

  return (
    <section className="motion-enter relative isolate overflow-visible bg-brand-orange text-brand-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-energy-glow absolute inset-0" />
        <HeroDecor tone="energy" />
      </div>

      <Container className="relative py-12 sm:py-14 lg:py-16">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6 lg:mb-7">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/20 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-navy)_35%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {homePage.stamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/20 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/55 uppercase">
            {homePage.metaLabel}
          </span>
        </div>

        <div className="relative lg:pr-8">
          <div className="overflow-hidden border border-brand-navy/15 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_18%,transparent)]">
            <div className="grid lg:grid-cols-[minmax(0,1.08fr)_minmax(17rem,0.92fr)] lg:items-stretch">
              <header className="home-rise relative flex min-w-0 flex-col justify-center px-5 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-9">
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
                />

                <h1 className="font-billboard text-[clamp(1.65rem,3.6vw,2.65rem)] font-extrabold tracking-[-0.035em] text-brand-navy uppercase leading-[1.05]">
                  <span className="block">{homePage.headlineLead}</span>
                  <span className="mt-1 block text-brand-orange">
                    {homePage.headlinePunch}
                  </span>
                </h1>

                <div className="quote-paper relative mt-5 max-w-xl rotate-[-1.25deg] px-6 py-4 sm:mt-6 sm:px-7 sm:py-5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 border border-dashed border-brand-navy/20"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 right-[18%] z-20 size-2.5 rounded-full border border-brand-navy/30 bg-brand-orange"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 z-10 border-t-[14px] border-l-[14px] border-t-wash-orange border-l-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-4 font-display text-3xl leading-none text-brand-orange/75 sm:left-5 sm:text-4xl"
                  >
                    “
                  </span>
                  <p className="relative z-10 pl-3 font-serif text-base leading-snug text-brand-navy sm:pl-4 sm:text-lg">
                    {homePage.lede}
                  </p>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-1.5 z-10 font-display text-3xl leading-none text-brand-orange/75 sm:right-4 sm:text-4xl"
                  >
                    ”
                  </span>
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 left-6 h-3 w-20 text-brand-navy/35"
                    viewBox="0 0 80 12"
                    fill="none"
                  >
                    <path
                      d="M2 7c12-3 22 2 34-1 10-2 18 3 28 1 5-1 10-2 14-1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                  <ButtonLink
                    href={homePage.heroPrimary.href}
                    variant="primary"
                    size="large"
                    className="w-full justify-center whitespace-nowrap sm:w-auto"
                  >
                    {homePage.heroPrimary.label}
                  </ButtonLink>
                  <ButtonLink
                    href={homePage.heroSecondary.href}
                    variant="secondary"
                    size="large"
                    className="hidden whitespace-nowrap sm:inline-flex"
                  >
                    {homePage.heroSecondary.label}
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
              </header>

              {photo ? (
                <div className="gallery-rise relative min-h-[16.5rem] border-t border-brand-navy/10 bg-mist sm:min-h-[19rem] lg:min-h-[23rem] lg:border-t-0 lg:border-l">
                  <span className="absolute top-3 left-3 z-20 flex items-center gap-1.5 border border-brand-orange/70 bg-paper/95 px-2.5 py-1 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_35%,transparent)] backdrop-blur-[2px] sm:top-4 sm:left-4">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rotate-45 bg-brand-orange"
                    />
                    {homePage.photoStamp}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 z-10 h-5 w-5 border-t-2 border-r-2 border-brand-orange sm:top-4 sm:right-4"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 z-10 h-5 w-5 border-b-2 border-l-2 border-brand-orange sm:bottom-4 sm:left-4"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 z-10 h-5 w-5 border-r-2 border-b-2 border-brand-orange sm:right-4 sm:bottom-4"
                  />
                  <GalleryImage
                    image={photo}
                    priority
                    sizes="(min-width: 1024px) 36vw, 90vw"
                    className="absolute inset-0 size-full object-cover object-[center_28%]"
                  />
                </div>
              ) : null}
            </div>
          </div>

          {sidePhoto ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[54%] right-0 z-20 hidden w-[7.75rem] translate-x-[34%] -translate-y-1/2 sm:block sm:w-[8.75rem] lg:w-[9.75rem]"
            >
              <div
                className="gallery-rise relative"
                style={{ animationDelay: "140ms" }}
              >
                <div className="absolute inset-2 translate-x-2.5 translate-y-2.5 rotate-[5deg] bg-wash-teal/75" />
                <div className="gallery-polaroid relative rotate-[3.5deg] border border-white/85 bg-paper p-1.5 pb-4 shadow-[0_20px_38px_rgb(0_0_0/0.3)] sm:p-2 sm:pb-5">
                  <span className="gallery-tape absolute -top-1 left-2 z-10 -rotate-6 scale-90" />
                  <span className="gallery-tape absolute -top-0.5 right-2 z-10 rotate-6 scale-75 opacity-90" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 left-1.5 z-20 h-3 w-3 border-t border-l border-brand-orange/85"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1.5 bottom-4 z-20 h-3 w-3 border-r border-b border-brand-orange/85"
                  />
                  <div className="overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                    <GalleryImage
                      image={sidePhoto}
                      sizes="(min-width: 1024px) 10vw, 18vw"
                      className="aspect-[4/5] h-auto w-full object-cover object-center"
                    />
                  </div>
                </div>
                <span className="absolute -right-1.5 top-[38%] size-2 rotate-45 bg-brand-navy" />
                <span className="absolute -bottom-1 left-[18%] size-2 rounded-full border border-brand-navy/25" />
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}


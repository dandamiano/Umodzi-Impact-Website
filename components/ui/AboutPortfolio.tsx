import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { HeroDecor } from "@/components/ui/HeroDecor";
import { MissionVision } from "@/components/ui/MissionVision";
import { ValuesList } from "@/components/ui/ValuesList";
import { AboutTeamShowcase } from "@/components/ui/AboutTeamShowcase";
import { aboutPage, site } from "@/lib/constants";
import type { GalleryItem } from "@/types/content";

type AboutPortfolioProps = {
  heroPhoto?: GalleryItem;
  supportPhoto?: GalleryItem;
  closingPhoto?: GalleryItem;
};

export function AboutPortfolio({
  heroPhoto,
  supportPhoto,
  closingPhoto,
}: AboutPortfolioProps) {
  return (
    <>
      <AboutHero photo={heroPhoto} support={supportPhoto} />

      <MissionVision
        missionId="mission-heading"
        visionId="vision-heading"
        mission={site.mission}
        vision={site.vision}
      />

      <AboutTeamShowcase />

      <section
        id="values"
        aria-labelledby="values-heading"
        className="relative isolate overflow-x-clip bg-wash-green py-12 sm:py-14 lg:py-16"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,color-mix(in_srgb,var(--color-brand-green)_16%,transparent),transparent_44%),radial-gradient(ellipse_at_92%_100%,color-mix(in_srgb,var(--color-brand-orange)_10%,transparent),transparent_48%)]" />
        </div>

        <Container className="relative">
          <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
            <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
              <span
                aria-hidden="true"
                className="size-1.5 rotate-45 bg-brand-orange"
              />
              {aboutPage.valuesStamp}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
            />
          </div>

          <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
            <div className="relative border-b border-brand-navy/10 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
              />

              <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                <h2
                  id="values-heading"
                  className="font-billboard text-[clamp(1.55rem,3.4vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]"
                >
                  <span>{aboutPage.valuesTitleLead} </span>
                  <span className="text-brand-orange">
                    {aboutPage.valuesTitlePunch}
                  </span>
                </h2>
                <span className="pb-1 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-navy/45 uppercase sm:text-[0.65rem]">
                  Seven commitments
                </span>
              </div>

              <p className="relative mt-3 max-w-xl border-l-2 border-brand-orange/70 pl-3.5 font-serif text-lg leading-snug text-brand-navy/80 sm:mt-4 sm:pl-4 sm:text-xl">
                {aboutPage.valuesLede}
              </p>
            </div>

            <ValuesList />
          </div>
        </Container>
      </section>

      <AboutClosing photo={closingPhoto ?? heroPhoto} />
    </>
  );
}

function AboutHero({
  photo,
  support,
}: {
  photo?: GalleryItem;
  support?: GalleryItem;
}) {
  return (
    <section className="motion-enter relative isolate overflow-visible bg-wash-orange text-brand-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-accent-glow absolute inset-0" />
        <HeroDecor tone="accent" />
      </div>

      <Container className="relative py-12 sm:py-14 lg:py-16">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6 lg:mb-7">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {aboutPage.stamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            Meet the crew
          </span>
        </div>

        <div className="relative lg:pr-8">
          <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
            <div className="grid lg:grid-cols-[minmax(0,1.08fr)_minmax(17rem,0.92fr)] lg:items-stretch">
              <header className="home-rise relative flex min-w-0 flex-col justify-center px-5 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-9">
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
                />

                <h1 className="font-billboard text-[clamp(1.85rem,4.2vw,3rem)] font-extrabold tracking-[-0.035em] text-brand-navy uppercase leading-[1.05] lg:whitespace-nowrap">
                  <span className="block">{aboutPage.headlineLead}</span>
                  <span className="block text-brand-orange">
                    {aboutPage.headlinePunch}
                  </span>
                </h1>

                <p className="relative mt-4 max-w-xl border-l-2 border-brand-orange/70 pl-3.5 text-justify font-serif text-lg leading-snug text-brand-navy/80 sm:mt-5 sm:pl-4 sm:text-xl">
                  {aboutPage.lede}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                  <ButtonLink
                    href={aboutPage.heroPrimary.href}
                    variant="primary"
                    size="large"
                    className="w-full justify-center px-3 whitespace-nowrap sm:w-auto"
                  >
                    {aboutPage.heroPrimary.label}
                  </ButtonLink>
                  <ButtonLink
                    href={aboutPage.heroSecondary.href}
                    variant="secondary"
                    size="large"
                    className="w-full justify-center px-3 whitespace-nowrap sm:w-auto"
                  >
                    {aboutPage.heroSecondary.label}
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
                    {aboutPage.photoStamp}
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
                    className="absolute inset-0 size-full object-cover object-[center_32%]"
                  />
                </div>
              ) : null}
            </div>
          </div>

          {support ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[54%] right-0 z-20 hidden w-[7.75rem] translate-x-[34%] -translate-y-1/2 sm:block sm:w-[8.75rem] lg:w-[9.75rem]"
            >
              <div className="gallery-rise relative" style={{ animationDelay: "140ms" }}>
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
                      image={support}
                      sizes="(min-width: 1024px) 10vw, 18vw"
                      className="aspect-[4/5] h-auto w-full object-cover object-center"
                    />
                  </div>
                </div>
                <span className="absolute -right-1.5 top-[38%] size-2 rotate-45 bg-brand-orange" />
                <span className="absolute -bottom-1 left-[18%] size-2 rounded-full border border-brand-navy/25" />
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

function AboutClosing({ photo }: { photo?: GalleryItem }) {
  return (
    <section
      aria-labelledby="about-closing-heading"
      className="relative isolate overflow-x-clip bg-wash-orange py-12 sm:py-14 lg:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,color-mix(in_srgb,var(--color-brand-orange)_20%,transparent),transparent_46%),radial-gradient(ellipse_at_92%_100%,color-mix(in_srgb,var(--color-brand-navy)_8%,transparent),transparent_48%)]" />
      </div>

      <Container className="relative">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {aboutPage.closingStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            Next step
          </span>
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(14rem,0.8fr)]">
            <div className="relative min-w-0 border-b border-brand-navy/10 px-5 py-5 sm:px-7 sm:py-6 lg:border-r lg:border-b-0 lg:px-8 lg:py-7">
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
              />

              <h2
                id="about-closing-heading"
                className="font-billboard text-[clamp(1.55rem,3.6vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.06]"
              >
                <span className="block">{aboutPage.closingTitleLead}</span>
                <span className="mt-1 block text-brand-orange">
                  {aboutPage.closingTitlePunch}
                </span>
              </h2>

              <p className="relative mt-4 max-w-xl font-serif text-lg leading-snug text-brand-navy/80 sm:mt-5 sm:text-xl">
                {aboutPage.closingLede}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                <ButtonLink
                  href={aboutPage.closingPrimary.href}
                  variant="primary"
                  size="large"
                >
                  {aboutPage.closingPrimary.label}
                </ButtonLink>
                <ButtonLink
                  href={aboutPage.closingSecondary.href}
                  variant="secondary"
                  size="large"
                >
                  {aboutPage.closingSecondary.label}
                </ButtonLink>
              </div>
            </div>

            {photo ? (
              <div className="relative min-h-[14rem] bg-mist sm:min-h-[16rem] lg:min-h-0">
                <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 border border-brand-orange/70 bg-paper/95 px-2.5 py-1 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_35%,transparent)] backdrop-blur-[2px] sm:top-4 sm:left-4">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rotate-45 bg-brand-orange"
                  />
                  {aboutPage.closingPhotoStamp}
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
                  sizes="(min-width: 1024px) 32vw, 90vw"
                  className="absolute inset-0 size-full object-cover object-center"
                />
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

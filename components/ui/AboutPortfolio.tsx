import Link from "next/link";
import type { ReactNode } from "react";
import { ApproachSteps } from "@/components/ui/ApproachSteps";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { HeroDecor } from "@/components/ui/HeroDecor";
import { MissionVision } from "@/components/ui/MissionVision";
import { PostcardClosing } from "@/components/ui/PostcardClosing";
import { TeamShowcase } from "@/components/ui/TeamShowcase";
import { withBasePath } from "@/lib/paths";
import { ValuesList } from "@/components/ui/ValuesList";
import { approachSteps } from "@/data/approach";
import { galleryPhoto } from "@/data/gallery";
import { aboutPage, site } from "@/lib/constants";
import type { GalleryItem } from "@/types/content";

/**
 * Placeholders (story) show while developing so the layout can be
 * reviewed, and are left out of production builds until real content lands.
 */
const showDrafts = process.env.NODE_ENV !== "production";

type AboutPortfolioProps = {
  heroPhoto?: GalleryItem;
  supportPhoto?: GalleryItem;
  closingPhoto?: GalleryItem;
  /** Faint photo behind the values wall, under a green wash. */
  valuesPhoto?: GalleryItem;
};

export function AboutPortfolio({
  heroPhoto,
  supportPhoto,
  closingPhoto,
  valuesPhoto,
}: AboutPortfolioProps) {
  return (
    <>
      <AboutHero photo={heroPhoto} support={supportPhoto} />

      <AboutStory />

      <AboutTeam />

      <AboutApproach />

      <section
        id="values"
        aria-labelledby="values-heading"
        className="relative isolate scroll-mt-20 overflow-x-clip bg-wash-green py-14 sm:py-16 lg:py-20"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {valuesPhoto ? (
            <>
              <div
                className="absolute inset-0 bg-cover bg-[center_45%] bg-no-repeat grayscale-[15%] pointer-fine:bg-fixed motion-reduce:bg-scroll"
                style={{ backgroundImage: `url(${withBasePath(valuesPhoto.src)})` }}
              />
              {/* Green overlay: firmer behind the heading for legibility, lighter around the notes so the photo shows */}
              <div className="absolute inset-0 bg-gradient-to-b from-wash-green/85 via-wash-green/55 to-wash-green/65" />
            </>
          ) : null}
          <div className="home-dots absolute inset-0 opacity-[0.16]" />
          <span className="absolute top-14 right-[12%] size-2.5 rotate-12 bg-brand-orange/55" />
        </div>

        <Container className="relative">
          <header className="home-rise max-w-2xl">
            <span
              className="gallery-stamp mb-4 inline-block rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
              aria-hidden="true"
            >
              {aboutPage.valuesStamp}
            </span>
            <h2
              id="values-heading"
              className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
            >
              {aboutPage.valuesTitleLead}{" "}
              <span className="gallery-punch relative inline-block text-brand-orange">
                {aboutPage.valuesTitlePunch}
              </span>
            </h2>
            <p className="mt-3 max-w-lg font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl">
              {aboutPage.valuesLede}
            </p>
          </header>

          <ValuesList />
        </Container>
      </section>

      <MissionVision
        titleId="mission-heading"
        mission={site.mission}
        vision={site.vision}
      />

      <PostcardClosing
        titleId="about-closing-heading"
        stamp={aboutPage.closingStamp}
        titleLead={aboutPage.closingTitleLead}
        titlePunch={aboutPage.closingTitlePunch}
        lede={aboutPage.closingLede}
        signoff={aboutPage.closingSignoff}
        photoStamp={aboutPage.closingPhotoStamp}
        primary={aboutPage.closingPrimary}
        photo={closingPhoto ?? heroPhoto}
      />
    </>
  );
}

/** Dashed "fill me in" note. Only rendered when showDrafts is true. */
function DraftNote({ children }: { children: ReactNode }) {
  return (
    <p className="border-2 border-dashed border-brand-orange/60 bg-wash-orange/60 px-4 py-3 font-display text-sm text-brand-navy/80">
      <span className="mr-2 font-semibold tracking-[0.14em] text-brand-orange uppercase">
        Draft
      </span>
      {children}
    </p>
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
              {aboutPage.brandLabel}
            </p>

            <h1 className="mt-3 max-w-xl font-display text-4xl font-medium tracking-tight text-brand-navy sm:mt-4 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.02]">
              <span className="block text-brand-navy/88">
                {aboutPage.headlineLead}
              </span>
              <span className="gallery-punch relative mt-1 inline-block text-brand-orange sm:mt-1.5">
                {aboutPage.headlinePunch}
              </span>
            </h1>

            <p className="mt-4 max-w-md font-serif text-lg leading-snug text-brand-navy/75 sm:mt-5 sm:text-xl">
              {aboutPage.lede}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7">
              <ButtonLink
                href={aboutPage.heroPrimary.href}
                variant="primary"
                size="large"
                className="motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5"
              >
                {aboutPage.heroPrimary.label}
              </ButtonLink>
              <Link
                href={aboutPage.heroSecondary.href}
                className="font-display text-sm font-medium text-brand-navy/70 underline decoration-brand-orange/80 underline-offset-4 motion-safe:transition-colors hover:text-brand-navy"
              >
                {aboutPage.heroSecondary.label}
              </Link>
            </div>
          </header>

          {photo ? (
            <div
              aria-hidden="true"
              className="gallery-rise relative order-2 mx-auto mb-16 w-full max-w-[19rem] sm:mt-10 sm:mb-0 sm:mb-0 sm:max-w-[22rem] sm:justify-self-end lg:mt-14 lg:max-w-[28rem]"
            >
              <div className="relative -rotate-2">
                <div className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,color-mix(in_srgb,var(--color-brand-orange)_42%,transparent),transparent_70%)] opacity-90" />
                <div className="absolute inset-3 translate-x-2.5 translate-y-2.5 rotate-[3deg] bg-wash-orange/80" />

                <span className="gallery-stamp absolute -top-4 left-1/2 z-20 -translate-x-1/2 -rotate-3 whitespace-nowrap border border-brand-orange/80 bg-paper px-2.5 py-0.5 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-orange uppercase sm:-top-5 sm:text-[0.65rem]">
                  {aboutPage.photoStamp}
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

                {/* Second photo: tucked into the main photo's lower-right corner and hanging below it (matches the Services hero) */}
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
        {/* Straight, borderless bottom edge */}
        <div className="h-10 sm:h-12" />

        <div className="pointer-events-none absolute bottom-0 left-[12%] z-30 translate-y-[35%] sm:left-[18%] lg:left-[42%] lg:translate-y-[42%]">
          <div className="relative -rotate-2">
            <span className="gallery-tape absolute -top-1 left-1/2 z-10 h-2.5 w-10 -translate-x-1/2 rotate-[-4deg]" />
            <div className="relative border-2 border-brand-navy bg-paper px-3.5 py-2 shadow-[0_12px_28px_rgb(49_65_114/0.2)] sm:px-4 sm:py-2.5">
              <span className="absolute inset-1 border border-dashed border-brand-orange/55" />
              <p className="relative font-display text-[0.6rem] font-semibold tracking-[0.18em] text-brand-navy uppercase sm:text-[0.65rem]">
                {aboutPage.stamp}
              </p>
            </div>
            <span className="absolute -right-1.5 -bottom-1.5 size-2 rotate-12 bg-brand-orange" />
          </div>
        </div>
      </div>

    </section>
  );
}

function AboutStory() {
  return (
    <section
      aria-labelledby="story-heading"
      className="relative z-0 isolate -mt-px overflow-x-clip bg-mist pt-20 pb-14 sm:pt-24 sm:pb-16 lg:pb-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="home-dots absolute inset-0 opacity-[0.14]" />
        <span className="absolute bottom-16 left-[8%] size-3 rounded-full border border-brand-green/40" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div className="home-rise max-w-xl">
            <span
              className="gallery-stamp mb-4 inline-block rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
              aria-hidden="true"
            >
              {aboutPage.storyStamp}
            </span>
            <h2
              id="story-heading"
              className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
            >
              {aboutPage.storyTitleLead}{" "}
              <span className="gallery-punch relative inline-block text-brand-orange">
                {aboutPage.storyTitlePunch}
              </span>
            </h2>
            <p className="mt-4 font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl">
              {aboutPage.storyLede}
            </p>
            {showDrafts ? (
              <div className="mt-6">
                <DraftNote>{aboutPage.storyPlaceholder}</DraftNote>
              </div>
            ) : null}
          </div>

          {/* Dictionary-entry card: the name, pinned like a clipping */}
          <div
            aria-hidden="true"
            className="home-rise relative mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end"
            style={{ animationDelay: "90ms" }}
          >
            <div className="relative rotate-2 border border-brand-navy/10 bg-paper px-6 pt-8 pb-7 shadow-[0_16px_36px_rgb(49_65_114/0.14)] sm:px-8">
              <span className="gallery-tape absolute -top-1.5 left-1/2 z-10 -translate-x-1/2 -rotate-3" />
              <p className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl">
                u·mo·dzi
              </p>
              <p className="mt-1 font-display text-[0.65rem] font-semibold tracking-[0.18em] text-brand-teal uppercase">
                Chichewa
              </p>
              <span className="mt-4 block h-px w-full border-t border-dashed border-brand-navy/20" />
              <p className="mt-4 font-serif text-xl text-brand-navy/80 italic sm:text-2xl">
                {aboutPage.storyDefinition}
              </p>
              <span className="absolute -right-2 -bottom-2 size-3 rotate-12 bg-brand-orange" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** How we work: five ideas, each shown at the moment of the day where it happens. */
function AboutApproach() {
  const steps = approachSteps.map((step) => ({
    ...step,
    image: galleryPhoto(step.photo),
  }));

  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="relative isolate overflow-x-clip bg-wash-teal py-14 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="home-dots absolute inset-0 opacity-[0.14]" />
        <span className="absolute top-14 right-[10%] size-2.5 rotate-12 bg-brand-orange/55" />
        <span className="absolute bottom-16 left-[6%] hidden size-8 rounded-full border border-dashed border-brand-navy/20 sm:block" />
      </div>

      <Container className="relative">
        <header className="home-rise flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span
              className="gallery-stamp mb-4 inline-block rotate-[-5deg] border border-brand-navy/25 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-navy uppercase"
              aria-hidden="true"
            >
              {aboutPage.approachStamp}
            </span>
            <h2
              id="how-we-work-heading"
              className="scroll-mt-28 font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
            >
              {aboutPage.approachTitleLead}{" "}
              <span className="gallery-punch relative inline-block text-brand-orange">
                {aboutPage.approachTitlePunch}
              </span>
            </h2>
            <p className="mt-3 max-w-lg font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl">
              {aboutPage.approachLede}
            </p>
          </div>
          <ButtonLink
            href={aboutPage.approachAction.href}
            variant="secondary"
            size="large"
            className="self-start lg:self-auto"
          >
            {aboutPage.approachAction.label}
          </ButtonLink>
        </header>

        <ApproachSteps steps={steps} />
      </Container>
    </section>
  );
}

function AboutTeam() {
  return (
    <section
      aria-labelledby="team-heading"
      className="relative isolate overflow-x-clip bg-paper py-14 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,color-mix(in_srgb,var(--color-brand-orange)_12%,transparent),transparent_44%),radial-gradient(ellipse_at_90%_100%,color-mix(in_srgb,var(--color-brand-teal)_10%,transparent),transparent_48%)]" />
        <div className="home-dots absolute inset-0 opacity-[0.08]" />
      </div>

      <Container className="relative">
        <header className="home-rise max-w-2xl lg:max-w-none">
          <span
            className="gallery-stamp mb-4 inline-block rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
            aria-hidden="true"
          >
            {aboutPage.teamStamp}
          </span>
          <h2
            id="team-heading"
            className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
          >
            {aboutPage.teamTitleLead}{" "}
            <span className="gallery-punch relative inline-block">
              {aboutPage.teamTitlePunch}
            </span>
          </h2>
          <p className="mt-3 font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl">
            <span className="lg:block lg:whitespace-nowrap">{aboutPage.teamLedeLead}</span>{" "}
            <span className="lg:block">{aboutPage.teamLedeRest}</span>
          </p>
        </header>

        <TeamShowcase />
      </Container>
    </section>
  );
}

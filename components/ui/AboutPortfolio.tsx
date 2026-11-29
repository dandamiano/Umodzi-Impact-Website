import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { HeroDecor } from "@/components/ui/HeroDecor";
import { MissionVision } from "@/components/ui/MissionVision";
import { ValuesList } from "@/components/ui/ValuesList";
import { AboutTeamShowcase } from "@/components/ui/AboutTeamShowcase";
import { approachPillars } from "@/data/approach";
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

      <AboutApproachBridge />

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
                  <span>{aboutPage.headlineLead} </span>
                  <span className="text-brand-orange">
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

function AboutApproachBridge() {
  return (
    <section
      aria-labelledby="about-approach-heading"
      className="relative isolate overflow-hidden bg-paper py-14 sm:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="home-dots absolute inset-0 opacity-[0.12]" />
        <span className="absolute top-12 left-[10%] size-2 rotate-12 bg-brand-orange/50" />
      </div>

      <Container className="relative">
        <div className="relative max-w-2xl">
          <span
            className="gallery-stamp mb-4 inline-block rotate-[-5deg] border border-brand-navy/25 bg-wash-teal px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-navy uppercase"
            aria-hidden="true"
          >
            {aboutPage.approachStamp}
          </span>

          <h2
            id="about-approach-heading"
            className="max-w-xl font-display text-2xl font-medium tracking-tight text-brand-navy sm:text-3xl"
          >
            {aboutPage.approachTitle}
          </h2>
          <p className="mt-3 max-w-lg font-serif text-xl leading-snug text-brand-navy/75 sm:text-[1.35rem]">
            {aboutPage.approachLede}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {approachPillars.map((pillar) => (
              <li
                key={pillar.id}
                className="gallery-stamp border border-brand-navy/15 bg-paper px-3 py-1.5 font-display text-sm font-medium text-brand-navy"
              >
                {pillar.name}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={aboutPage.approachAction.href}
              className="font-display text-sm font-medium text-brand-navy underline decoration-brand-orange/70 underline-offset-4 motion-safe:transition-colors hover:text-brand-teal"
            >
              {aboutPage.approachAction.label}
            </Link>
            <Link
              href="/experiences"
              className="font-display text-sm font-medium text-brand-navy/65 underline-offset-4 motion-safe:transition-colors hover:text-brand-navy hover:underline"
            >
              {aboutPage.approachSecondary}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function AboutClosing({ photo }: { photo?: GalleryItem }) {
  return (
    <section
      aria-labelledby="about-closing-heading"
      className="relative isolate overflow-hidden bg-wash-orange"
    >
      <div className="h-1 bg-brand-orange" aria-hidden="true" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="home-dots absolute inset-0 opacity-[0.22]" />
        <span className="absolute top-14 left-[8%] size-2.5 rotate-12 bg-brand-navy/25" />
        <span className="absolute top-24 right-[18%] size-9 rotate-6 rounded-full border border-dashed border-brand-navy/20" />
        <span className="absolute bottom-16 left-[14%] size-3 rounded-full border border-brand-green/40" />
        <span className="absolute right-[10%] bottom-20 hidden size-2 bg-brand-orange sm:block" />
      </div>

      <Container className="relative py-12 sm:py-14 lg:py-16">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(10rem,0.75fr)] lg:gap-14">
          <div className="home-rise max-w-xl">
            <span
              className="gallery-stamp mb-4 inline-block rotate-[-5deg] border border-brand-navy/25 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-navy uppercase"
              aria-hidden="true"
            >
              {aboutPage.closingStamp}
            </span>

            <h2
              id="about-closing-heading"
              className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
            >
              <span className="block">{aboutPage.closingTitleLead}</span>
              <span className="gallery-punch relative mt-1 inline-block -rotate-1 font-medium">
                {aboutPage.closingTitlePunch}
                <svg
                  className="gallery-scribble pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full text-brand-orange sm:h-3.5"
                  viewBox="0 0 120 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 6c10-4 20 3 32-1 14-5 24 4 38 0 12-3 22-1 34 2"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-4 max-w-md font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl">
              {aboutPage.closingLede}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <ButtonLink
                href={aboutPage.closingPrimary.href}
                variant="primary"
                size="large"
                className="-rotate-1 motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5 hover:rotate-0"
              >
                {aboutPage.closingPrimary.label}
              </ButtonLink>
              <Link
                href={aboutPage.closingSecondary.href}
                className="font-display text-sm font-medium text-brand-navy/70 underline decoration-brand-orange/70 underline-offset-4 motion-safe:transition-colors hover:text-brand-navy"
              >
                {aboutPage.closingSecondary.label}
              </Link>
            </div>
          </div>

          {photo ? (
            <div
              aria-hidden="true"
              className="gallery-rise relative mx-auto w-full max-w-[20rem] sm:max-w-[22rem] lg:mx-0 lg:max-w-[24rem] lg:justify-self-end"
              style={{ animationDelay: "90ms" }}
            >
              <div className="relative rotate-2">
                <div className="absolute inset-3 -translate-x-2 translate-y-2 -rotate-3 bg-wash-teal/70" />

                <span className="gallery-stamp absolute -top-3 left-1/2 z-20 -translate-x-1/2 rotate-[-6deg] border border-brand-navy/30 bg-paper px-2 py-0.5 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase sm:-top-4 sm:text-[0.65rem]">
                  {aboutPage.closingPhotoStamp}
                </span>

                <div className="gallery-polaroid relative border border-brand-navy/10 bg-paper p-2 pb-6 shadow-[0_16px_36px_rgb(49_65_114/0.18)] sm:p-2.5 sm:pb-7">
                  <span className="gallery-tape absolute -top-1.5 left-[20%] z-10 -rotate-6" />
                  <span className="gallery-tape absolute -top-1 right-[18%] z-10 rotate-[8deg] scale-90 opacity-90" />
                  <div className="overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                    <GalleryImage
                      image={photo}
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 34vw, 80vw"
                      className="aspect-[4/3] h-auto w-full object-cover"
                    />
                  </div>
                </div>

                <span className="absolute -right-2 top-[38%] size-2.5 rotate-12 bg-brand-navy/70" />
                <span className="absolute -bottom-1 left-[14%] size-2 rounded-full border border-brand-navy/30" />
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

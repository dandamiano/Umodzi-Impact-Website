import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { PageHero } from "@/components/ui/PageHero";
import { PostcardClosing } from "@/components/ui/PostcardClosing";
import type { CaseStudy } from "@/data/experiences";
import { experiencesPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/content";

type ExperiencePortfolioProps = {
  studies: readonly CaseStudy[];
  themes: readonly string[];
  heroPhoto?: GalleryItem;
  supportPhoto?: GalleryItem;
  closingPhoto?: GalleryItem;
};

export function ExperiencePortfolio({
  studies,
  themes,
  heroPhoto,
  supportPhoto,
  closingPhoto,
}: ExperiencePortfolioProps) {
  const hasStudies = studies.length > 0;
  const lead = heroPhoto ?? studies[0]?.photos?.lead;

  return (
    <>
      <PageHero
        brandLabel={experiencesPage.brandLabel}
        headlineLead={experiencesPage.headlineLead}
        headlinePunch={experiencesPage.headlinePunch}
        lede={experiencesPage.lede}
        primary={hasStudies ? experiencesPage.heroPrimary : experiencesPage.heroPrimaryEmpty}
        secondary={experiencesPage.heroSecondary}
        photoStamp={experiencesPage.photoStamp}
        stamp={experiencesPage.stamp}
        photo={lead}
        support={supportPhoto}
      />

      {hasStudies ? (
        <section
          id="stories"
          aria-label={experiencesPage.storiesLabel}
          className="relative z-0 -mt-px scroll-mt-20 overflow-x-clip bg-paper pt-20 pb-14 sm:pt-24 sm:pb-16"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="home-dots absolute inset-0 opacity-[0.14]" />
            <span className="absolute top-16 right-[12%] size-2.5 rotate-12 bg-brand-orange/55" />
          </div>

          <Container className="relative">
            <ul className="space-y-16 sm:space-y-20">
              {studies.map((study, index) => (
                <li
                  key={study.id}
                  id={study.id}
                  className="home-rise scroll-mt-28"
                  style={{ animationDelay: `${80 + index * 90}ms` }}
                >
                  <CaseStudyFeature study={study} index={index} />
                </li>
              ))}
            </ul>

            <div
              className="home-rise mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-brand-navy/10 pt-8"
              style={{ animationDelay: "160ms" }}
            >
              <Link
                href="/gallery"
                className="font-display text-sm font-medium text-brand-navy underline decoration-brand-orange/70 underline-offset-4 motion-safe:transition-colors hover:text-brand-teal"
              >
                {experiencesPage.bridgeGallery}
              </Link>
              <Link
                href="/packages"
                className="font-display text-sm font-medium text-brand-navy/65 underline-offset-4 motion-safe:transition-colors hover:text-brand-navy hover:underline"
              >
                {experiencesPage.bridgePackages}
              </Link>
            </div>
          </Container>
        </section>
      ) : (
        <ExperienceEmpty themes={themes} />
      )}

      <PostcardClosing
        titleId="experiences-closing-heading"
        stamp={experiencesPage.closingStamp}
        titleLead={experiencesPage.closingTitleLead}
        titlePunch={experiencesPage.closingTitlePunch}
        lede={experiencesPage.closingLede}
        signoff={experiencesPage.closingSignoff}
        photoStamp={experiencesPage.closingPhotoStamp}
        primary={experiencesPage.closingPrimary}
        photo={closingPhoto ?? lead}
      />
    </>
  );
}

function ExperienceEmpty({ themes }: { themes: readonly string[] }) {
  return (
    <section
      id="stories"
      className="relative z-0 -mt-px scroll-mt-20 overflow-x-clip bg-paper pt-20 pb-14 sm:pt-24 sm:pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="home-dots absolute inset-0 opacity-[0.14]" />
        <span className="absolute top-16 right-[12%] size-2.5 rotate-12 bg-brand-orange/55" />
      </div>

      <Container className="relative">
        <div className="home-rise max-w-2xl">
          <span
            className="gallery-stamp mb-4 inline-block rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
            aria-hidden="true"
          >
            {experiencesPage.emptyStamp}
          </span>
          <h2 className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl">
            {experiencesPage.emptyTitle}
          </h2>
          <p className="mt-4 max-w-lg font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl">
            {experiencesPage.emptyLede}
          </p>

          <div className="mt-8">
            <p className="font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
              {experiencesPage.themesLabel}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {themes.map((theme) => (
                <li
                  key={theme}
                  className="border-2 border-brand-navy/15 bg-paper px-3 py-1.5 font-display text-sm font-medium text-brand-navy"
                >
                  {theme}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href="/gallery"
              className="font-display text-sm font-medium text-brand-navy underline decoration-brand-orange/70 underline-offset-4 hover:text-brand-teal"
            >
              {experiencesPage.bridgeGallery}
            </Link>
            <Link
              href="/packages"
              className="font-display text-sm font-medium text-brand-navy/65 underline-offset-4 hover:text-brand-navy hover:underline"
            >
              {experiencesPage.bridgePackages}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CaseStudyFeature({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  const facts = [
    { label: "When", value: study.date },
    { label: "Where", value: study.location.split(",")[0].trim() },
    { label: "Team", value: study.participants },
  ] as const;

  const lead = study.photos?.lead;
  const supports = (study.photos?.supports ?? []).slice(0, 3);
  const flip = index % 2 === 1;

  const stats = study.proof
    ? [
        {
          value: study.proof.wouldRecommend,
          of: study.proof.respondents,
          label: experiencesPage.proofCaption,
        },
        {
          value: study.proof.ratedGood,
          of: study.proof.respondents,
          label: experiencesPage.proofRatedLabel,
        },
      ]
    : [];

  return (
    <article className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14">
      <div className={cn("flex min-w-0 flex-col", flip && "lg:order-2")}>
        {index === 0 ? (
          <span
            className="gallery-stamp mb-4 inline-block self-start rotate-[-6deg] border border-brand-orange/70 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
            aria-hidden="true"
          >
            {experiencesPage.storiesStamp}
          </span>
        ) : null}

        <h2 className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
          {study.shortTitle}
        </h2>
        <p className="mt-3 font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl">
          {study.summary}
        </p>

        <dl className="mt-6 grid grid-cols-3 border-y border-dashed border-brand-navy/20">
          {facts.map((fact, factIndex) => (
            <div
              key={fact.label}
              className={cn(
                "py-3.5 pr-3",
                factIndex > 0 && "border-l border-dashed border-brand-navy/20 pl-3 sm:pl-4",
              )}
            >
              <dt className="font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-navy/45 uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1 font-display text-sm leading-snug font-medium text-brand-navy">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        {study.themes.length > 0 ? (
          <div className="mt-6 lg:mb-7">
            <p className="font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
              {experiencesPage.caseThemesLabel}
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {study.themes.map((theme) => (
                <li
                  key={theme}
                  className="border border-brand-navy/12 bg-mist/80 px-2.5 py-1 font-display text-xs font-medium text-brand-navy/80"
                >
                  {theme}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {stats.length > 0 ? (
          <dl className="mt-7 grid grid-cols-2 border-l-4 lg:mt-auto border-brand-orange bg-wash-orange/60">
            {stats.map((stat, statIndex) => (
              <div
                key={stat.label}
                className={cn(
                  "flex flex-col-reverse px-4 py-3.5 sm:px-5",
                  statIndex > 0 && "border-l border-dashed border-brand-navy/20",
                )}
              >
                <dt className="mt-1 font-serif text-base leading-snug text-brand-navy/75">
                  {stat.label}
                </dt>
                <dd className="font-display text-3xl font-medium tracking-tight text-brand-navy tabular-nums">
                  {stat.value}
                  <span className="text-xl text-brand-navy/40">/{stat.of}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : study.feedback ? (
          <p className="mt-7 border-l-4 border-brand-orange pl-5 lg:mt-auto font-serif text-xl leading-snug text-brand-navy/80">
            {study.feedback}
          </p>
        ) : null}
      </div>

      {lead ? (
        <div aria-hidden="true" className={cn("relative min-w-0", flip && "lg:order-1")}>
          <div className="relative mx-auto w-full max-w-lg lg:h-full lg:min-h-[30rem] lg:max-w-none">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-[1.5deg] bg-wash-teal/70" />

            <div className="gallery-polaroid relative -rotate-1 border border-brand-navy/10 bg-paper p-2.5 pb-3 shadow-[0_18px_40px_rgb(49_65_114/0.16)] sm:p-3 sm:pb-4 lg:h-full lg:rotate-0 lg:p-3">
              <span className="gallery-tape absolute -top-1.5 left-[14%] z-10 -rotate-6" />
              <span className="gallery-tape absolute -top-1 right-[12%] z-10 rotate-[8deg] scale-90" />

              <div className="grid grid-cols-3 gap-2 sm:gap-2.5 lg:h-full lg:grid-rows-[minmax(0,3fr)_minmax(0,2fr)]">
                <div className="relative col-span-3 overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                  <GalleryImage
                    image={lead}
                    sizes="(min-width: 1024px) 40vw, 92vw"
                    className="aspect-[16/10] h-auto w-full object-cover object-[center_35%] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                  />
                </div>
                {supports.map((support) => (
                  <div
                    key={support.src}
                    className="relative overflow-hidden bg-mist ring-1 ring-brand-navy/10"
                  >
                    <GalleryImage
                      image={support}
                      sizes="(min-width: 1024px) 14vw, 30vw"
                      className="aspect-square h-auto w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                    />
                  </div>
                ))}
              </div>
            </div>

            <span className="absolute -top-2 -right-2 size-2.5 rotate-12 bg-brand-orange/85" />
          </div>
        </div>
      ) : null}
    </article>
  );
}

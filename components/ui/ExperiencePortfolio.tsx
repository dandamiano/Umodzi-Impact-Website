import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { HeroDecor } from "@/components/ui/HeroDecor";
import type { CaseStudy } from "@/data/experiences";
import { experiencesPage } from "@/lib/constants";
import type { GalleryItem } from "@/types/content";

type ExperiencePortfolioProps = {
  studies: readonly CaseStudy[];
  themes: readonly string[];
  heroPhotos?: readonly GalleryItem[];
  closingPhoto?: GalleryItem;
};

export function ExperiencePortfolio({
  studies,
  themes,
  heroPhotos = [],
  closingPhoto,
}: ExperiencePortfolioProps) {
  const hasStudies = studies.length > 0;
  const heroPhoto = heroPhotos[0] ?? studies[0]?.photos?.lead;
  const heroSupport = heroPhotos[1];

  return (
    <>
      <ExperiencesHero photo={heroPhoto} support={heroSupport} />

      {hasStudies ? (
        <ProgrammesSection studies={studies} />
      ) : (
        <ExperienceEmpty themes={themes} />
      )}

      <ExperiencesClosing photo={closingPhoto ?? heroPhoto} />
    </>
  );
}

function ExperiencesHero({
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
            {experiencesPage.stamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            {experiencesPage.metaLabel}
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

                <h1 className="font-billboard text-[clamp(1.7rem,3.8vw,2.85rem)] font-extrabold tracking-[-0.035em] text-brand-navy uppercase leading-[1.05]">
                  <span className="block">{experiencesPage.headlineLead}</span>
                  <span className="mt-1 block text-brand-orange">
                    {experiencesPage.headlinePunch}
                  </span>
                </h1>

                <p className="relative mt-4 max-w-xl font-serif text-lg leading-snug text-brand-navy/80 sm:mt-5 sm:text-xl">
                  {experiencesPage.lede}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                  <ButtonLink
                    href={experiencesPage.heroPrimary.href}
                    variant="primary"
                    size="large"
                    className="w-full justify-center whitespace-nowrap sm:w-auto"
                  >
                    {experiencesPage.heroPrimary.label}
                  </ButtonLink>
                  <ButtonLink
                    href={experiencesPage.heroSecondary.href}
                    variant="secondary"
                    size="large"
                    className="hidden whitespace-nowrap sm:inline-flex"
                  >
                    {experiencesPage.heroSecondary.label}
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
                    {experiencesPage.photoStamp}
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

function ProgrammesSection({ studies }: { studies: readonly CaseStudy[] }) {
  return (
    <section
      id="programmes"
      aria-labelledby="experiences-programmes-heading"
      className="relative z-0 overflow-x-clip bg-mist py-12 sm:py-14 lg:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,color-mix(in_srgb,var(--color-brand-orange)_12%,transparent),transparent_44%),radial-gradient(ellipse_at_92%_100%,color-mix(in_srgb,var(--color-brand-teal)_10%,transparent),transparent_48%)]" />
      </div>

      <Container className="relative">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {experiencesPage.programmesStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            {studies.length === 1
              ? "One programme"
              : `${studies.length} programmes`}
          </span>
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="relative border-b border-brand-navy/10 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
            />
            <h2
              id="experiences-programmes-heading"
              className="font-billboard text-[clamp(1.55rem,3.4vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]"
            >
              <span>{experiencesPage.programmesTitleLead} </span>
              <span className="text-brand-orange">
                {experiencesPage.programmesTitlePunch}
              </span>
            </h2>
            <p className="relative mt-3 max-w-2xl font-serif text-lg leading-snug text-brand-navy/80 sm:mt-4 sm:text-xl">
              {experiencesPage.programmesLede}
            </p>
          </div>

          <ul className="divide-y divide-brand-navy/10">
            {studies.map((study, index) => (
              <li
                key={study.id}
                id={study.id}
                className="home-rise scroll-mt-28"
                style={{ animationDelay: `${80 + index * 70}ms` }}
              >
                <CaseStudyFeature study={study} index={index} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function ExperienceEmpty({ themes }: { themes: readonly string[] }) {
  return (
    <section
      id="programmes"
      aria-labelledby="experiences-empty-heading"
      className="relative z-0 overflow-x-clip bg-mist py-12 sm:py-14 lg:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,color-mix(in_srgb,var(--color-brand-teal)_12%,transparent),transparent_44%),radial-gradient(ellipse_at_92%_100%,color-mix(in_srgb,var(--color-brand-orange)_10%,transparent),transparent_48%)]" />
      </div>

      <Container className="relative">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {experiencesPage.emptyStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            {experiencesPage.metaLabel}
          </span>
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="relative border-b border-brand-navy/10 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
            />
            <h2
              id="experiences-empty-heading"
              className="font-billboard text-[clamp(1.55rem,3.4vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]"
            >
              <span className="block">{experiencesPage.emptyTitleLead}</span>
              <span className="mt-1 block text-brand-orange">
                {experiencesPage.emptyTitlePunch}
              </span>
            </h2>
            <p className="relative mt-3 max-w-2xl font-serif text-lg leading-snug text-brand-navy/80 sm:mt-4 sm:text-xl">
              {experiencesPage.emptyLede}
            </p>
          </div>

          <div className="px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
            <p className="font-display text-[0.62rem] font-semibold tracking-[0.14em] text-brand-navy/55 uppercase">
              {experiencesPage.themesLabel}
            </p>
            <ul className="mt-3 grid border border-brand-navy/12 sm:grid-cols-2">
              {themes.map((theme, index) => (
                <li
                  key={theme}
                  className="flex items-center gap-2.5 border-b border-brand-navy/10 px-3.5 py-3 font-serif text-[0.95rem] text-brand-navy/85 last:border-b-0 sm:border-r sm:odd:border-r sm:even:border-r-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-[0.65rem] font-semibold tracking-[0.1em] text-brand-orange tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {theme}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <ButtonLink href="/gallery" variant="secondary">
                {experiencesPage.bridgeGallery}
              </ButtonLink>
              <ButtonLink href="/packages" variant="secondary">
                {experiencesPage.bridgePackages}
              </ButtonLink>
            </div>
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
    { label: "Where", value: study.location },
    { label: "Crew", value: study.participants },
  ] as const;

  const lead = study.photos?.lead;
  const supports = study.photos?.supports ?? [];

  return (
    <article className="px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-display text-[0.68rem] font-semibold tracking-[0.14em] text-brand-orange uppercase">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-display text-[0.62rem] font-semibold tracking-[0.14em] text-brand-navy/45 uppercase">
            {experiencesPage.caseStamp}
          </span>
        </div>
        <p className="font-display text-[0.62rem] font-semibold tracking-[0.12em] text-brand-navy/45 uppercase">
          {study.client}
        </p>
      </div>

      <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(14rem,0.95fr)] lg:gap-8">
        <div className="flex min-w-0 flex-col">
          <h3 className="font-billboard text-[clamp(1.35rem,2.6vw,1.95rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]">
            <span className="sr-only">{study.title}. </span>
            {study.shortTitle}
          </h3>
          <p className="mt-2 font-serif text-lg leading-snug text-brand-navy/80 sm:text-xl">
            {study.summary}
          </p>

          <dl className="mt-5 grid gap-3 border-t border-brand-navy/10 pt-4 sm:grid-cols-3 sm:gap-4">
            {facts.map((fact) => (
              <div key={fact.label} className="border-l-2 border-brand-orange pl-3">
                <dt className="font-display text-[0.58rem] font-semibold tracking-[0.14em] text-brand-navy/45 uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-serif text-[0.95rem] leading-snug text-brand-navy sm:text-base">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          {study.themes.length > 0 ? (
            <div className="mt-5">
              <p className="font-display text-[0.58rem] font-semibold tracking-[0.14em] text-brand-navy/45 uppercase">
                {experiencesPage.focusLabel}
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {study.themes.map((theme) => (
                  <li
                    key={theme}
                    className="bg-mist px-2.5 py-1 font-display text-[0.72rem] font-medium text-brand-navy"
                  >
                    {theme}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {study.testimonial ? (
            <blockquote className="relative mt-5 border border-brand-navy/12 bg-mist/70 px-4 py-4 sm:px-5 sm:py-5">
              <span
                aria-hidden="true"
                className="font-billboard text-3xl leading-none text-brand-orange/80"
              >
                “
              </span>
              <p className="mt-1 font-serif text-lg leading-snug text-brand-navy sm:text-xl">
                {study.testimonial.quote}
              </p>
              <footer className="mt-3 font-display text-[0.62rem] font-semibold tracking-[0.14em] text-brand-navy/50 uppercase">
                — {study.testimonial.attribution}
              </footer>
            </blockquote>
          ) : null}

          {!lead ? (
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href="/gallery" variant="secondary">
                {experiencesPage.bridgeGallery}
              </ButtonLink>
              <ButtonLink href="/packages" variant="secondary">
                {experiencesPage.bridgePackages}
              </ButtonLink>
            </div>
          ) : null}
        </div>

        {lead ? (
          <div className="flex min-w-0 flex-col">
            <div className="relative mx-auto w-full max-w-[22rem] lg:mx-0 lg:max-w-none">
              <div className="absolute inset-1.5 translate-x-1 translate-y-1 rotate-[2deg] bg-wash-teal/65" />
              <div className="relative overflow-hidden border border-brand-navy/12 bg-mist shadow-[3px_4px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-1.5 z-10 h-2.5 w-2.5 border-t border-l border-brand-orange/85"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 h-2.5 w-2.5 border-r border-b border-brand-orange/85"
                />
                <GalleryImage
                  image={lead}
                  priority={index === 0}
                  sizes="(min-width: 1024px) 28vw, 80vw"
                  className="aspect-[2/1] h-auto w-full object-cover object-[center_35%]"
                />
              </div>
            </div>

            {supports.length > 0 ? (
              <ul className="mt-2.5 grid grid-cols-3 gap-2">
                {supports.slice(0, 3).map((support) => (
                  <li
                    key={support.src}
                    className="relative overflow-hidden border border-brand-navy/12 bg-mist"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 left-1 z-10 h-2 w-2 border-t border-l border-brand-orange/70"
                    />
                    <GalleryImage
                      image={support}
                      sizes="(min-width: 1024px) 9vw, 28vw"
                      className="aspect-[5/3] h-auto w-full object-cover"
                    />
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-3 flex flex-wrap gap-3">
              <ButtonLink href="/gallery" variant="secondary">
                {experiencesPage.bridgeGallery}
              </ButtonLink>
              <ButtonLink href="/packages" variant="secondary">
                {experiencesPage.bridgePackages}
              </ButtonLink>
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}

function ExperiencesClosing({ photo }: { photo?: GalleryItem }) {
  return (
    <section
      aria-labelledby="experiences-closing-heading"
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
            {experiencesPage.closingStamp}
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
                id="experiences-closing-heading"
                className="font-billboard text-[clamp(1.55rem,3.6vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.06]"
              >
                <span className="block">{experiencesPage.closingTitleLead}</span>
                <span className="mt-1 block text-brand-orange">
                  {experiencesPage.closingTitlePunch}
                </span>
              </h2>

              <p className="relative mt-4 max-w-xl font-serif text-lg leading-snug text-brand-navy/80 sm:mt-5 sm:text-xl">
                {experiencesPage.closingLede}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                <ButtonLink
                  href={experiencesPage.closingPrimary.href}
                  variant="primary"
                  size="large"
                >
                  {experiencesPage.closingPrimary.label}
                </ButtonLink>
                <ButtonLink
                  href={experiencesPage.closingSecondary.href}
                  variant="secondary"
                  size="large"
                >
                  {experiencesPage.closingSecondary.label}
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
                  {experiencesPage.closingPhotoStamp}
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

import { BadgeCheck } from "lucide-react";
import Link from "next/link";
import { AudienceRoster } from "@/components/ui/AudienceRoster";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { HeroDecor } from "@/components/ui/HeroDecor";
import { PhotographFeature } from "@/components/ui/PhotographFeature";
import type { AudienceItem } from "@/data/audiences";
import { featuredProof } from "@/data/experiences";
import { contactDetails } from "@/data/contact";
import { homeServicePhoto } from "@/data/gallery";
import type { ServiceGroup } from "@/data/services";
import { homePage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type {
  FeaturedPhoto,
  GalleryItem,
  PackageOffering,
} from "@/types/content";

const serviceBlurb: Record<string, string> = {
  "design-facilitation": "Goal-led, engaging sessions",
  logistics: "Venues, transport and catering handled",
  "brand-capture": "Branding, merch and photography",
};

type HomePortfolioProps = {
  heroPhoto?: GalleryItem;
  supportPhoto?: GalleryItem;
  accentPhoto?: GalleryItem;
  audiencePhoto?: GalleryItem;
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
  closingPhoto,
  audiences,
  packages,
  featuredPhoto,
  featuredSupports,
  serviceGroups,
}: HomePortfolioProps) {
  return (
    <>
      <HomeHero photo={heroPhoto} support={supportPhoto} accent={accentPhoto} />

      <HomeProof />

      <AudienceRoster
        titleId="audiences-heading"
        items={audiences}
        photo={audiencePhoto}
      />

      <PhotographFeature
        titleId="photographs-heading"
        lead={featuredPhoto}
        supports={featuredSupports}
        cta={{ href: "/gallery", label: homePage.photographsAction }}
      />

      <HomePackagesTeaser items={packages} />

      <HomeServicesPeek groups={serviceGroups} />

      <HomeClosing photo={closingPhoto ?? heroPhoto} />
    </>
  );
}

function HomeHero({
  photo,
  support,
  accent,
}: {
  photo?: GalleryItem;
  support?: GalleryItem;
  accent?: GalleryItem;
}) {
  return (
    <section className="motion-enter relative z-20 isolate overflow-visible bg-brand-orange text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-energy-glow absolute inset-0" />
        <HeroDecor tone="energy" />
      </div>

      <Container className="relative z-40 pt-9 pb-6 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14">
        <div className="flex flex-col gap-6 sm:grid sm:grid-cols-[minmax(0,1.05fr)_minmax(14rem,1fr)] sm:items-center sm:gap-6 lg:gap-10">
          <header className="home-rise relative order-1 min-w-0 sm:pt-2 lg:pt-3">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {homePage.heroTags.map((tag) => (
                <span
                  key={tag}
                  className="gallery-stamp relative border border-white/55 bg-white/15 px-2.5 py-1.5 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-[2px] sm:text-[0.65rem] sm:tracking-[0.16em]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mt-3 max-w-xl font-display text-[clamp(1.9rem,10vw,2.25rem)] font-medium tracking-tight text-white sm:mt-5 sm:text-4xl lg:text-[3.6rem] lg:leading-[1.02]">
              <span className="block text-white">{homePage.headlineLead}</span>
              <span className="gallery-punch relative mt-2 inline-block text-brand-navy sm:mt-2.5">
                {homePage.headlinePunch}
                <svg
                  className="gallery-scribble pointer-events-none absolute -bottom-1 left-0 h-3 w-full text-brand-navy sm:h-4"
                  viewBox="0 0 220 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 8c16-5 32 4 50-1 20-6 38 5 58 0 18-4 34-2 52 2 16 3 30-2 44-1"
                    stroke="currentColor"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <div className="quote-paper relative mt-6 max-w-xl px-5 py-4 sm:mt-9 sm:px-8 sm:py-5">
              {/* Soft dashed stamp edge — creative, not a heavy border */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 border border-dashed border-brand-navy/20"
              />
              {/* Tiny corner pin */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 right-[18%] z-20 size-2.5 rounded-full border border-brand-navy/30 bg-brand-orange"
              />
              {/* Folded dog-ear */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 z-10 border-t-[14px] border-l-[14px] border-t-wash-orange border-l-transparent"
              />
              <p className="relative z-10 font-serif text-base leading-snug text-brand-navy sm:text-lg">
                {homePage.lede}
              </p>
              {/* Hand scribble tick under the scrap */}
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

            <div className="mt-6 flex flex-nowrap items-center gap-3 sm:mt-8 sm:gap-4">
              <ButtonLink
                href={homePage.heroPrimary.href}
                variant="inverse"
                size="large"
                className="shrink-0 border-2 border-brand-navy bg-paper px-3.5 text-sm text-brand-navy [filter:drop-shadow(3px_4px_0_color-mix(in_srgb,var(--color-brand-navy)_32%,transparent))] hover:-translate-y-0.5 hover:bg-brand-navy hover:text-white hover:[filter:drop-shadow(4px_5px_0_rgb(255_255_255/0.5))] sm:px-6 sm:text-base"
              >
                {homePage.heroPrimary.label}
              </ButtonLink>
              <ButtonLink
                href={homePage.heroSecondary.href}
                variant="secondary"
                size="large"
                className="shrink whitespace-nowrap border-2 border-white/60 bg-white/20 px-3.5 text-sm text-brand-navy backdrop-blur-md [filter:drop-shadow(3px_4px_0_color-mix(in_srgb,var(--color-brand-navy)_18%,transparent))] hover:-translate-y-0.5 hover:border-white hover:bg-paper/90 sm:px-6 sm:text-base"
              >
                {homePage.heroSecondary.label}
              </ButtonLink>
            </div>
          </header>

          {photo ? (
            <>
              {/* Mobile: open scrapbook fan — left photos fully readable */}
              <div
                aria-hidden="true"
                data-keep-tilt
                className="gallery-rise relative order-2 mx-auto flex w-full max-w-[23rem] items-end justify-center pb-1 sm:hidden"
              >
                {accent ? (
                  <div className="relative z-[1] -mr-7 mb-3 w-[38%] -rotate-[12deg]">
                    <div className="gallery-polaroid border border-white/70 bg-paper p-1 pb-3 shadow-[0_12px_24px_rgb(0_0_0/0.28)]">
                      <div className="overflow-hidden bg-mist">
                        <GalleryImage
                          image={accent}
                          decorative
                          priority
                          sizes="150px"
                          className="aspect-[4/5] h-auto w-full object-cover object-[center_15%]"
                        />
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="relative z-[3] w-[56%] rotate-[-3deg]">
                  <span className="gallery-stamp absolute -top-3 left-1/2 z-20 -translate-x-1/2 rotate-[-8deg] border border-brand-orange bg-brand-navy px-2 py-0.5 font-display text-[0.5rem] font-semibold tracking-[0.12em] text-brand-orange uppercase">
                    {homePage.photoStamp}
                  </span>
                  <div className="gallery-polaroid border border-white/90 bg-paper p-1.5 pb-4 shadow-[0_18px_36px_rgb(0_0_0/0.4)]">
                    <span className="gallery-tape absolute -top-1 right-[10%] z-10 rotate-8 scale-75" />
                    <div className="overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                      <GalleryImage
                        image={photo}
                        decorative
                        priority
                        sizes="220px"
                        className="aspect-[4/5] h-auto w-full object-cover object-[center_25%]"
                      />
                    </div>
                  </div>
                </div>

                {support ? (
                  <div className="relative z-[2] -ml-7 mb-2 w-[36%] rotate-[10deg]">
                    <div className="gallery-polaroid border border-white/80 bg-paper p-1 pb-3 shadow-[0_12px_24px_rgb(0_0_0/0.3)]">
                      <div className="overflow-hidden bg-mist">
                        <GalleryImage
                          image={support}
                          decorative
                          sizes="150px"
                          className="aspect-[4/5] h-auto w-full object-cover object-[center_18%]"
                        />
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Desktop: layered stack with left photos pulled outward */}
              <div
                aria-hidden="true"
                className="gallery-rise relative order-2 mx-auto mb-[-1rem] hidden h-[23rem] w-[21rem] sm:block sm:justify-self-center lg:mb-[-1.15rem] lg:h-[25rem] lg:w-[23rem]"
              >
                {accent ? (
                  <div className="absolute top-3 left-[-1.25rem] z-[5] w-[48%] -rotate-[14deg] lg:left-[-1.75rem]">
                    <div className="gallery-polaroid border border-white/50 bg-paper p-1.5 pb-4 shadow-[0_14px_28px_rgb(0_0_0/0.35)] sm:p-2 sm:pb-5">
                      <span className="gallery-tape absolute -top-1 left-2 z-10 -rotate-8 scale-75" />
                      <div className="overflow-hidden bg-mist">
                        <GalleryImage
                          image={accent}
                          decorative
                          priority
                          sizes="140px"
                          className="aspect-[4/5] h-auto w-full object-cover object-[center_15%]"
                        />
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="absolute top-4 right-0 z-10 w-[68%] rotate-[-4deg]">
                  <div className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,color-mix(in_srgb,var(--color-brand-orange)_48%,transparent),transparent_70%)]" />
                  <div className="absolute inset-2 translate-x-2.5 translate-y-2.5 rotate-[5deg] bg-wash-orange/75" />

                  <span className="gallery-stamp absolute -top-4 left-1/2 z-20 -translate-x-1/2 rotate-[-10deg] border border-brand-orange bg-brand-navy px-2.5 py-0.5 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-orange uppercase sm:-top-5 sm:text-[0.65rem]">
                    {homePage.photoStamp}
                  </span>

                  <div className="gallery-polaroid relative border border-white/85 bg-paper p-2.5 pb-7 shadow-[0_24px_50px_rgb(0_0_0/0.5)] sm:p-3 sm:pb-8">
                    <span className="gallery-tape absolute -top-1.5 left-[14%] z-10 -rotate-10" />
                    <span className="gallery-tape absolute -top-1 right-[12%] z-10 rotate-[12deg] scale-90" />
                    <div className="overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                      <GalleryImage
                        image={photo}
                        decorative
                        priority
                        sizes="(min-width: 1024px) 24vw, 34vw"
                        className="aspect-[4/5] h-auto w-full object-cover object-[center_25%]"
                      />
                    </div>
                  </div>

                  <span className="absolute -right-3 top-[36%] size-3 rotate-12 bg-brand-orange" />
                  <span className="absolute -bottom-1 left-[8%] size-2.5 rounded-full border-2 border-white/75" />
                  <span className="absolute -left-2 top-[14%] size-2 rotate-45 bg-white/75" />
                </div>

                {support ? (
                  <div className="absolute bottom-2 left-[-1.5rem] z-20 w-[44%] rotate-[8deg] lg:left-[-2rem]">
                    <div className="gallery-polaroid relative border border-white/80 bg-paper p-1.5 pb-4 shadow-[0_16px_30px_rgb(0_0_0/0.32)] sm:p-2 sm:pb-5">
                      <span className="gallery-tape absolute -top-1 left-2 z-10 -rotate-8 scale-90" />
                      <span className="gallery-tape absolute -top-0.5 right-2 z-10 rotate-8 scale-75 opacity-90" />
                      <div className="overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                        <GalleryImage
                          image={support}
                          decorative
                          sizes="(min-width: 1024px) 12vw, 26vw"
                          className="aspect-[4/5] h-auto w-full object-cover object-[center_18%]"
                        />
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

/** One line of real proof, right under the hero. Renders nothing without approved data. */
function HomeProof() {
  if (!featuredProof) return null;

  const { client, place } = featuredProof;

  return (
    <section
      aria-label="Recent experience"
      className="relative z-10 border-b border-dashed border-brand-navy/15 bg-paper"
    >
      <Container className="py-3 sm:pt-5 sm:pb-3.5">
        <Link
          href={homePage.proofAction.href}
          className="group flex items-center gap-3 outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal sm:gap-4"
        >
          <BadgeCheck
            aria-hidden="true"
            className="size-5 shrink-0 text-brand-green sm:size-6"
            strokeWidth={2.25}
          />

          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
            <span className="gallery-stamp border border-brand-navy/25 bg-paper px-2 py-0.5 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-teal uppercase sm:text-[0.65rem] sm:tracking-[0.16em]">
              Recent experience
            </span>
            <span className="text-sm text-brand-navy/65 sm:text-base">
              <span className="font-display font-medium text-brand-navy group-hover:text-brand-teal">
                {client}
              </span>
              , {place}
            </span>
          </span>

          <span className="shrink-0 font-display text-sm font-medium whitespace-nowrap text-brand-navy underline decoration-brand-orange/70 underline-offset-4 group-hover:text-brand-teal">
            {homePage.proofAction.label}
          </span>
        </Link>
      </Container>
    </section>
  );
}

function HomePackagesTeaser({ items }: { items: readonly PackageOffering[] }) {
  return (
    <section
      aria-labelledby="packages-heading"
      className="relative isolate overflow-x-clip bg-wash-orange py-14 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_92%_8%,color-mix(in_srgb,var(--color-brand-orange)_18%,transparent),transparent_42%),radial-gradient(ellipse_at_8%_90%,color-mix(in_srgb,var(--color-brand-navy)_6%,transparent),transparent_48%)]" />
        <span className="absolute top-14 left-[10%] size-2 rotate-12 bg-brand-orange/55" />
        <span className="absolute right-[14%] bottom-24 size-8 rounded-full border border-dashed border-brand-orange/40" />
      </div>

      <Container className="relative">
        <header className="home-rise max-w-2xl lg:max-w-none">
          <span
            className="gallery-stamp mb-4 inline-block rotate-[-6deg] border border-brand-navy/25 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-navy uppercase"
            aria-hidden="true"
          >
            {homePage.packagesStamp}
          </span>
          <h2
            id="packages-heading"
            className="font-display text-[clamp(1.2rem,5.2vw,1.55rem)] font-medium tracking-tight text-brand-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
          >
            <span className="whitespace-nowrap">
              {homePage.packagesTitleLead}{" "}
              <span className="gallery-punch relative inline-block">
                {homePage.packagesTitlePunch}
              </span>
            </span>
          </h2>
          <p className="mt-3 max-w-lg font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl lg:max-w-none xl:whitespace-nowrap">
            {homePage.packagesLede}
          </p>
        </header>

        <div className="mt-10">
          <HomePackageCards items={items} />

          <p className="home-rise mt-6 text-sm text-brand-navy/70 sm:text-base">
            {homePage.packagesHelp}{" "}
            <Link
              href={homePage.packagesHelpAction.href}
              className="font-display font-medium text-brand-navy underline decoration-brand-orange/70 underline-offset-4 hover:text-brand-teal"
            >
              {homePage.packagesHelpAction.label}
            </Link>
          </p>

          <div className="home-rise mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
            <ButtonLink href="/packages" variant="primary" size="large">
              {homePage.packagesAction}
            </ButtonLink>
            <ButtonLink
              href={homePage.approachAction.href}
              variant="secondary"
              size="large"
            >
              {homePage.approachAction.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Four package cards that read as one path: duration and outcome at a glance. */
function HomePackageCards({ items }: { items: readonly PackageOffering[] }) {
  return (
    <ol
      aria-label="Packages, from shortest to longest"
      className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 xl:gap-6"
    >
      {items.map((item, index) => {
        const isFeatured = item.tier === "featured";
        const isExecutive = item.tier === "executive";
        const isLast = index === items.length - 1;

        return (
          <li
            key={item.id}
            className="home-rise relative"
            style={{ animationDelay: `${60 + index * 60}ms` }}
          >
            <Link
              href={`/packages#${item.id}`}
              className={cn(
                "group relative flex h-full flex-col bg-paper p-5 shadow-[0_10px_24px_rgb(49_65_114/0.08)] sm:p-6",
                "motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5",
                "outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal",
                isFeatured
                  ? "border-2 border-brand-orange"
                  : "border border-brand-navy/10",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "gallery-tape absolute -top-1 z-10 h-2.5 w-10",
                  index % 2 === 0
                    ? "left-[22%] -rotate-6"
                    : "right-[18%] rotate-6",
                )}
              />

              {item.badge ? (
                <span className="gallery-stamp absolute -top-3 right-4 z-20 rotate-3 bg-brand-orange px-2 py-0.5 font-display text-[0.6rem] font-semibold tracking-[0.14em] text-white uppercase">
                  {item.badge}
                </span>
              ) : null}

              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "gallery-stamp flex size-9 shrink-0 items-center justify-center border font-display text-[0.65rem] font-semibold tracking-[0.12em]",
                    isFeatured
                      ? "border-brand-orange/70 bg-wash-orange text-brand-orange"
                      : isExecutive
                        ? "border-brand-orange bg-brand-orange text-brand-navy"
                        : "border-brand-navy/25 bg-paper text-brand-navy group-hover:border-brand-teal group-hover:text-brand-teal",
                  )}
                >
                  {String(item.step).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg leading-tight font-medium tracking-tight text-brand-navy group-hover:text-brand-teal sm:text-xl">
                  {item.name}
                </h3>
              </div>
              <p className="mt-3 font-display text-[0.7rem] font-semibold tracking-[0.14em] text-brand-teal uppercase">
                {item.duration}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-brand-navy/70">
                {item.outcome}
              </p>
              <span className="mt-auto pt-4 font-display text-xs font-medium text-brand-navy/55 group-hover:text-brand-teal">
                {homePage.packagesCardAction}
              </span>
            </Link>

            {!isLast ? (
              <span
                aria-hidden="true"
                className="absolute top-[2.6rem] -right-6 z-10 hidden w-6 items-center xl:flex"
              >
                <span className="h-px w-full border-t border-dashed border-brand-orange/60" />
                <span className="absolute right-0 size-1.5 rotate-45 bg-brand-orange/80" />
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

function HomeServicesPeek({ groups }: { groups: readonly ServiceGroup[] }) {
  return (
    <section
      aria-labelledby="services-heading"
      className="relative isolate overflow-x-clip bg-wash-green py-14 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="home-dots absolute inset-0 opacity-[0.16]" />
        <span className="absolute top-16 right-[12%] size-2.5 rotate-12 bg-brand-orange/50" />
      </div>

      <Container className="relative">
        <header className="home-rise max-w-2xl lg:max-w-none">
          <span
            className="gallery-stamp mb-4 inline-block rotate-[-6deg] border border-brand-orange/70 px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
            aria-hidden="true"
          >
            {homePage.servicesStamp}
          </span>
          <h2
            id="services-heading"
            className="font-display text-3xl font-medium tracking-tight text-brand-navy sm:text-4xl"
          >
            {homePage.servicesTitle}
          </h2>
          <p className="mt-3 max-w-lg font-serif text-xl leading-snug text-brand-navy/75 sm:text-2xl lg:max-w-none xl:whitespace-nowrap">
            {homePage.servicesLede}
          </p>
        </header>

        <ul className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {groups.map((group, index) => {
            const photo = homeServicePhoto(group.id);

            return (
              <li
                key={group.id}
                className="home-rise"
                style={{ animationDelay: `${80 + index * 70}ms` }}
              >
                <Link
                  href={`/services#${group.id}`}
                  className={cn(
                    "group relative block h-full overflow-hidden bg-paper p-5 sm:p-6",
                    "motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5",
                  )}
                >
                  <span
                    className={cn(
                      "gallery-tape absolute -top-1 z-10 h-2.5 w-10",
                      index % 2 === 0
                        ? "left-[20%] -rotate-6"
                        : "right-[16%] rotate-6",
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute inset-x-0 top-0 z-10 h-1 bg-brand-orange"
                    aria-hidden="true"
                  />
                  {photo ? (
                    <span
                      aria-hidden="true"
                      className="-mx-5 -mt-5 mb-5 block overflow-hidden bg-mist sm:-mx-6 sm:-mt-6"
                    >
                      <GalleryImage
                        image={photo}
                        decorative
                        sizes="(min-width: 640px) 32vw, 92vw"
                        className="aspect-[3/2] h-auto w-full object-cover object-[center_40%] motion-safe:transition-transform motion-safe:duration-500 lg:group-hover:scale-[1.04]"
                      />
                    </span>
                  ) : null}
                  <p className="font-display text-xs tabular-nums text-brand-orange">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-medium tracking-tight text-brand-navy group-hover:text-brand-teal sm:text-xl">
                    {group.label}
                  </h3>
                  <p className="mt-2 text-sm text-brand-navy/65">
                    {serviceBlurb[group.id] ??
                      `${group.items.length} ${group.items.length === 1 ? "piece" : "pieces"}`}
                  </p>
                  <p className="mt-4 font-display text-xs text-brand-navy/45">
                    <span className="tabular-nums text-brand-navy">
                      {group.items.length}
                    </span>{" "}
                    {group.items.length === 1 ? "service" : "services"}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="home-rise mt-8">
          <ButtonLink href="/services" variant="secondary" size="large">
            {homePage.servicesAction}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

/** Direct line under the closing CTA: WhatsApp when set, otherwise a call link. */
function closingContact(): { href: string; label: string; external: boolean } | null {
  if (contactDetails.whatsapp) {
    return {
      href: contactDetails.whatsapp,
      label: homePage.closingWhatsApp,
      external: true,
    };
  }
  if (contactDetails.phone) {
    return {
      href: `tel:${contactDetails.phone.replace(/\s/g, "")}`,
      label: `${homePage.closingCall} ${contactDetails.phone}`,
      external: false,
    };
  }
  return null;
}

/** Closing postcard: photo on the front, a short note and the next step on the back. */
function HomeClosing({ photo }: { photo?: GalleryItem }) {
  const contact = closingContact();

  return (
    <section
      aria-labelledby="home-closing-heading"
      className="relative isolate overflow-hidden bg-wash-orange py-14 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="home-dots absolute inset-0 opacity-[0.14]" />
        <span className="absolute top-12 left-[7%] size-2.5 rotate-12 bg-brand-orange/50" />
        <span className="absolute right-[9%] bottom-14 hidden size-9 rotate-6 rounded-full border border-dashed border-brand-navy/20 sm:block" />
        <span className="absolute bottom-20 left-[12%] hidden size-2 rotate-45 bg-brand-green/40 sm:block" />
      </div>

      <Container className="relative">
        <div className="home-rise relative mx-auto max-w-5xl -rotate-[0.6deg] sm:-rotate-1">
          {/* Tape holding the postcard to the page */}
          <span
            aria-hidden="true"
            className="gallery-tape absolute -top-2 left-8 z-20 -rotate-12"
          />
          <span
            aria-hidden="true"
            className="gallery-tape absolute -top-2 right-8 z-20 rotate-12"
          />

          <div className="grid border border-brand-navy/10 bg-paper p-2.5 shadow-[0_24px_60px_rgb(49_65_114/0.18)] sm:p-3 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            {/* Front: the photo (right on desktop, bottom on phones) */}
            {photo ? (
              <div
                aria-hidden="true"
                className="relative order-last overflow-hidden bg-mist"
              >
                <GalleryImage
                  image={photo}
                  decorative
                  sizes="(min-width: 1024px) 34rem, (min-width: 768px) 50vw, 92vw"
                  className="aspect-[4/3] h-auto w-full object-cover object-center md:absolute md:inset-0 md:aspect-auto md:h-full"
                />
                <span className="gallery-stamp absolute top-4 left-4 z-10 rotate-[-6deg] border border-brand-orange bg-brand-navy px-2.5 py-0.5 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-orange uppercase sm:text-[0.65rem]">
                  {homePage.closingPhotoStamp}
                </span>
              </div>
            ) : null}

            {/* Back: the note */}
            <div className="relative px-5 pt-7 pb-6 sm:px-8 sm:pt-9 sm:pb-8 md:border-r md:border-dashed md:border-brand-navy/20 lg:px-10 lg:pt-11 lg:pb-10">
              {/* Postage stamp */}
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 z-10 rotate-6 border-2 border-dotted border-brand-orange bg-wash-orange px-2 py-2.5 text-center font-display text-[0.55rem] leading-tight font-semibold tracking-[0.14em] text-brand-orange uppercase sm:top-6 sm:right-6 sm:text-[0.6rem]"
              >
                {homePage.closingStamp}
              </span>

              <h2
                id="home-closing-heading"
                className="relative font-display text-[1.6rem] font-medium tracking-tight text-brand-navy sm:text-4xl md:text-[1.75rem] lg:text-[2.25rem] lg:leading-[1.08]"
              >
                <span className="block pr-20 sm:pr-24">{homePage.closingTitleLead}</span>
                <span className="gallery-punch relative mt-1 inline-block whitespace-nowrap text-brand-teal">
                  {homePage.closingTitlePunch}
                </span>
              </h2>

              <p className="mt-6 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_calc(2rem-1px),color-mix(in_srgb,var(--color-brand-navy)_14%,transparent)_calc(2rem-1px),color-mix(in_srgb,var(--color-brand-navy)_14%,transparent)_2rem)] font-serif text-lg leading-8 text-brand-navy/80 sm:text-xl sm:leading-8">
                {homePage.closingLede}
              </p>
              <p className="mt-2 font-serif text-base text-brand-navy/60 italic">
                &mdash; {homePage.closingSignoff}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ButtonLink
                  href={homePage.closingPrimary.href}
                  variant="primary"
                  size="large"
                  className="motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5"
                >
                  {homePage.closingPrimary.label}
                </ButtonLink>
                {contact ? (
                  <a
                    href={contact.href}
                    {...(contact.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="font-display text-sm font-medium text-brand-navy/75 underline decoration-brand-orange/70 underline-offset-4 hover:text-brand-navy"
                  >
                    {contact.label}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

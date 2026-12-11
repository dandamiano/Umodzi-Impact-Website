import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { HeroDecor } from "@/components/ui/HeroDecor";
import { contactPage } from "@/lib/constants";
import type { GalleryItem } from "@/types/content";

type ContactHeroProps = {
  photos?: readonly GalleryItem[];
};

/**
 * Contact hero — task invite, not a Gallery plate twin.
 * HCI: one clear goal (start the brief), proof photo for trust, escape hatch secondary.
 */
export function ContactHero({ photos = [] }: ContactHeroProps) {
  const photo = photos[0];

  return (
    <section className="motion-enter relative isolate overflow-hidden bg-wash-orange text-brand-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-accent-glow absolute inset-0" />
        <HeroDecor tone="accent" />
      </div>

      <Container className="relative py-10 sm:py-12 lg:py-14">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {contactPage.stamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            {contactPage.metaLabel}
          </span>
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(12rem,0.7fr)] lg:items-stretch">
            <header className="home-rise relative flex min-w-0 flex-col justify-center px-5 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8">
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
              />

              <h1 className="font-billboard text-[clamp(1.55rem,3.4vw,2.55rem)] font-extrabold tracking-[-0.035em] text-brand-navy uppercase leading-[1.06]">
                <span className="block">{contactPage.headlineLead}</span>
                <span className="mt-1 block text-brand-orange">
                  {contactPage.headlinePunch}
                </span>
              </h1>

              <p className="relative mt-3 max-w-md border-l-2 border-brand-orange/70 pl-3.5 font-serif text-lg leading-snug text-brand-navy/80 sm:mt-4 sm:pl-4 sm:text-xl">
                {contactPage.lede}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                <ButtonLink
                  href={contactPage.heroPrimary.href}
                  variant="primary"
                  size="large"
                  className="w-full justify-center sm:w-auto"
                >
                  {contactPage.heroPrimary.label}
                </ButtonLink>
                <ButtonLink
                  href={contactPage.heroSecondary.href}
                  variant="secondary"
                  size="large"
                  className="w-full justify-center sm:w-auto"
                >
                  {contactPage.heroSecondary.label}
                </ButtonLink>
              </div>
            </header>

            {photo ? (
              <div className="gallery-rise relative min-h-[12rem] border-t border-brand-navy/10 bg-mist sm:min-h-[14rem] lg:min-h-0 lg:border-t-0 lg:border-l">
                <span className="absolute top-3 left-3 z-20 flex items-center gap-1.5 border border-brand-orange/70 bg-paper/95 px-2.5 py-1 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_35%,transparent)] backdrop-blur-[2px]">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rotate-45 bg-brand-orange"
                  />
                  {contactPage.photoStamp}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 z-10 h-5 w-5 border-t-2 border-r-2 border-brand-orange"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 z-10 h-5 w-5 border-b-2 border-l-2 border-brand-orange"
                />
                <GalleryImage
                  image={photo}
                  priority
                  sizes="(min-width: 1024px) 28vw, 90vw"
                  className="absolute inset-0 size-full object-cover object-[center_35%]"
                />
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

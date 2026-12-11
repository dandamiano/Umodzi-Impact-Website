import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { contactPage } from "@/lib/constants";
import type { GalleryItem } from "@/types/content";

type ContactClosingProps = {
  photo?: GalleryItem;
};

/**
 * Optional proof strip — inspiration after the task, not a competing CTA.
 * HCI: gallery peek is secondary; primary loop returns to the brief.
 */
export function ContactClosing({ photo }: ContactClosingProps) {
  return (
    <section
      aria-labelledby="contact-closing-heading"
      className="relative isolate overflow-x-clip bg-wash-orange py-10 sm:py-12 lg:py-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,color-mix(in_srgb,var(--color-brand-orange)_18%,transparent),transparent_46%),radial-gradient(ellipse_at_92%_100%,color-mix(in_srgb,var(--color-brand-navy)_6%,transparent),transparent_48%)]" />
      </div>

      <Container className="relative">
        <div className="mb-4 flex flex-wrap items-center gap-3 sm:mb-5">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {contactPage.closingStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
          <span className="font-display text-[0.55rem] font-semibold tracking-[0.16em] text-brand-navy/35 uppercase">
            {contactPage.closingMeta}
          </span>
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(11rem,0.7fr)]">
            <div className="relative min-w-0 border-b border-brand-navy/10 px-5 py-5 sm:px-7 sm:py-6 lg:border-r lg:border-b-0 lg:px-8 lg:py-6">
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
              />

              <h2
                id="contact-closing-heading"
                className="font-billboard text-[clamp(1.35rem,3vw,2.1rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.08]"
              >
                <span className="block">{contactPage.closingTitleLead}</span>
                <span className="mt-1 block text-brand-orange">
                  {contactPage.closingTitlePunch}
                </span>
              </h2>

              <p className="relative mt-3 max-w-md font-serif text-base leading-snug text-brand-navy/75 sm:text-lg">
                {contactPage.closingLede}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
                <ButtonLink
                  href={contactPage.closingPrimary.href}
                  variant="secondary"
                  size="large"
                >
                  {contactPage.closingPrimary.label}
                </ButtonLink>
                <ButtonLink
                  href={contactPage.closingSecondary.href}
                  variant="primary"
                  size="large"
                >
                  {contactPage.closingSecondary.label}
                </ButtonLink>
              </div>
            </div>

            {photo ? (
              <div className="relative min-h-[11rem] bg-mist sm:min-h-[13rem] lg:min-h-0">
                <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 border border-brand-orange/70 bg-paper/95 px-2.5 py-1 font-display text-[0.55rem] font-semibold tracking-[0.14em] text-brand-navy uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_35%,transparent)] backdrop-blur-[2px]">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rotate-45 bg-brand-orange"
                  />
                  {contactPage.closingPhotoStamp}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 z-10 h-4 w-4 border-t-2 border-r-2 border-brand-orange"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 z-10 h-4 w-4 border-b-2 border-l-2 border-brand-orange"
                />
                <GalleryImage
                  image={photo}
                  sizes="(min-width: 1024px) 26vw, 90vw"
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

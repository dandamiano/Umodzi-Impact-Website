import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { contactDetails } from "@/data/contact";
import { closingContactLabels } from "@/lib/constants";
import type { GalleryItem } from "@/types/content";

type PostcardClosingProps = {
  titleId: string;
  stamp: string;
  titleLead: string;
  titlePunch: string;
  lede: string;
  signoff: string;
  photoStamp: string;
  primary: { href: string; label: string };
  /** Text link beside the button. Defaults to WhatsApp or a call link. */
  secondary?: { href: string; label: string };
  photo?: GalleryItem;
};

function closingContact(): { href: string; label: string; external: boolean } | null {
  if (contactDetails.whatsapp) {
    return {
      href: contactDetails.whatsapp,
      label: closingContactLabels.whatsApp,
      external: true,
    };
  }
  if (contactDetails.phone) {
    return {
      href: `tel:${contactDetails.phone.replace(/\s/g, "")}`,
      label: `${closingContactLabels.call} ${contactDetails.phone}`,
      external: false,
    };
  }
  return null;
}

/** Closing postcard: photo on the front, a short note and the next step on the back. */
export function PostcardClosing({
  titleId,
  stamp,
  titleLead,
  titlePunch,
  lede,
  signoff,
  photoStamp,
  primary,
  secondary,
  photo,
}: PostcardClosingProps) {
  const contact = secondary ? null : closingContact();

  return (
    <section
      aria-labelledby={titleId}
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
                  {photoStamp}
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
                {stamp}
              </span>

              <h2
                id={titleId}
                className="relative font-display text-[1.6rem] font-medium tracking-tight text-brand-navy sm:text-4xl md:text-[1.75rem] lg:text-[2.25rem] lg:leading-[1.08]"
              >
                <span className="block pr-20 sm:pr-24">{titleLead}</span>
                <span className="gallery-punch relative mt-1 inline-block whitespace-nowrap text-brand-teal">
                  {titlePunch}
                </span>
              </h2>

              <p className="mt-6 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_calc(2rem-1px),color-mix(in_srgb,var(--color-brand-navy)_14%,transparent)_calc(2rem-1px),color-mix(in_srgb,var(--color-brand-navy)_14%,transparent)_2rem)] font-serif text-lg leading-8 text-brand-navy/80 sm:text-xl sm:leading-8">
                {lede}
              </p>
              <p className="mt-2 font-serif text-base text-brand-navy/60 italic">
                &mdash; {signoff}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ButtonLink
                  href={primary.href}
                  variant="primary"
                  size="large"
                  className="motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5"
                >
                  {primary.label}
                </ButtonLink>
                {secondary ? (
                  <Link
                    href={secondary.href}
                    className="font-display text-sm font-medium text-brand-navy/75 underline decoration-brand-orange/70 underline-offset-4 hover:text-brand-navy"
                  >
                    {secondary.label}
                  </Link>
                ) : null}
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

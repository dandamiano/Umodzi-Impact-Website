import { ContactBrief } from "@/components/ui/ContactBrief";
import { ContactChannels } from "@/components/ui/ContactChannels";
import { PageHero } from "@/components/ui/PageHero";
import { PostcardClosing } from "@/components/ui/PostcardClosing";
import { contactPage } from "@/lib/constants";
import type { ContactDetails, GalleryItem, SocialChannel } from "@/types/content";

type ContactPortfolioProps = {
  details: ContactDetails;
  social: readonly (SocialChannel & { href: string })[];
  heroPhoto?: GalleryItem;
  /** Parallax background behind the brief form. */
  briefPhoto?: GalleryItem;
  closingPhoto?: GalleryItem;
};

export function ContactPortfolio({
  details,
  social,
  heroPhoto,
  briefPhoto,
  closingPhoto,
}: ContactPortfolioProps) {
  const hasChannels =
    Boolean(details.phone || details.whatsapp || details.email || details.address) ||
    social.length > 0;

  return (
    <>
      <PageHero
        brandLabel={contactPage.brandLabel}
        headlineLead={contactPage.headlineLead}
        headlinePunch={contactPage.headlinePunch}
        lede={contactPage.lede}
        primary={contactPage.heroPrimary}
        secondary={
          hasChannels
            ? contactPage.heroSecondary
            : contactPage.heroSecondaryNoChannels
        }
        photoStamp={contactPage.photoStamp}
        stamp={contactPage.stamp}
        photo={heroPhoto}
      />

      <ContactBrief enquiryEmail={details.email} photo={briefPhoto} />

      <ContactChannels details={details} social={social} />

      <PostcardClosing
        titleId="contact-closing-heading"
        stamp={contactPage.closingStamp}
        titleLead={contactPage.closingTitleLead}
        titlePunch={contactPage.closingTitlePunch}
        lede={contactPage.closingLede}
        signoff={contactPage.closingSignoff}
        photoStamp={contactPage.closingPhotoStamp}
        primary={contactPage.closingPrimary}
        secondary={contactPage.closingSecondary}
        photo={closingPhoto ?? heroPhoto}
      />
    </>
  );
}

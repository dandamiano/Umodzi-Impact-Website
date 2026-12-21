import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ContactBrief } from "@/components/ui/ContactBrief";
import { ContactChannels } from "@/components/ui/ContactChannels";
import { ContactClosing } from "@/components/ui/ContactClosing";
import { ContactHero } from "@/components/ui/ContactHero";
import {
  contactDetails,
  contactLinks,
  publishedSocialChannels,
} from "@/data/contact";
import { galleryItems } from "@/data/gallery";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell Umodzi Impact what you're planning: group size, focus and goals for your next team experience.",
  path: "/contact/",
});

export default function ContactPage() {
  const links = contactLinks(contactDetails);
  const heroPhoto = galleryItems.find(
    (photo) => photo.src === "/photos/IMG_9558.jpg",
  );
  const briefPhoto =
    galleryItems.find((photo) => photo.src === "/photos/IMG_9557.jpg") ??
    galleryItems.find((photo) => photo.src === "/photos/IMG_2528.jpg") ??
    heroPhoto;
  const closingPhoto =
    galleryItems.find((photo) => photo.src === "/photos/IMG_9289.jpg") ??
    heroPhoto;

  return (
    <>
      <ContactHero photos={heroPhoto ? [heroPhoto] : []} />
      <ContactBrief
        enquiryEmail={contactDetails.email}
        photo={briefPhoto}
      />
      <ContactChannels
        links={links}
        social={publishedSocialChannels}
        address={contactDetails.address}
      />
      <ContactClosing photo={closingPhoto} />
    </>
  );
}

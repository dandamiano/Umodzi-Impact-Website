import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ContactPortfolio } from "@/components/ui/ContactPortfolio";
import { contactDetails, publishedSocialChannels } from "@/data/contact";
import {
  contactBriefPhoto,
  contactClosingPhoto,
  contactHeroPhoto,
} from "@/data/gallery";
import { contactPage } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: contactPage.title,
  description: contactPage.description,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <ContactPortfolio
      details={contactDetails}
      social={publishedSocialChannels}
      heroPhoto={contactHeroPhoto}
      briefPhoto={contactBriefPhoto}
      closingPhoto={contactClosingPhoto}
    />
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { AboutPortfolio } from "@/components/ui/AboutPortfolio";
import {
  aboutClosingPhoto,
  aboutHeroPhoto,
  aboutSupportPhoto,
  aboutValuesPhoto,
} from "@/data/gallery";
import { aboutPage, site } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: aboutPage.title,
  description: site.mission,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <AboutPortfolio
      heroPhoto={aboutHeroPhoto}
      supportPhoto={aboutSupportPhoto}
      closingPhoto={aboutClosingPhoto}
      valuesPhoto={aboutValuesPhoto}
    />
  );
}

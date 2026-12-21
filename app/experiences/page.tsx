import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ExperiencePortfolio } from "@/components/ui/ExperiencePortfolio";
import {
  experiencePortfolioThemes,
  experiencesBackgroundPhoto,
  experiencesHeroPhoto,
  experiencesSupportPhoto,
  publishedCaseStudies,
} from "@/data/experiences";
import { experiencesPage } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: experiencesPage.title,
  description: experiencesPage.description,
  path: "/experiences/",
});

export default function ExperiencesPage() {
  return (
    <ExperiencePortfolio
      studies={publishedCaseStudies}
      themes={experiencePortfolioThemes}
      heroPhoto={experiencesHeroPhoto}
      supportPhoto={experiencesSupportPhoto}
      closingPhoto={experiencesBackgroundPhoto}
    />
  );
}

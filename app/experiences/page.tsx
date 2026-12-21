import type { Metadata } from "next";
import { ExperiencePortfolio } from "@/components/ui/ExperiencePortfolio";
import {
  experiencePortfolioThemes,
  experiencesBackgroundPhoto,
  experiencesHeroPhoto,
  experiencesSupportPhoto,
  publishedCaseStudies,
} from "@/data/experiences";
import { experiencesPage } from "@/lib/constants";

export const metadata: Metadata = {
  title: experiencesPage.title,
  description: experiencesPage.description,
};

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

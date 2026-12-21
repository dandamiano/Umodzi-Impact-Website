import type { Metadata } from "next";
import { GalleryPortfolio } from "@/components/ui/GalleryPortfolio";
import {
  galleryClosingPhoto,
  galleryHeroPhoto,
  galleryPhrases,
  gallerySpotlight,
  gallerySupportPhoto,
  galleryWall,
} from "@/data/gallery";
import { galleryPage } from "@/lib/constants";

export const metadata: Metadata = {
  title: galleryPage.title,
  description: galleryPage.description,
};

export default function GalleryPage() {
  return (
    <GalleryPortfolio
      spotlight={gallerySpotlight}
      wall={galleryWall}
      heroPhoto={galleryHeroPhoto}
      supportPhoto={gallerySupportPhoto}
      closingPhoto={galleryClosingPhoto}
      phrases={galleryPhrases}
    />
  );
}

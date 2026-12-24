import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { GalleryScrapbook } from "@/components/ui/GalleryScrapbook";
import {
  galleryHeroCollage,
  galleryPhrases,
  gallerySpotlight,
  galleryWall,
} from "@/data/gallery";
import { galleryPage } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: galleryPage.title,
  description:
    "Good times and stronger connections. Photographs from Umodzi Impact team experiences across Malawi.",
  path: "/gallery/",
});

export default function GalleryPage() {
  const closingPhoto =
    galleryWall.find((photo) => photo.src === "/photos/IMG_9482.jpg") ??
    galleryWall[0];

  return (
    <GalleryScrapbook
      collage={galleryHeroCollage}
      spotlight={gallerySpotlight}
      wall={galleryWall}
      closingPhoto={closingPhoto}
      phrases={galleryPhrases}
    />
  );
}

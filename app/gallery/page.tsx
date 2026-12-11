import type { Metadata } from "next";
import { GalleryScrapbook } from "@/components/ui/GalleryScrapbook";
import {
  galleryHeroCollage,
  gallerySpotlight,
  galleryWall,
} from "@/data/gallery";
import { galleryPage } from "@/lib/constants";

export const metadata: Metadata = {
  title: galleryPage.title,
  description:
    "Good times and stronger connections. Photographs from Umodzi Impact Hub team experiences across Malawi.",
};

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
    />
  );
}

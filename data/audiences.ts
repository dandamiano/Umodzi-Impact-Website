import { galleryItems } from "@/data/gallery";
import type { GalleryItem } from "@/types/content";

export type AudienceIconId =
  | "organisations"
  | "institutions"
  | "youth"
  | "faith"
  | "families"
  | "other";

export type AudienceItem = {
  label: string;
  icon: AudienceIconId;
};

export const audienceItems: readonly AudienceItem[] = [
  { label: "Companies & NGOs", icon: "organisations" },
  { label: "Schools & institutions", icon: "institutions" },
  { label: "Youth & student groups", icon: "youth" },
  { label: "Churches & faith groups", icon: "faith" },
  { label: "Families & reunions", icon: "families" },
  { label: "Other groups", icon: "other" },
] as const;

export const audienceBackgroundPhoto: GalleryItem | undefined =
  galleryItems.find((photo) => photo.src === "/photos/IMG_9762.jpg");

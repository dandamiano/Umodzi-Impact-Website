import { galleryItems } from "@/data/gallery";
import type { GalleryItem, PackageOffering } from "@/types/content";

/**
 * Indicative prices are stored with approved: false.
 * Package cards must not render pricing until approved is true.
 */
export const packages: readonly PackageOffering[] = [
  {
    id: "connect",
    name: "Connect",
    step: 1,
    duration: "2–3 hours",
    outcome: "Trust and team chemistry",
    summary:
      "A fun and engaging introductory team-building experience designed to help teams connect, communicate, build trust, and enjoy working together.",
    idealFor: "Small businesses, NGOs, schools and new teams.",
    inclusionsLead: "Activities include",
    inclusions: [
      "Icebreakers",
      "Communication activities",
      "Team challenges",
      "Guided reflection",
    ],
    tier: "light",
    badge: "Quick session",
    enquiryLabel: "Ask about Connect",
    photo: galleryItems.find((photo) => photo.src === "/photos/IMG_2510.jpg"),
    pricing: {
      approved: false,
      perPerson: "MWK 10,000",
      minimumBooking: "MWK 200,000, up to 20 participants",
    },
  },
  {
    id: "collaborate",
    name: "Collaborate",
    step: 2,
    duration: "4–5 hours",
    outcome: "Better teamwork and healthy dynamics",
    summary:
      "A deeper team-building experience focused on collaboration, problem-solving, leadership, and healthy team dynamics.",
    idealFor: "Departments, organisations, NGOs and established teams.",
    inclusionsLead: "Activities include",
    inclusions: [
      "Icebreakers",
      "Communication activities",
      "Problem-solving",
      "Leadership",
      "Conflict resolution",
      "Goal alignment",
      "Guided reflection",
      "Facilitation",
      "Certificates",
    ],
    tier: "standard",
    enquiryLabel: "Ask about Collaborate",
    photo: galleryItems.find((photo) => photo.src === "/photos/IMG_2545.jpg"),
    pricing: {
      approved: false,
      perPerson: "MWK 30,000",
      minimumBooking: "MWK 600,000",
    },
  },
  {
    id: "transform",
    name: "Transform",
    step: 3,
    duration: "Full day · 8 hours",
    outcome: "Leadership, strategy and alignment",
    summary:
      "A full-day immersive team experience designed to strengthen teamwork, leadership, strategic thinking, and organisational alignment.",
    idealFor: "Annual staff retreats and leadership teams.",
    inclusionsLead: "Includes",
    inclusions: [
      "Customised leadership simulations",
      "Team challenges",
      "Strategy workshops",
      "Action planning",
      "Selected photography",
      "Awards",
      "A final report",
    ],
    tier: "featured",
    badge: "Full team, full day",
    enquiryLabel: "Plan a Transform day",
    photo: galleryItems.find((photo) => photo.src === "/photos/IMG_9289.jpg"),
    pricing: {
      approved: false,
      perPerson: "MWK 50,000",
      minimumBooking: "MWK 1,000,000",
    },
  },
  {
    id: "executive-leadership-forum",
    name: "Executive Leadership Forum",
    step: 4,
    duration: "1–2 day retreat",
    outcome: "Clearer leadership and strategy",
    summary:
      "A customised retreat designed to strengthen leadership, strategic alignment, team dynamics, and organisational performance.",
    idealFor: "CEOs, senior managers and boards.",
    inclusionsLead: "May include",
    inclusions: [
      "Leadership coaches or speakers",
      "Executive strategy sessions",
      "Team dynamics assessment",
      "Facilitation",
      "Action planning",
    ],
    tier: "executive",
    enquiryLabel: "Ask about the forum",
    photo: galleryItems.find((photo) => photo.src === "/photos/IMG_9645.jpg"),
    pricing: {
      approved: false,
      starting: "MWK 2,500,000",
      note: "Accommodation not included.",
    },
  },
];

export const packagesBackgroundPhoto: GalleryItem | undefined =
  galleryItems.find((photo) => photo.src === "/photos/IMG_9526.jpg");

export const packagesSupportPhoto: GalleryItem | undefined =
  galleryItems.find((photo) => photo.src === "/photos/IMG_9581.jpg");

export const packagesClosingPhoto: GalleryItem | undefined =
  galleryItems.find((photo) => photo.src === "/photos/IMG_2519.jpg") ??
  packagesBackgroundPhoto;

/** Contact link for a package's enquiry button. */
export function packageContactHref(): string {
  return "/contact#mission-brief";
}

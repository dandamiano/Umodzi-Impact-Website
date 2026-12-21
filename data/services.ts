import { galleryItems } from "@/data/gallery";
import type { GalleryItem, ServiceOffering } from "@/types/content";

/**
 * Proposed services from the client brief.
 * needsConfirmation is internal. Do not show that flag to visitors.
 * Each offering keeps one short explanation for compact browsing.
 */
export const services: readonly ServiceOffering[] = [
  {
    id: "team-building",
    name: "Team Building and Facilitation",
    bullets: [
      "Hands-on activities that build trust and get people talking.",
    ],
  },
  {
    id: "retreat-planning",
    name: "Team Retreat Planning and Coordination",
    bullets: [
      "We plan and run the day, so your team only has to show up.",
    ],
  },
  {
    id: "venue-sourcing",
    name: "Venue Sourcing and Booking",
    bullets: [
      "A place that fits your group, found and booked for you.",
    ],
  },
  {
    id: "transport",
    name: "Transport Coordination",
    bullets: [
      "Everyone there and back, on time.",
    ],
  },
  {
    id: "catering",
    name: "Catering and Refreshments",
    bullets: [
      "Meals and breaks timed to keep the energy up.",
    ],
  },
  {
    id: "event-branding",
    name: "Event Branding and Setup",
    bullets: [
      "Simple branding and setup so the day feels like yours.",
    ],
  },
  {
    id: "merchandise",
    name: "Team T-Shirts and Merchandise",
    bullets: [
      "Matching shirts or takeaways your team will keep.",
    ],
  },
  {
    id: "photography",
    name: "Photography and Event Documentation",
    bullets: [
      "Photos of the day, taken without getting in the way.",
    ],
  },
  {
    id: "team-dynamics",
    name: "Team Dynamics Assessment",
    bullets: [
      "We watch how your team works together and share what we see.",
    ],
  },
  {
    id: "strategy",
    name: "Strategy and Action Planning",
    needsConfirmation: true,
    bullets: [
      "Sessions that align teams around shared goals, challenges, strategies, and clear action plans.",
    ],
  },
  {
    id: "leadership-retreats",
    name: "Leadership and Executive Retreats",
    bullets: [
      "Time away for leaders to think, decide and reconnect.",
    ],
  },
  {
    id: "customised-experiences",
    name: "Customised Team Experiences",
    bullets: [
      "A day built around your people, place and purpose.",
    ],
  },
];

export type ServiceGroup = {
  id: string;
  label: string;
  items: readonly ServiceOffering[];
  photo?: GalleryItem;
};

const serviceById = new Map(services.map((service) => [service.id, service]));

function resolveGroup(
  id: string,
  label: string,
  serviceIds: readonly string[],
  photoSrc?: string,
): ServiceGroup {
  const items = serviceIds
    .map((serviceId) => serviceById.get(serviceId))
    .filter((service): service is ServiceOffering => Boolean(service))
    .filter((service) => !service.needsConfirmation);

  const photo = photoSrc
    ? galleryItems.find((item) => item.src === photoSrc)
    : undefined;

  return { id, label, items, photo };
}

/** Editorial grouping. Published services only (excludes needsConfirmation). */
export const serviceGroups: readonly ServiceGroup[] = [
  resolveGroup(
    "design-facilitation",
    "Design & facilitation",
    [
      "team-building",
      "team-dynamics",
      "leadership-retreats",
      "customised-experiences",
    ],
    "/photos/IMG_2553.jpg",
  ),
  resolveGroup(
    "logistics",
    "Logistics",
    ["retreat-planning", "venue-sourcing", "transport", "catering"],
    "/photos/IMG_9457.jpg",
  ),
  resolveGroup(
    "brand-capture",
    "Brand & capture",
    ["event-branding", "merchandise", "photography"],
    "/photos/IMG_9769.jpg",
  ),
].filter((group) => group.items.length > 0);

/** Alias used by the homepage services section. */
export const homepageServiceGroups = serviceGroups;

/** Facilitation in progress. Strong delivery signal for the services hero. */
export const servicesHeroPhoto: GalleryItem | undefined = galleryItems.find(
  (photo) => photo.src === "/photos/IMG_2536.jpg",
);

export const servicesSupportPhoto: GalleryItem | undefined = galleryItems.find(
  (photo) => photo.src === "/photos/IMG_9479.jpg",
);

export const servicesClosingPhoto: GalleryItem | undefined =
  galleryItems.find((photo) => photo.src === "/photos/IMG_9447.jpg") ??
  servicesHeroPhoto;

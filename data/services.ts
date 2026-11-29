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
      "Engaging activities that strengthen communication, trust, collaboration, leadership, and team cohesion.",
    ],
  },
  {
    id: "retreat-planning",
    name: "Team Retreat Planning and Coordination",
    bullets: [
      "End-to-end retreat coordination, from programme design and scheduling to on-the-day support.",
    ],
  },
  {
    id: "venue-sourcing",
    name: "Venue Sourcing and Booking",
    bullets: [
      "Find and secure venues that fit your team size, budget, location, and experience goals.",
    ],
  },
  {
    id: "transport",
    name: "Transport Coordination",
    bullets: [
      "Smooth participant transfers to and from team-building and retreat venues.",
    ],
  },
  {
    id: "catering",
    name: "Catering and Refreshments",
    bullets: [
      "Meals, snacks, and refreshments planned around your programme, budget, and dietary needs.",
    ],
  },
  {
    id: "event-branding",
    name: "Event Branding and Setup",
    bullets: [
      "Banners, signage, and branded spaces that make the day feel professional and memorable.",
    ],
  },
  {
    id: "merchandise",
    name: "Team T-Shirts and Merchandise",
    bullets: [
      "Custom team apparel and merchandise that build identity and lasting memories.",
    ],
  },
  {
    id: "photography",
    name: "Photography and Event Documentation",
    bullets: [
      "Professional photography of key moments so teams can keep and share the experience.",
    ],
  },
  {
    id: "team-dynamics",
    name: "Team Dynamics Assessment",
    bullets: [
      "Assessments that reveal strengths, working styles, communication patterns, and growth areas.",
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
      "Custom retreats for leadership teams seeking strategic alignment, development, and stronger performance.",
    ],
  },
  {
    id: "customised-experiences",
    name: "Customised Team Experiences",
    bullets: [
      "Tailor-made experiences shaped around your objectives, team size, budget, and location.",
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

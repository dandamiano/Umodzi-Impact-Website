import { galleryItems } from "@/data/gallery";
import type { GalleryItem, ServiceOffering } from "@/types/content";

/**
 * Proposed services from the implementation guide.
 * needsConfirmation is internal. Do not show that flag to visitors.
 * Summaries are one-line browsing notes, not confirmed detailed scopes.
 */
export const services: readonly ServiceOffering[] = [
  {
    id: "team-building",
    name: "Team Building and Facilitation",
    summary: "Hands-on activities that build trust and get people talking.",
  },
  {
    id: "retreat-planning",
    name: "Team Retreat Planning and Coordination",
    summary: "We plan and run the day, so your team only has to show up.",
  },
  {
    id: "venue-sourcing",
    name: "Venue Sourcing and Booking",
    summary: "A place that fits your group, found and booked for you.",
  },
  {
    id: "transport",
    name: "Transport Coordination",
    summary: "Everyone there and back, on time.",
  },
  {
    id: "catering",
    name: "Catering and Refreshments",
    summary: "Meals and breaks timed to keep the energy up.",
  },
  {
    id: "event-branding",
    name: "Event Branding and Setup",
    summary: "Simple branding and setup so the day feels like yours.",
  },
  {
    id: "merchandise",
    name: "Team T-Shirts and Merchandise",
    summary: "Matching shirts or takeaways your team will keep.",
  },
  {
    id: "photography",
    name: "Photography and Event Documentation",
    summary: "Photos of the day, taken without getting in the way.",
  },
  {
    id: "team-dynamics",
    name: "Team Dynamics Assessment",
    summary: "We watch how your team works together and share what we see.",
  },
  {
    id: "strategy",
    name: "Strategy and Action Planning",
    needsConfirmation: true,
  },
  {
    id: "leadership-retreats",
    name: "Leadership and Executive Retreats",
    summary: "Time away for leaders to think, decide and reconnect.",
  },
  {
    id: "customised-experiences",
    name: "Customised Team Experiences",
    summary: "A day built around your people, place and purpose.",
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

/** Group shot for the closing postcard. Not used elsewhere on Services. */
export const servicesClosingPhoto: GalleryItem | undefined =
  galleryItems.find((photo) => photo.src === "/photos/IMG_9444.jpg") ??
  servicesHeroPhoto;

/**
 * Label for `?service=` on the contact page: a published service's name,
 * or a service group's label (the services page links one per group).
 */
export function findServiceLabel(id: string | null): string | undefined {
  if (!id) return undefined;
  const service = serviceById.get(id);
  if (service && !service.needsConfirmation) return service.name;
  return serviceGroups.find((group) => group.id === id)?.label;
}

/** Contact link that pre-notes a service or service group on the brief form. */
export function serviceContactHref(id: string): string {
  return `/contact?service=${id}#mission-brief`;
}

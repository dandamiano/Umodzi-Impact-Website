import { galleryItems } from "@/data/gallery";
import type { GalleryItem, ServiceOffering } from "@/types/content";

/**
 * Proposed services from the implementation guide.
 * needsConfirmation is internal. Do not show that flag to visitors.
 * Bullets are high-level browsing summaries, not confirmed detailed scopes.
 */
export const services: readonly ServiceOffering[] = [
  {
    id: "team-building",
    name: "Team Building and Facilitation",
    bullets: [
      "Interactive activities that build trust and communication",
      "Facilitated sessions shaped around your goals",
      "Works for schools, organisations, and mixed groups",
    ],
  },
  {
    id: "retreat-planning",
    name: "Team Retreat Planning and Coordination",
    bullets: [
      "End-to-end planning for half-day or multi-day programmes",
      "Clear timelines, roles, and on-the-day coordination",
      "Designed so your team can focus on the experience",
    ],
  },
  {
    id: "venue-sourcing",
    name: "Venue Sourcing and Booking",
    bullets: [
      "Shortlist venues that fit group size and goals",
      "Support with booking and practical site checks",
      "Indoor, outdoor, and hybrid options",
    ],
  },
  {
    id: "transport",
    name: "Transport Coordination",
    bullets: [
      "Movement plans for participants and facilitators",
      "Timing aligned with the programme schedule",
      "Useful for off-site and multi-location days",
    ],
  },
  {
    id: "catering",
    name: "Catering and Refreshments",
    bullets: [
      "Meals and breaks planned around the day flow",
      "Options for dietary needs where available",
      "Keeps energy up without slowing the programme",
    ],
  },
  {
    id: "event-branding",
    name: "Event Branding and Setup",
    bullets: [
      "Simple on-site branding that fits your organisation",
      "Setup support for welcome, activity, and gathering spaces",
      "Helps the day feel intentional from the first moment",
    ],
  },
  {
    id: "merchandise",
    name: "Team T-Shirts and Merchandise",
    bullets: [
      "Coordinated apparel or takeaways for the group",
      "Useful for retreats, launches, and shared identity",
      "Ordered and delivered to match your timeline",
    ],
  },
  {
    id: "photography",
    name: "Photography and Event Documentation",
    bullets: [
      "Photo coverage of key moments through the day",
      "Useful for internal sharing and future storytelling",
      "Capture without interrupting the experience",
    ],
  },
  {
    id: "team-dynamics",
    name: "Team Dynamics Assessment",
    bullets: [
      "Observe how the team communicates and collaborates",
      "Light-touch insights to guide facilitation",
      "Helps you leave with clearer next steps",
    ],
  },
  {
    id: "strategy",
    name: "Strategy and Action Planning",
    needsConfirmation: true,
  },
  {
    id: "leadership-retreats",
    name: "Leadership and Executive Retreats",
    bullets: [
      "Focused time for leadership teams and executives",
      "Balance reflection, decision-making, and connection",
      "Customised to seniority, culture, and outcomes",
    ],
  },
  {
    id: "customised-experiences",
    name: "Customised Team Experiences",
    bullets: [
      "Built around your people, place, and purpose",
      "Flexible mix of facilitation, logistics, and capture",
      "Ideal when a standard package is not quite right",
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
  galleryItems.find((photo) => photo.src === "/photos/IMG_9769.jpg") ??
  servicesHeroPhoto;

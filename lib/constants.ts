export const site = {
  name: "Umodzi Impact Hub",
  wordmark: "Umodzi Impact",
  description:
    "A Malawi-based team-building and experiential learning provider serving organisations, companies, NGOs, schools, youth groups, faith communities, leadership teams and other groups.",
  approach:
    "Combine connection, collaboration, fun, reflection and purposeful learning to help teams improve communication, trust, leadership and teamwork.",
  mission:
    "Deliver customised team-building experiences that strengthen collaboration, leadership, trust and organisational culture.",
  vision:
    "A Malawi where strong, connected and collaborative teams drive positive change in organisations and communities.",
  locale: "en",
} as const;

export const footer = {
  punch: "Team days with room to laugh.",
  cta: { href: "/contact", label: "Plan your day →" },
  exploreStamp: "Map",
  valuesStamp: "We stand for",
  valuesAction: { href: "/about#values", label: "What guides us →" },
  valueHighlights: ["Good Vibes", "Integrity", "Intentionality"] as const,
  wink: "Serious about connection. Light on stiff formality.",
  location: "Based in Malawi",
} as const;

export const notFoundPage = {
  brandLabel: "Umodzi Impact",
  stamp: "Wrong turn",
  headlineLead: "This page",
  headlinePunch: "wandered off.",
  lede: "That trail does not exist, or it packed up early. Let's get you back to the fun.",
  primary: { href: "/", label: "Back to home →" },
  secondary: { href: "/contact", label: "Or start a brief" },
} as const;

export const homePage = {
  brandLabel: "Umodzi Impact",
  stamp: "Team Experience",
  /** Hero scrapbook tag — brand lives in the top bar, not repeated here. */
  heroTags: ["Team Experience"] as const,
  photoStamp: "In the moment",
  headlineLead: "Gather your team.",
  headlinePunch: "We'll spark the day.",
  lede: "We bring people together through experiences that spark connection, build stronger teams, and create lasting memories.",
  heroPrimary: { href: "/contact", label: "Plan Your Day" },
  heroSecondary: { href: "/gallery", label: "See days like yours" },
  audienceStamp: "Who we serve",
  audienceTitleLead: "Bring your people.",
  audienceTitlePunch: "We'll bring the energy.",
  audienceLede:
    "Organisations, schools, youth groups, faith communities, and families. If you have people, we can shape a day.",
  audienceTitle: "Bring your people.",
  packagesStamp: "Pick your depth",
  packagesPhotoStamp: "Your depth",
  packagesTitleLead: "From a short session",
  packagesTitlePunch: "To a full retreat.",
  packagesLede:
    "Choose how deep the day goes, from a quick connect to a leadership reset.",
  packagesAction: "Compare packages →",
  photographsStamp: "Field notes",
  photographsTitleLead: "Good times.",
  photographsTitlePunch: "Stronger connections.",
  /** One-line title: lead + punch joined for the field-notes header. */
  photographsTitle: "Good times. Stronger connections.",
  photographsLede:
    "Moments from the field that show what the day really felt like.",
  photographsAction: "See the gallery →",
  servicesStamp: "Services",
  servicesTitleLead: "What we bring",
  servicesTitlePunch: "to the day.",
  servicesTitle: "What we bring to the day.",
  servicesLede:
    "See the kinds of support we offer, then tell us what your group needs.",
  servicesAction: "See our services →",
  closingStamp: "About us",
  closingTitleLead: "Bring this energy",
  closingTitlePunch: "to your team.",
  closingLede:
    "Meet the people behind the days, and how we show up for every group.",
  closingPhotoStamp: "Next up: you",
  closingPrimary: { href: "/about", label: "Who we are →" },
  closingSecondary: { href: "/contact", label: "Talk to us →" },
} as const;

export const galleryPage = {
  title: "Gallery",
  headlineLead: "Good times.",
  headlinePunch: "Stronger connections.",
  lede: "Circles, challenges, and quiet pauses from experiences across Malawi.",
  stamp: "Field notes",
  heroPrimary: { href: "/contact", label: "Plan your day →" },
  heroSecondary: { href: "#gallery-spotlight", label: "Keep browsing" },
  spotlightTitle: "Moments worth naming",
  spotlightLede: "Two rows at a time. More photos on bigger screens. Flip for more.",
  wallTitle: "The rest of the scrapbook",
  wallLede: "Two rows that flex with your screen. Flip for more team energy.",
  wallPrev: "Back a page",
  wallNext: "Next page",
  wallPageOf: "Page",
  ctaEyebrow: "Your turn",
  ctaTitle: "Bring this energy to your team",
  ctaDescription:
    "Tell us your group size and goals. We will shape a day that feels this alive.",
} as const;

export const aboutPage = {
  brandLabel: "Umodzi Impact",
  stamp: "About",
  photoStamp: "Out in the field",
  title: "About",
  headlineLead: "Who",
  headlinePunch: "we are.",
  lede:
    "A Malawi-based team-building partner creating tailored experiences where organisations, institutions, youth and student groups, faith communities, families, and other groups connect, communicate, collaborate, discover strengths, and build trust.",
  heroPrimary: { href: "#mission-heading", label: "Our purpose →" },
  heroSecondary: { href: "/contact", label: "Talk to us →" },
  purposeStamp: "Purpose and ambition",
  purposeTitle: "Why we show up.",
  purposeTitleLead: "Why we",
  purposeTitlePunch: "show up.",
  purposeLede:
    "More than games: we design team-building experiences that grow connection, communication, collaboration, and trust.",
  teamStamp: "The crew",
  teamTitle: "The people behind Umodzi Impact.",
  teamLede:
    "Every session is shaped by people who care deeply about connection, trust, collaboration, and growth.",
  missionStamp: "Mission",
  visionStamp: "Vision",
  valuesStamp: "Our values",
  valuesTitle: "What guides us.",
  valuesTitleLead: "What",
  valuesTitlePunch: "guides us.",
  valuesLede: "The habits behind every session, from integrity to good energy.",
  approachStamp: "How we work",
  approachTitle: "More than games. Experiences with purpose.",
  approachTitleLead: "More than games.",
  approachTitlePunch: "Experiences with purpose.",
  approachLede:
    "Connection, collaboration, fun, reflection, and purposeful learning woven into every experience.",
  approachAction: { href: "/contact", label: "Start a brief →" },
  approachSecondary: { href: "/experiences", label: "Or view real days" },
  closingStamp: "Work with us",
  closingTitleLead: "Ready to shape a day",
  closingTitlePunch: "with your team?",
  closingLede:
    "Tell us your group size and goals. We'll shape a team experience that feels this alive.",
  closingPhotoStamp: "Your team could be next",
  closingPrimary: { href: "/contact", label: "Start a brief →" },
  closingSecondary: { href: "/services", label: "See our services →" },
} as const;

export const experiencesPage = {
  brandLabel: "Umodzi Impact",
  stamp: "Field stories",
  photoStamp: "Stories from the days",
  metaLabel: "Cleared to share",
  title: "Experiences",
  headlineLead: "Real teams.",
  headlinePunch: "Real days.",
  lede: "Programmes we can share, starting with Lessons in Conservation in Liwonde.",
  heroPrimary: { href: "#programmes", label: "See programmes →" },
  heroSecondary: { href: "/gallery", label: "See the gallery →" },
  programmesStamp: "From the field",
  programmesTitleLead: "Days we",
  programmesTitlePunch: "can show.",
  programmesLede: "Published with the client's permission.",
  caseStamp: "Programme snapshot",
  focusLabel: "Focus Areas",
  emptyStamp: "Coming soon",
  emptyTitleLead: "More stories are",
  emptyTitlePunch: "on the way.",
  emptyLede:
    "We only publish client experiences with permission. Until then, browse the gallery or packages.",
  themesLabel: "What we design around",
  bridgeGallery: "Browse the gallery →",
  bridgePackages: "Explore packages →",
  closingStamp: "Your turn",
  closingTitleLead: "Ready for a day",
  closingTitlePunch: "like this?",
  closingLede:
    "Tell us your group size and goals. We'll design a day that fits you.",
  closingPrimary: { href: "/contact", label: "Start a brief →" },
  closingSecondary: { href: "/packages", label: "Explore packages →" },
  closingPhotoStamp: "Bring your team",
} as const;

export const servicesPage = {
  brandLabel: "Umodzi Impact",
  stamp: "What we deliver",
  photoStamp: "Built for real teams",
  title: "Services",
  headlineLead: "We'll shape the day",
  headlinePunch: "with you.",
  lede: "We design and coordinate meaningful team experiences that strengthen relationships, collaboration, leadership, and lasting impact.",
  heroPrimary: { href: "#offerings", label: "See what we offer →" },
  heroSecondary: { href: "/contact", label: "Contact us →" },
  pathwayStamp: "How we help",
  pathwayTitle: "Three areas. One conversation.",
  pathwayTitleLead: "Three areas.",
  pathwayTitlePunch: "One conversation.",
  pathwayLede:
    "Design and facilitation, logistics, and brand and capture. We recommend what fits after we talk.",
  bridgeStamp: "Ready-made?",
  bridgeTitle: "Prefer a clear sequence?",
  bridgeLede:
    "Packages bundle support into set depths, from a short session to a leadership retreat.",
  bridgeAction: "Explore packages →",
  closingStamp: "Let's talk",
  closingTitleLead: "Tell us what your team",
  closingTitlePunch: "needs.",
  closingLede:
    "We'll shape a clear next step together, from a full retreat to the support that fits your brief.",
  closingPhotoStamp: "Your programme starts here",
  closingPrimary: { href: "/contact", label: "Contact us →" },
  closingSecondary: { href: "/packages", label: "See packages →" },
} as const;

export const packagesPage = {
  brandLabel: "Umodzi Impact",
  stamp: "Pick your depth",
  photoStamp: "Four depths",
  title: "Packages",
  headlineLead: "From a short session",
  headlinePunch: "to a full retreat.",
  lede: "Choose how deep the day goes, from a short session to a full leadership retreat.",
  heroPrimary: { href: "#pathway", label: "Explore packages →" },
  heroSecondary: { href: "/contact", label: "Contact us →" },
  pathwayStamp: "Pick your depth",
  pathwayTitle: "Choose how deep you go.",
  pathwayTitleLead: "Choose how",
  pathwayTitlePunch: "deep you go.",
  pathwayLede:
    "Each step builds on the last. Start where your team is, or go all the way to leadership.",
  closingStamp: "Not sure yet?",
  closingTitleLead: "Tell us about your team.",
  closingTitlePunch: "We'll help you choose.",
  closingLede:
    "Share group size, goals, and the energy you want. That is enough for us to recommend a step.",
  closingPhotoStamp: "Your team could be next",
  closingPrimary: { href: "/contact", label: "Start a brief →" },
  closingSecondary: { href: "/experiences", label: "Or view real days" },
} as const;

export const contactPage = {
  title: "Contact",
  brandLabel: "Umodzi Impact",
  stamp: "Let's connect",
  photoStamp: "Good teams. Great stories.",
  headlineLead: "Your team.",
  headlinePunch: "Our next day together.",
  lede: "Tell us what you're planning. We'll help turn it into an experience your team will remember.",
  heroPrimary: { href: "#mission-brief", label: "Fill the brief →" },
  heroSecondary: { href: "#contact-channels", label: "Or reach us directly" },
  briefStamp: "Mission brief",
  briefTitle: "Tell us about your team.",
  briefLede: "A few field notes are enough. We'll shape the rest together.",
  nameLabel: "Name",
  orgLabel: "Organisation",
  orgHint: "Optional",
  sizeLabel: "Group size",
  sizePlaceholder: "e.g. 18",
  vibeLabel: "Focus",
  vibeHint: "Pick what fits. This is not a booking.",
  goalLabel: "What should the day unlock?",
  goalPlaceholder: "Better teamwork, stronger trust, a leadership reset…",
  emailLabel: "Email",
  phoneLabel: "WhatsApp / phone",
  contactHint: "At least one contact method.",
  submitLabel: "Let's make it happen →",
  submitBusyLabel: "Opening your email…",
  submitReassurance: "No pressure. Just the start.",
  successStamp: "Mission received",
  successTitle: "Mission received!",
  successBody:
    "Thanks for reaching out to Umodzi Impact. Your team's next experience might start here.",
  successFollowUp: "We'll be in touch using the contact details you provided.",
  successWithEmail:
    "Your email app should open with the brief ready. Hit send when it looks good.",
  successWithoutEmail:
    "Copy the brief below and share it with us when you have a channel.",
  copyLabel: "Copy brief",
  copiedLabel: "Copied",
  resetLabel: "Write another",
  channelsStamp: "Prefer the direct approach?",
  channelsTitle: "Not a form person? No problem.",
  channelsLede: "Pick your preferred way to reach us.",
  closingStamp: "Still curious?",
  closingTitleLead: "Good things happen when teams",
  closingTitlePunch: "connect.",
  closingLede: "Still browsing? View the days we've already built.",
  closingPhotoStamp: "Real days. Real teams.",
  closingPrimary: { href: "/experiences", label: "Explore experiences →" },
  closingSecondary: { href: "/services", label: "Or view services" },
  errors: {
    name: "Add your name so we know who to reply to.",
    size: "Tell us roughly how many people are coming.",
    vibes: "Pick at least one focus so we know the energy you want.",
    goal: "A short goal helps us shape the day.",
    contact: "Add an email or a WhatsApp/phone number.",
    submit: "Something went wrong. Try again, or copy the brief below.",
  },
  vibes: [
    {
      id: "connect",
      label: "Connect",
      blurb: "Break the ice. Build trust.",
    },
    {
      id: "collaborate",
      label: "Collaborate",
      blurb: "Solve challenges. Work better together.",
    },
    {
      id: "transform",
      label: "Transform",
      blurb: "Think bigger. Make real change.",
    },
    {
      id: "unsure",
      label: "Not sure yet",
      blurb: "Help us figure it out.",
    },
  ],
} as const;

export const audiences = [
  "Organisations",
  "Companies",
  "NGOs",
  "Schools",
  "Youth groups",
  "Faith communities",
  "Leadership teams",
  "Other groups",
] as const;

/**
 * Facts that are still missing. Keep them here until they are confirmed.
 * Do not publish invented contact details, prices, testimonials, or case studies.
 */
export const pendingContent = {
  tradingName:
    "The project brief uses “Umodzi Impact Hub”. The supplied logo wordmark reads “Umodzi Impact”.",
  contactDetails: "Email, phone, and address are not confirmed.",
  socialProfiles:
    "The branding guideline shows Facebook, TikTok, and LinkedIn icons. Profile URLs are not confirmed.",
  prices: "Package prices are stored in data/packages.ts and are not approved for publication.",
  testimonials: "Client testimonials are not confirmed.",
  caseStudies: "Case studies are not confirmed.",
  serviceDescriptions:
    "Service bullets are high-level summaries for browsing. Detailed scopes still need client confirmation.",
} as const;

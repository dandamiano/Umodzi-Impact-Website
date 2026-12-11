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
  metaLabel: "Based in Malawi",
  photoStamp: "In the moment",
  headlineLead: "Gather your team.",
  headlinePunch: "We'll spark the day.",
  lede: "We bring people together through experiences that spark connection, build stronger teams, and create lasting memories.",
  heroPrimary: { href: "/contact", label: "Plan your day →" },
  heroSecondary: { href: "/about", label: "Who we are" },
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
  brandLabel: "Umodzi Impact",
  stamp: "Field notes",
  photoStamp: "From the days",
  metaLabel: "Across Malawi",
  title: "Gallery",
  headlineLead: "Good times.",
  headlinePunch: "Stronger connections.",
  lede: "Circles, challenges, and quiet pauses from experiences across Malawi.",
  heroPrimary: { href: "#gallery-spotlight", label: "Browse moments →" },
  heroSecondary: { href: "/contact", label: "Plan your day →" },
  spotlightStamp: "Top picks",
  spotlightTitleLead: "Moments worth",
  spotlightTitlePunch: "naming.",
  spotlightLede: "The ones that stuck after the day ended.",
  wallStamp: "Keep flipping",
  wallTitleLead: "More from",
  wallTitlePunch: "the field.",
  wallLede: "Three pages of fresh moments — no repeats from the picks above.",
  wallPrev: "Back a page",
  wallNext: "Next page",
  wallPageOf: "Page",
  closingStamp: "Your turn",
  closingTitleLead: "Bring this energy",
  closingTitlePunch: "to your team.",
  closingLede:
    "Tell us your group size and goals. We'll design a day that fits you.",
  closingPrimary: { href: "/contact", label: "Start a brief →" },
  closingSecondary: { href: "/experiences", label: "See experiences →" },
  closingPhotoStamp: "Bring your team",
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
  stamp: "Let's connect",
  metaLabel: "Quick brief",
  photoStamp: "Good teams. Great stories.",
  headlineLead: "Plan the day.",
  headlinePunch: "We'll shape it with you.",
  lede: "A short brief. We reply with ideas that fit your team.",
  heroPrimary: { href: "#mission-brief", label: "Start the brief →" },
  heroSecondary: { href: "#contact-channels", label: "Prefer to talk?" },
  briefStamp: "Your Brief",
  briefMeta: "About 2 minutes",
  briefTitleLead: "Build your",
  briefTitlePunch: "brief.",
  briefLede: "Tell a few details. We'll shape the day from there.",
  briefPhotoStamp: "Planning together",
  nameLabel: "Name",
  orgLabel: "Organisation",
  orgHint: "Optional",
  sizeLabel: "Group size",
  sizePlaceholder: "e.g. 18",
  vibeLabel: "Focus",
  vibeHint: "Pick what fits.",
  goalLabel: "What should the day unlock?",
  goalPlaceholder: "Better teamwork, stronger trust, a leadership reset…",
  emailLabel: "Email",
  phoneLabel: "WhatsApp / phone",
  reachLabel: "How can we Reach you",
  contactHint: "Email or WhatsApp",
  escapeHint: "Rather talk now?",
  submitLabel: "Send the brief →",
  submitBusyLabel: "Opening your email…",
  submitReassurance: "Opens your email app with the brief ready. No account needed.",
  successStamp: "Brief ready",
  successTitle: "Nice — brief locked in.",
  successBody:
    "Hit send in your email app if it opened. Or copy the brief below and share it any way you like.",
  successFollowUp: "We'll reply with ideas that fit your group.",
  successWithEmail: "Your email app should open with everything filled in.",
  successWithoutEmail:
    "Copy the brief below and share it with us when you have a channel.",
  copyLabel: "Copy brief",
  copiedLabel: "Copied",
  resetLabel: "Write another",
  channelsStamp: "Direct line",
  channelsMeta: "Call · email · social",
  channelsTitleLead: "Prefer to",
  channelsTitlePunch: "talk?",
  channelsPhoneLabel: "Call",
  channelsEmailLabel: "Email",
  closingStamp: "Need a spark?",
  closingMeta: "Optional",
  closingTitleLead: "Peek real days",
  closingTitlePunch: "we've already run.",
  closingLede: "Then come back and finish the brief — or start one fresh.",
  closingPhotoStamp: "Real days. Real teams.",
  closingPrimary: { href: "/gallery", label: "Peek the gallery →" },
  closingSecondary: { href: "#mission-brief", label: "Back to the brief" },
  errors: {
    name: "Name is required.",
    size: "Group size is required.",
    vibes: "Pick a focus.",
    goal: "Add a short goal.",
    contact: "Add email or WhatsApp.",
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

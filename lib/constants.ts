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
  exploreStamp: "Explore",
  contactStamp: "Get in touch",
  whatsappLabel: "WhatsApp",
  backToTop: "Back to top ↑",
  valuesStamp: "We stand for",
  valuesAction: { href: "/about#values", label: "What guides us →" },
  valueHighlights: ["Good vibes", "Integrity", "Intentionality"] as const,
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
  secondary: { href: "/contact", label: "Or plan your day" },
} as const;

export const homePage = {
  brandLabel: "Umodzi Impact",
  stamp: "Team building · Malawi",
  /** Hero scrapbook tag — brand lives in the top bar, not repeated here. */
  heroTags: ["Team building · Malawi"] as const,
  photoStamp: "In the moment",
  headlineLead: "Gather your team.",
  headlinePunch: "We'll spark the day.",
  lede: "We bring people together through experiences that spark connection, build stronger teams, and create lasting memories.",
  heroPrimary: { href: "/contact", label: "Plan your day" },
  heroSecondary: { href: "/gallery", label: "See past experiences" },
  audienceStamp: "Who we serve",
  audienceTitleLead: "Bring your people.",
  audienceTitlePunch: "We'll bring the energy.",
  audienceLede:
    "From boardrooms to classrooms, faith groups to families, we design every experience around who's in the room.",
  audienceTitle: "Bring your people.",
  audiencePhotoStamp: "Every group welcome",
  audienceMore: "Don't see your group?",
  audienceMoreAction: { href: "/contact#mission-brief", label: "Tell us who's coming →" },
  packagesStamp: "Our packages",
  packagesTitleLead: "From a short session",
  packagesTitlePunch: "to a full retreat.",
  packagesLede:
    "Four packages that build on each other, from a two-hour session to an executive retreat.",
  packagesAction: "Compare packages →",
  packagesCardAction: "See what's included →",
  packagesHelp: "Not sure which fits?",
  packagesHelpAction: {
    href: "/contact#mission-brief",
    label: "Tell us your goal and we'll recommend one →",
  },
  photographsStamp: "From the field",
  photographsTitleLead: "This is what",
  photographsTitlePunch: "a day looks like.",
  photographsLede:
    "Circles, challenges, and quiet pauses from experiences across Malawi.",
  photographsAction: "See the full gallery →",
  photographsPause: "Pause photos",
  photographsPlay: "Play photos",
  photographsPrev: "Previous photo",
  photographsNext: "Next photo",
  servicesStamp: "Our services",
  servicesTitle: "Everything the day needs.",
  servicesLede:
    "Facilitation, logistics and event capture. Choose one service, or let us run the whole day.",
  servicesAction: "Explore our services →",
  approachAction: { href: "/about", label: "How we work →" },
  closingStamp: "Your turn",
  closingTitleLead: "You bring the team.",
  closingTitlePunch: "We'll handle the rest.",
  closingLede: "Tell us who's coming and what you need. We'll reply with a plan.",
  closingPhotoStamp: "Next up: you",
  closingPrimary: { href: "/contact", label: "Plan your day →" },
  closingWhatsApp: "Or WhatsApp us →",
  closingCall: "Or call",
  closingSignoff: "Umodzi Impact team",
  proofAction: { href: "/experiences", label: "Read the story →" },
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
  lede: "A Malawi-based team-building partner helping organisations connect, collaborate, and grow outdoors and on purpose.",
  heroPrimary: { href: "#mission-heading", label: "See our purpose →" },
  heroSecondary: { href: "/contact", label: "Or plan your day" },
  purposeStamp: "Purpose and ambition",
  purposeTitle: "Why we show up.",
  purposeLede: "Clear commitments, kept short so the work stays front and centre.",
  missionStamp: "Mission",
  visionStamp: "Vision",
  valuesStamp: "Our values",
  valuesTitle: "What guides us.",
  valuesLede: "The habits behind every session, from integrity to good energy.",
  approachStamp: "How we work",
  approachTitle: "More than games. Experiences with purpose.",
  approachLede:
    "Connection, collaboration, fun, reflection, and purposeful learning woven into every experience.",
  approachSecondary: "View real days →",
  closingStamp: "Work with us",
  closingTitleLead: "Ready to shape a day",
  closingTitlePunch: "with your team?",
  closingLede:
    "Tell us your group size and goals. We'll shape a team experience that feels this alive.",
  closingPhotoStamp: "Your team could be next",
  closingPrimary: { href: "/contact", label: "Plan your day →" },
  closingSecondary: { href: "/packages", label: "Or explore packages" },
} as const;

export const experiencesPage = {
  brandLabel: "Umodzi Impact",
  stamp: "Field stories",
  photoStamp: "Approved to share",
  title: "Experiences",
  headlineLead: "Real teams.",
  headlinePunch: "Real days.",
  lede: "Programmes we can share, starting with Lessons in Conservation in Liwonde.",
  heroPrimary: { href: "/contact", label: "Plan a day like this →" },
  heroSecondary: { href: "/gallery", label: "See the gallery" },
  caseStamp: "Case notes",
  emptyStamp: "Coming soon",
  emptyTitle: "More stories are on the way.",
  emptyLede:
    "We only publish client experiences with permission. Until then, browse the gallery or packages.",
  themesLabel: "What we design around",
  bridgeGallery: "Browse the gallery",
  bridgePackages: "Explore packages",
  closingStamp: "Your turn",
  closingTitleLead: "Ready for a day",
  closingTitlePunch: "like this?",
  closingLede: "Tell us your group size and goals. We'll shape the next chapter.",
  closingPrimary: { href: "/contact", label: "Plan your day →" },
  closingSecondary: { href: "/packages", label: "Or explore packages" },
  closingPhotoStamp: "Next up: your team",
} as const;

export const servicesPage = {
  brandLabel: "Umodzi Impact",
  stamp: "What we deliver",
  photoStamp: "Built for real teams",
  title: "Services",
  headlineLead: "Assemble the day.",
  headlinePunch: "Your way.",
  lede: "Facilitation, logistics, and capture. Mix the modules your programme needs.",
  heroPrimary: { href: "#pathways", label: "Browse pathways →" },
  heroSecondary: { href: "/contact", label: "Or plan your day" },
  pathwayStamp: "The toolkit",
  pathwayTitle: "Three pathways. Plenty of pieces.",
  pathwayLede:
    "Jump into design and facilitation, logistics, or brand and capture, or pull from all three.",
  bridgeStamp: "Ready-made?",
  bridgeTitle: "Prefer a clear sequence?",
  bridgeLede:
    "Packages combine these services into a pathway, from a short session to a leadership retreat.",
  bridgeAction: "Explore packages →",
  closingStamp: "Let's build it",
  closingTitleLead: "Tell us which pieces",
  closingTitlePunch: "you need.",
  closingLede:
    "We'll shape a clear next step: a full retreat, or just the modules that matter.",
  closingPhotoStamp: "Your programme starts here",
  closingPrimary: { href: "/contact", label: "Plan your day →" },
  closingSecondary: { href: "/packages", label: "Or view packages" },
} as const;

export const packagesPage = {
  brandLabel: "Umodzi Impact",
  stamp: "Pick your depth",
  photoStamp: "Four steps. One pathway.",
  title: "Packages",
  headlineLead: "From a short session",
  headlinePunch: "to a full retreat.",
  lede: "Four experiences on one pathway, from a quick connect to a customised leadership day.",
  heroPrimary: { href: "#pathway", label: "See the pathway →" },
  heroSecondary: { href: "/contact", label: "Or plan your day" },
  pathwayStamp: "The trail",
  pathwayTitle: "Choose how deep you go.",
  pathwayLede:
    "Each step builds on the last. Jump in where your team is, or climb the whole trail.",
  closingStamp: "Not sure yet?",
  closingTitleLead: "Tell us about your team.",
  closingTitlePunch: "We'll help you choose.",
  closingLede:
    "Share group size, goals, and the energy you want. That is enough for us to recommend a step.",
  closingPhotoStamp: "Your team could be next",
  closingPrimary: { href: "/contact", label: "Plan your day →" },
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
  groupLabel: "Planning for",
  groupClear: "Change",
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

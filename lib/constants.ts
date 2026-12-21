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

/** Direct line under every postcard closing: WhatsApp when set, otherwise a call link. */
export const closingContactLabels = {
  whatsApp: "Or WhatsApp us →",
  call: "Or call",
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
  stamp: "About us",
  photoStamp: "Teammates in the making",
  title: "About",
  headlineLead: "We're the people",
  headlinePunch: "who turn colleagues into teammates.",
  lede: "A Malawi-based team-building partner. We design days that get people talking, laughing and working better together.",
  heroPrimary: { href: "#how-we-work-heading", label: "How we work →" },
  heroSecondary: { href: "/contact", label: "Or plan your day" },
  storyStamp: "Our story",
  storyTitleLead: "Umodzi means",
  storyTitlePunch: "unity.",
  storyLede:
    "In Chichewa, umodzi means oneness: people pulling in the same direction. That's the whole idea behind every day we run.",
  storyDefinition: "unity; oneness; being one",
  storyPlaceholder:
    "Placeholder: 3–4 sentences on how Umodzi Impact started, who started it, and why.",
  approachStamp: "How we work",
  approachTitleLead: "Five ideas.",
  approachTitlePunch: "One great day.",
  approachLede: "The same five ideas, shaped around your group.",
  approachAction: { href: "/experiences", label: "See it in a real day →" },
  approachPrev: "Previous step",
  approachNext: "Next step",
  approachPause: "Pause",
  approachPlay: "Play",
  approachGoTo: "Go to step",
  teamStamp: "The team",
  teamTitleLead: "The people",
  teamTitlePunch: "behind Umodzi Impact.",
  teamLedeLead:
    "Every session is shaped by people who care deeply about connection,",
  teamLedeRest: "trust, collaboration, and growth.",
  teamAside: "One voice at a time",
  teamPrev: "Previous team member",
  teamNext: "Next team member",
  teamPause: "Pause",
  teamPlay: "Play",
  teamGoTo: "Show team member",
  valuesStamp: "Our values",
  valuesTitleLead: "How we show up.",
  valuesTitlePunch: "Every time.",
  valuesLede: "Seven promises behind every day we run.",
  valuesPrev: "Previous value",
  valuesNext: "Next value",
  valuesGoTo: "Go to value",
  purposeStamp: "Mission and vision",
  purposeTitleLead: "Today's work.",
  purposeTitlePunch: "Tomorrow's Malawi.",
  missionLabel: "Our mission",
  missionPunch: "Better teams, one day at a time.",
  visionLabel: "Our vision",
  visionPunch: "Strong teams, changing Malawi.",
  closingStamp: "Your turn",
  closingTitleLead: "Now you know us.",
  closingTitlePunch: "Let's meet your team.",
  closingLede:
    "Tell us who's coming and what you'd like them to leave with. We'll reply with a plan.",
  closingSignoff: "Umodzi Impact team",
  closingPhotoStamp: "Next up: you",
  closingPrimary: { href: "/contact", label: "Plan your day →" },
} as const;

export const experiencesPage = {
  brandLabel: "Umodzi Impact",
  stamp: "Field stories",
  photoStamp: "Caught in the moment",
  title: "Experiences",
  description:
    "Real team days from Umodzi Impact, starting with Lessons in Conservation in Liwonde National Park.",
  headlineLead: "Real teams.",
  headlinePunch: "Real days.",
  lede: "Team days we've run, shared with our clients' permission. First up: Lessons in Conservation.",
  heroPrimary: { href: "#stories", label: "Read the story →" },
  heroPrimaryEmpty: { href: "#stories", label: "See what's coming →" },
  heroSecondary: { href: "/contact", label: "Or plan your day" },
  storiesStamp: "Latest story",
  storiesLabel: "Published experiences",
  caseThemesLabel: "Focus areas",
  proofCaption: "would recommend us",
  proofRatedLabel: "rated it Good or Excellent",
  emptyStamp: "Coming soon",
  emptyTitle: "More stories are on the way.",
  emptyLede:
    "We only publish client experiences with permission. Until then, browse the gallery or packages.",
  themesLabel: "What we design around",
  bridgeGallery: "Browse the gallery",
  bridgePackages: "Explore packages",
  closingStamp: "Inspired?",
  closingTitleLead: "Ready for days",
  closingTitlePunch: "like these?",
  closingLede:
    "Tell us your group size and goals. We'll shape the experience around your team.",
  closingSignoff: "Umodzi Impact team",
  closingPhotoStamp: "Next up: your team",
  closingPrimary: { href: "/contact", label: "Plan your day →" },
} as const;

export const servicesPage = {
  brandLabel: "Umodzi Impact",
  stamp: "What we deliver",
  photoStamp: "We run it. You live it.",
  title: "Services",
  description:
    "Facilitation, logistics and photography for team days in Malawi. Pick one service, or let us look after the whole day.",
  headlineLead: "The whole day,",
  headlinePunch: "taken care of.",
  lede: "Activities, venue, transport, food and photos. Pick one service, or let us look after everything.",
  heroPrimary: { href: "#what-we-do", label: "See what we do →" },
  heroSecondary: { href: "/contact", label: "Or plan your day" },
  listStamp: "What we do",
  listTitleLead: "Three ways",
  listTitlePunch: "we can help.",
  listLede: "Run the day, handle the logistics, capture the memories. Pick one, or all three.",
  listNavLabel: "Service areas",
  packagesHint: "Rather have it bundled?",
  packagesHintAction: "See our packages →",
  askLabel: "Ask about",
  closingStamp: "Let's build it",
  closingTitleLead: "Tell us what you need.",
  closingTitlePunch: "We'll do the rest.",
  closingLede:
    "One service or the whole day: share what you have in mind and we'll reply with a plan.",
  closingSignoff: "Umodzi Impact team",
  closingPhotoStamp: "Your day starts here",
  closingPrimary: { href: "/contact", label: "Plan your day →" },
} as const;

export const packagesPage = {
  brandLabel: "Umodzi Impact",
  stamp: "Pick your step",
  photoStamp: "Four steps. One team.",
  title: "Packages",
  description:
    "Connect, Collaborate, Transform and the Executive Leadership Forum: four team experiences, from a two-hour session to a two-day leadership retreat.",
  headlineLead: "From two hours",
  headlinePunch: "to two days.",
  lede: "Four team experiences, each building on the last. Start with a quick connect or go all the way to a leadership retreat.",
  heroPrimary: { href: "#pathway", label: "See the four steps →" },
  heroSecondary: { href: "/contact", label: "Or plan your day" },
  pathwayStamp: "Step by step",
  pathwayTitleLead: "How far",
  pathwayTitlePunch: "do you want to go?",
  pathwayLede:
    "Start where your team is today. Come back for the next step when you're ready.",
  idealForLabel: "Ideal for",
  closingStamp: "Not sure yet?",
  closingTitleLead: "Tell us about your team.",
  closingTitlePunch: "We'll help you choose.",
  closingLede:
    "Share your group size, goals and the energy you want. That's enough for us to recommend a step.",
  closingSignoff: "Umodzi Impact team",
  closingPhotoStamp: "Your team could be next",
  closingPrimary: { href: "/contact", label: "Plan your day →" },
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
  serviceLabel: "Asking about",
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

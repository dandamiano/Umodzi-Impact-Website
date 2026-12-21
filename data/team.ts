export type TeamMember = {
  id: string;
  name: string;
  role: string;
  /** What they bring to a day, in their own words. */
  statement: string;
  /** One short line they live by. */
  quote: string;
  /** Portrait from the gallery, e.g. "/photos/IMG_9748.jpg". */
  photo: string;
};

/** People shown one at a time on About › The crew. */
export const team: readonly TeamMember[] = [
  {
    id: "lead-facilitator",
    name: "Lead facilitator",
    role: "Programme design and facilitation",
    statement:
      "I show up to create spaces where teams listen better, communicate clearly, and turn shared goals into practical action.",
    quote: "Strong teams are built in small moments of trust.",
    photo: "/photos/IMG_9748.jpg",
  },
  {
    id: "culture-coach",
    name: "Culture coach",
    role: "Reflection and team dynamics",
    statement:
      "I help groups slow down, notice what is working, and build habits that keep collaboration strong after the session ends.",
    quote: "Connection is the work, not a side activity.",
    photo: "/photos/IMG_9750.jpg",
  },
  {
    id: "field-coordinator",
    name: "Field coordinator",
    role: "Session flow and participant support",
    statement:
      "I focus on the participant experience so every activity feels welcoming, energising, and tailored to the people in the room.",
    quote: "People do their best work when they feel seen.",
    photo: "/photos/IMG_9751.jpg",
  },
];

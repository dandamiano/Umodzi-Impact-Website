export type ApproachStep = {
  id: string;
  /** The idea behind this part of the day. */
  name: string;
  /** The moment in the day where it happens. */
  moment: string;
  summary: string;
  /** Photo src from data/gallery.ts. */
  photo: string;
};

/**
 * How we work (About): the five ideas behind every session, each paired with
 * the moment of the day where it happens. Not company values.
 */
export const approachSteps: readonly ApproachStep[] = [
  {
    id: "connection",
    name: "Connection",
    moment: "Warm up",
    summary: "Names, laughs and quick games, so everyone feels safe to show up.",
    photo: "/photos/IMG_9783.jpg",
  },
  {
    id: "collaboration",
    name: "Collaboration",
    moment: "Take on the challenge",
    summary: "Hands-on tasks the group can only solve by planning and talking together.",
    photo: "/photos/IMG_2545.jpg",
  },
  {
    id: "fun",
    name: "Fun",
    moment: "Trust games",
    summary: "Guide and be guided. The energy stays high, so the lessons stick.",
    photo: "/photos/IMG_9496.jpg",
  },
  {
    id: "reflection",
    name: "Reflection",
    moment: "Pause in a circle",
    summary: "A facilitated talk on what worked, what was hard, and why.",
    photo: "/photos/IMG_9666.jpg",
  },
  {
    id: "purposeful-learning",
    name: "Learning",
    moment: "Leave with takeaways",
    summary: "Clear lessons on trust and leadership to take back to work.",
    photo: "/photos/IMG_9645.jpg",
  },
] as const;

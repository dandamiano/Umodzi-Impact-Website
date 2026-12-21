export type ApproachPillar = {
  id: string;
  name: string;
  summary: string;
};

/** Five method ideas from the homepage approach lede — not company values. */
export const approachPillars: readonly ApproachPillar[] = [
  {
    id: "connection",
    name: "Connection",
    summary: "Names, laughs and quick games, so everyone feels safe to show up.",
  },
  {
    id: "collaboration",
    name: "Collaboration",
    summary: "Hands-on tasks the group can only solve by planning and talking together.",
  },
  {
    id: "fun",
    name: "Fun",
    summary: "Guide and be guided. The energy stays high, so the lessons stick.",
  },
  {
    id: "reflection",
    name: "Reflection",
    summary: "A facilitated talk on what worked, what was hard, and why.",
  },
  {
    id: "purposeful-learning",
    name: "Learning",
    summary: "Clear lessons on trust and leadership to take back to work.",
  },
] as const;

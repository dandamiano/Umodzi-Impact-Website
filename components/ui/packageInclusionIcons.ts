import {
  Activity,
  Award,
  Briefcase,
  Camera,
  Check,
  Compass,
  FileText,
  Flag,
  Handshake,
  Lightbulb,
  ListChecks,
  type LucideIcon,
  MessagesSquare,
  Mic,
  Mountain,
  Presentation,
  Puzzle,
  Route,
  Snowflake,
  Target,
  Trophy,
  Users,
} from "lucide-react";

/**
 * One icon per package inclusion, matched on its text (case-insensitive).
 * Anything not listed falls back to a plain tick, so new inclusions in
 * data/packages.ts still render without an entry here.
 */
const inclusionIcons: Record<string, LucideIcon> = {
  icebreakers: Snowflake,
  "communication activities": MessagesSquare,
  "team challenges": Mountain,
  "guided reflection": Lightbulb,
  "problem-solving": Puzzle,
  leadership: Flag,
  "conflict resolution": Handshake,
  "goal alignment": Target,
  facilitation: Users,
  certificates: Award,
  "customised leadership simulations": Route,
  "strategy workshops": Presentation,
  "action planning": ListChecks,
  "selected photography": Camera,
  awards: Trophy,
  "a final report": FileText,
  "leadership coaches or speakers": Mic,
  "executive strategy sessions": Briefcase,
  "team dynamics assessment": Activity,
  "outdoor activities": Compass,
};

export function inclusionIcon(label: string): LucideIcon {
  return inclusionIcons[label.trim().toLowerCase()] ?? Check;
}

export type AudienceId =
  | "organisations"
  | "institutions"
  | "youth"
  | "faith"
  | "families";

export type AudienceItem = {
  /** Stable id, also used as `?group=` on the contact page. */
  id: AudienceId;
  label: string;
};

export const audienceItems: readonly AudienceItem[] = [
  { id: "organisations", label: "Companies & NGOs" },
  { id: "institutions", label: "Schools & institutions" },
  { id: "youth", label: "Youth & student groups" },
  { id: "faith", label: "Churches & faith groups" },
  { id: "families", label: "Families & reunions" },
] as const;

/** Contact link that pre-notes the group on the brief form. */
export function audienceContactHref(id: AudienceId): string {
  return `/contact?group=${id}#mission-brief`;
}

export function findAudience(id: string | null): AudienceItem | undefined {
  return audienceItems.find((item) => item.id === id);
}

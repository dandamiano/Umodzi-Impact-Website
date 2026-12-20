import { BadgeCheck } from "lucide-react";
import { featuredProof } from "@/data/experiences";
import { cn } from "@/lib/utils";

type ProofNoteProps = {
  label?: string;
  className?: string;
};

/**
 * A single line of real proof from a published experience.
 * Deliberately one line, not a stat strip. Renders nothing without approved data.
 */
export function ProofNote({ label = "Recent experience", className }: ProofNoteProps) {
  if (!featuredProof) return null;

  const { client, place, participants, result } = featuredProof;

  return (
    <p
      className={cn(
        "flex max-w-xl items-start gap-2.5 border-t border-dashed border-brand-navy/20 pt-4 text-sm leading-relaxed text-brand-navy/75",
        className,
      )}
    >
      <BadgeCheck
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0 text-brand-green"
        strokeWidth={2.25}
      />
      <span>
        <span className="font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-teal uppercase">
          {label}
        </span>
        <span aria-hidden="true" className="mx-2 text-brand-orange">
          ·
        </span>
        <span className="font-medium text-brand-navy">{client}</span>, {place},{" "}
        {participants}. <span className="font-medium text-brand-navy">{result}.</span>
      </span>
    </p>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { aboutTeamHighlights } from "@/data/gallery";
import { aboutPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { TeamHighlight } from "@/types/content";

export function AboutTeamShowcase() {
  const members = aboutTeamHighlights;
  const [selected, setSelected] = useState<TeamHighlight | null>(null);

  if (members.length === 0) return null;

  return (
    <section
      id="team"
      aria-labelledby="about-team-heading"
      className="relative isolate overflow-x-clip bg-paper py-12 sm:py-14 lg:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,color-mix(in_srgb,var(--color-brand-orange)_12%,transparent),transparent_44%),radial-gradient(ellipse_at_90%_100%,color-mix(in_srgb,var(--color-brand-teal)_10%,transparent),transparent_48%)]" />
      </div>

      <Container className="relative">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {aboutPage.teamStamp}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-brand-navy/10 sm:block"
          />
        </div>

        <div className="overflow-hidden border border-brand-navy/12 bg-paper shadow-[4px_5px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
          <div className="relative border-b border-brand-navy/10 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-orange"
            />
            <h2
              id="about-team-heading"
              className="font-billboard text-[clamp(1.55rem,3.4vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]"
            >
              {aboutPage.teamTitle}
            </h2>
            <p className="relative mt-3 max-w-xl border-l-2 border-brand-orange/70 pl-3.5 font-serif text-lg leading-snug text-brand-navy/80 sm:mt-4 sm:pl-4 sm:text-xl">
              {aboutPage.teamLede}
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-mist)_50%,white),var(--color-paper))] px-4 py-6 sm:gap-x-6 sm:px-7 sm:py-8 lg:grid-cols-4 lg:px-8">
            {members.map((member) => (
              <li key={member.id} className="flex min-w-0 flex-col">
                <div className="gallery-polaroid border border-white/85 bg-paper p-1.5 shadow-[0_10px_22px_rgb(0_0_0/0.16)] sm:p-2">
                  <TeamPortrait
                    member={member}
                    sizes="(min-width: 1024px) 24vw, 46vw"
                    className="aspect-[4/5]"
                  />
                </div>

                <h3 className="mt-4 font-billboard text-lg font-extrabold tracking-[-0.02em] text-brand-navy uppercase leading-[1.1] sm:text-xl">
                  {member.name}
                </h3>
                <p className="mt-1.5 font-display text-sm leading-snug font-medium text-brand-teal">
                  {member.role}
                </p>
                <p className="mt-3 mb-5 border-l-2 border-brand-orange/70 pl-3 font-serif text-base leading-snug text-brand-navy/85 italic sm:text-lg">
                  “{member.quote}”
                </p>

                <Button
                  variant="secondary"
                  aria-haspopup="dialog"
                  aria-label={`${aboutPage.teamReadMore}: ${member.name}`}
                  onClick={() => setSelected(member)}
                  className="mt-auto self-start"
                >
                  {aboutPage.teamReadMore} →
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {selected ? (
        <TeamStoryDialog member={selected} onClose={() => setSelected(null)} />
      ) : null}
    </section>
  );
}

/** Portrait zoomed towards the face, so everyone appears at a similar size. */
function TeamPortrait({
  member,
  sizes,
  className,
  zoomClassName = "scale-[1.45]",
}: {
  member: TeamHighlight;
  sizes: string;
  className: string;
  zoomClassName?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-mist", className)}>
      <div
        className={cn("absolute inset-0", zoomClassName)}
        style={{ transformOrigin: member.focus, objectPosition: member.focus }}
      >
        <GalleryImage
          image={member.photo}
          sizes={sizes}
          className="size-full object-cover [object-position:inherit]"
        />
      </div>
    </div>
  );
}

/** Mounted only while open. The native dialog traps focus and restores it on close. */
function TeamStoryDialog({
  member,
  onClose,
}: {
  member: TeamHighlight;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="team-story-heading"
      onClose={onClose}
      onClick={(event) => {
        // A tap on the dark backdrop closes
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="lightbox-in fixed inset-0 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto overscroll-contain border border-brand-navy/12 bg-paper p-0 text-brand-navy backdrop:bg-[rgb(22_30_58/0.88)]"
    >
      <div className="grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <TeamPortrait
          member={member}
          sizes="(min-width: 768px) 22rem, 92vw"
          className="h-64 md:h-full"
          zoomClassName="md:scale-[1.45]"
        />

        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <h2
            id="team-story-heading"
            className="pr-12 font-billboard text-[clamp(1.55rem,3.4vw,2.2rem)] font-extrabold tracking-[-0.03em] uppercase leading-[1.05]"
          >
            {member.name}
          </h2>
          <p className="mt-2 font-display text-sm font-medium text-brand-teal sm:text-base">
            {member.role}
          </p>
          <p className="mt-5 border-l-2 border-brand-orange pl-4 font-serif text-xl leading-snug italic">
            “{member.quote}”
          </p>

          <h3 className="mt-6 font-display text-base font-semibold">
            {aboutPage.teamStoryTitle}
          </h3>
          <div className="mt-2 space-y-3 font-serif text-lg leading-snug text-brand-navy/85">
            {member.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ButtonLink href="/contact" className="mt-7">
            {aboutPage.teamStoryAction}
          </ButtonLink>
        </div>
      </div>

      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label={aboutPage.teamStoryClose}
        className="absolute top-3 right-3 inline-flex size-11 items-center justify-center border border-brand-navy/20 bg-paper font-display text-2xl leading-none text-brand-navy outline-offset-2 motion-safe:transition-colors hover:border-brand-orange hover:bg-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
      >
        ×
      </button>
    </dialog>
  );
}

"use client";

import { Container } from "@/components/ui/Container";
import { aboutPage } from "@/lib/constants";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";

type MissionVisionProps = {
  titleId: string;
  mission: string;
  vision: string;
};

/**
 * Navy band: "today" (mission) and "tomorrow" (vision) as two pinned cards.
 * Each card leads with a plain-words punchline; the official statement sits below it unchanged.
 */
export function MissionVision({ titleId, mission, vision }: MissionVisionProps) {
  const { ref, enhanced, visible } = useScrollReveal<HTMLElement>();

  const cards = [
    {
      id: "mission",
      label: aboutPage.missionLabel,
      punch: aboutPage.missionPunch,
      statement: mission,
      accent: "bg-brand-orange",
      labelTone: "text-brand-orange",
      tilt: "-rotate-1",
      tape: "left-[18%] -rotate-6",
      delay: "",
    },
    {
      id: "vision",
      label: aboutPage.visionLabel,
      punch: aboutPage.visionPunch,
      statement: vision,
      accent: "bg-brand-teal",
      labelTone: "text-brand-teal",
      tilt: "rotate-1",
      tape: "right-[18%] rotate-6",
      delay: "mission-vision-panel-delay",
    },
  ] as const;

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      className={cn(
        "mission-vision relative isolate overflow-x-clip bg-brand-navy py-14 text-white sm:py-16 lg:py-20",
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.09)_1px,transparent_1px)] bg-[size:18px_18px]" />
        <span className="absolute top-14 right-[10%] size-2.5 rotate-12 bg-brand-orange/80" />
        <span className="absolute bottom-16 left-[6%] hidden size-9 rounded-full border border-dashed border-white/20 sm:block" />
      </div>

      <Container className="relative">
        <header className="mission-vision-lead max-w-2xl">
          <span
            className="gallery-stamp mb-4 inline-block rotate-[-5deg] border border-brand-orange/80 px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase"
            aria-hidden="true"
          >
            {aboutPage.purposeStamp}
          </span>
          <h2
            id={titleId}
            className="scroll-mt-28 font-display text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
          >
            {aboutPage.purposeTitleLead}{" "}
            <span className="gallery-punch relative inline-block text-brand-orange">
              {aboutPage.purposeTitlePunch}
            </span>
          </h2>
        </header>

        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-8 lg:mt-12 lg:gap-12">
          {cards.map((card) => (
            <article
              key={card.id}
              aria-labelledby={`${card.id}-heading`}
              className={cn(
                "mission-vision-panel relative bg-paper p-6 text-brand-navy shadow-[0_24px_50px_rgb(0_0_0/0.28)] sm:p-8",
                card.delay,
                card.tilt,
              )}
            >
              <span
                aria-hidden="true"
                className={cn("gallery-tape absolute -top-1.5 z-10", card.tape)}
              />
              <span
                aria-hidden="true"
                className={cn("absolute inset-x-0 top-0 h-1", card.accent)}
              />

              <h3
                id={`${card.id}-heading`}
                className={cn(
                  "flex items-center gap-2 font-display text-xs font-semibold tracking-[0.16em] uppercase",
                  card.labelTone,
                )}
              >
                <span aria-hidden="true" className={cn("h-0.5 w-6", card.accent)} />
                {card.label}
              </h3>

              <p className="mt-4 font-display text-2xl leading-tight font-medium tracking-tight sm:text-[1.75rem]">
                {card.punch}
              </p>

              <span
                aria-hidden="true"
                className="mt-5 block h-px w-full border-t border-dashed border-brand-navy/20"
              />

              <p className="mt-5 font-serif text-lg leading-snug text-brand-navy/75 sm:text-xl">
                {card.statement}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

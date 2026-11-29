"use client";

import { Container } from "@/components/ui/Container";
import { aboutPage } from "@/lib/constants";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";

type MissionVisionProps = {
  missionId: string;
  visionId: string;
  mission: string;
  vision: string;
};

export function MissionVision({
  missionId,
  visionId,
  mission,
  vision,
}: MissionVisionProps) {
  const { ref, enhanced, visible } = useScrollReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px",
  });

  return (
    <section
      ref={ref}
      aria-labelledby={missionId}
      className={cn(
        "mission-vision relative z-0 isolate overflow-x-clip bg-mist py-12 sm:py-14 lg:py-16",
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,color-mix(in_srgb,var(--color-brand-orange)_14%,transparent),transparent_44%),radial-gradient(ellipse_at_92%_100%,color-mix(in_srgb,var(--color-brand-teal)_10%,transparent),transparent_48%)]" />
      </div>

      <Container className="relative">
        <div className="mission-vision-lead mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 border border-brand-navy/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-orange uppercase shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)] sm:text-[0.65rem]">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-brand-orange"
            />
            {aboutPage.purposeStamp}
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

            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
              <h2 className="font-billboard text-[clamp(1.55rem,3.4vw,2.55rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]">
                <span>{aboutPage.purposeTitleLead} </span>
                <span className="text-brand-orange">
                  {aboutPage.purposeTitlePunch}
                </span>
              </h2>
              <span className="pb-1 font-display text-[0.6rem] font-semibold tracking-[0.16em] text-brand-navy/45 uppercase sm:text-[0.65rem]">
                Mission & vision
              </span>
            </div>

            <p className="relative mt-3 max-w-xl border-l-2 border-brand-orange/70 pl-3.5 font-serif text-lg leading-snug text-brand-navy/80 sm:mt-4 sm:pl-4 sm:text-xl">
              {aboutPage.purposeLede}
            </p>
          </div>

          <div className="grid gap-4 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-mist)_55%,white),var(--color-paper))] p-4 sm:gap-5 sm:p-5 lg:grid-cols-2 lg:p-6">
            <article className="mission-vision-panel group relative overflow-hidden border border-brand-navy/12 bg-paper shadow-[3px_4px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-brand-orange"
              />
              <span
                aria-hidden="true"
                className="gallery-tape absolute -top-1 left-[18%] z-10 h-2.5 w-11 -rotate-6"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(145deg,color-mix(in_srgb,var(--color-brand-orange)_10%,transparent),transparent_42%)]"
              />
              <div className="relative px-5 py-5 sm:px-6 sm:py-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-2 rotate-45 bg-brand-orange"
                    />
                    <h3
                      id={missionId}
                      className="scroll-mt-28 font-display text-[0.95rem] font-semibold tracking-[0.16em] text-brand-orange uppercase sm:text-[1.05rem]"
                    >
                      Mission
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-billboard text-2xl font-extrabold leading-none tracking-[-0.04em] text-brand-orange/25"
                  >
                    01
                  </span>
                </div>

                <p className="mt-4 text-justify font-serif text-lg leading-snug text-brand-navy/88 sm:text-xl">
                  {mission}
                </p>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 border-t border-r border-brand-orange/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-brand-orange/70"
                />
              </div>
            </article>

            <article className="mission-vision-panel mission-vision-panel-delay group relative overflow-hidden border border-brand-navy/12 bg-paper shadow-[3px_4px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-brand-teal"
              />
              <span
                aria-hidden="true"
                className="gallery-tape absolute -top-1 right-[16%] z-10 h-2.5 w-11 rotate-[8deg]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(215deg,color-mix(in_srgb,var(--color-brand-teal)_12%,transparent),transparent_44%)]"
              />
              <div className="relative px-5 py-5 sm:px-6 sm:py-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-2 rotate-45 bg-brand-teal"
                    />
                    <h3
                      id={visionId}
                      className="scroll-mt-28 font-display text-[0.95rem] font-semibold tracking-[0.16em] text-brand-teal uppercase sm:text-[1.05rem]"
                    >
                      Vision
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-billboard text-2xl font-extrabold leading-none tracking-[-0.04em] text-brand-teal/25"
                  >
                    02
                  </span>
                </div>

                <p className="mt-4 text-justify font-serif text-lg leading-snug text-brand-navy/88 sm:text-xl">
                  {vision}
                </p>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 border-t border-r border-brand-teal/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-brand-teal/70"
                />
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}

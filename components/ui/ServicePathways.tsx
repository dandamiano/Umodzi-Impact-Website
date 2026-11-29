"use client";

import { GalleryImage } from "@/components/ui/GalleryImage";
import type { ServiceGroup } from "@/data/services";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { cn } from "@/lib/utils";

type ServicePathwaysProps = {
  groups: readonly ServiceGroup[];
};

export function ServicePathways({ groups }: ServicePathwaysProps) {
  return (
    <div className="divide-y divide-brand-navy/10">
      {groups.map((group, groupIndex) => (
        <ServicePathway
          key={group.id}
          group={group}
          groupIndex={groupIndex}
        />
      ))}
    </div>
  );
}

type ServicePathwayProps = {
  group: ServiceGroup;
  groupIndex: number;
};

function ServicePathway({ group, groupIndex }: ServicePathwayProps) {
  const { ref, enhanced, visible } = useScrollReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px",
  });

  return (
    <section
      ref={ref}
      id={group.id}
      aria-labelledby={`${group.id}-heading`}
      className={cn(
        "service-pathway scroll-mt-28 px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7",
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      <div className="service-pathway-lead mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="font-display text-[0.7rem] font-semibold tracking-[0.14em] text-brand-orange uppercase"
            >
              {String(groupIndex + 1).padStart(2, "0")}
            </span>
            <h3
              id={`${group.id}-heading`}
              className="font-display text-xl font-medium tracking-tight text-brand-navy sm:text-[1.35rem]"
            >
              {group.label}
            </h3>
          </div>
        </div>
        <p className="font-display text-[0.6rem] font-semibold tracking-[0.14em] text-brand-navy/40 uppercase">
          {group.items.length}{" "}
          {group.items.length === 1 ? "service" : "services"}
        </p>
      </div>

      <div className="grid items-start gap-5 sm:gap-6 lg:grid-cols-[minmax(12rem,0.72fr)_minmax(0,1.28fr)] lg:gap-8">
        {group.photo ? (
          <div className="service-pathway-image relative mx-auto w-full max-w-[17rem] sm:max-w-[18rem] lg:mx-0 lg:max-w-none">
            <div className="absolute inset-2 translate-x-1.5 translate-y-1.5 rotate-[2deg] bg-wash-teal/65" />
            <div className="relative overflow-hidden border border-brand-navy/12 bg-mist shadow-[3px_4px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 z-10 h-3.5 w-3.5 border-t border-l border-brand-orange/85"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-2 z-10 h-3.5 w-3.5 border-r border-b border-brand-orange/85"
              />
              <GalleryImage
                image={group.photo}
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 70vw"
                className="aspect-[4/3] h-auto w-full object-cover object-center"
              />
            </div>
          </div>
        ) : null}

        <ol className="service-pathway-list divide-y divide-brand-navy/10">
          {group.items.map((service, itemIndex) => {
            const statement = service.bullets?.[0];

            return (
              <li
                key={service.id}
                id={service.id}
                className="service-pathway-item scroll-mt-28 py-3.5 first:pt-0 last:pb-0 sm:py-4"
                style={{
                  ["--pathway-item-delay" as string]: `${80 + itemIndex * 45}ms`,
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 font-display text-[0.68rem] font-semibold tabular-nums tracking-[0.08em] text-brand-orange"
                  >
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-[0.95rem] font-semibold tracking-tight text-brand-navy sm:text-base">
                      {service.name}
                    </h4>
                    {statement ? (
                      <p className="mt-1.5 font-serif text-[0.92rem] leading-snug text-brand-navy/75 sm:text-[0.98rem]">
                        {statement}
                      </p>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

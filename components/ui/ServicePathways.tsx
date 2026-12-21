"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { serviceContactHref, type ServiceGroup } from "@/data/services";
import { cn } from "@/lib/utils";

type ServicePathwaysProps = {
  groups: readonly ServiceGroup[];
  /** Per-group link to the contact brief, e.g. "Ask about" + group label. */
  askLabel: string;
};

const groupWash = [
  "bg-wash-teal/70",
  "bg-wash-orange/75",
  "bg-wash-green/70",
] as const;

export function ServicePathways({ groups, askLabel }: ServicePathwaysProps) {
  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      {groups.map((group, groupIndex) => (
        <ServicePathway
          key={group.id}
          group={group}
          groupIndex={groupIndex}
          askLabel={askLabel}
        />
      ))}
    </div>
  );
}

type ServicePathwayProps = {
  group: ServiceGroup;
  groupIndex: number;
  askLabel: string;
};

function ServicePathway({ group, groupIndex, askLabel }: ServicePathwayProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [visible, setVisible] = useState(false);
  const reverse = groupIndex % 2 === 1;
  const askLink = (
    <Link
      href={serviceContactHref(group.id)}
      className="group/ask mt-6 inline-flex min-h-11 items-center gap-1.5 font-display text-sm font-medium text-brand-navy underline decoration-brand-orange/70 underline-offset-4 outline-offset-4 motion-safe:transition-colors hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal sm:text-base"
    >
      {askLabel} {group.label.toLowerCase()}
      <ArrowRight
        aria-hidden="true"
        className="size-4 motion-safe:transition-transform motion-safe:duration-300 group-hover/ask:translate-x-1"
      />
    </Link>
  );
  const wash = groupWash[groupIndex % groupWash.length];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    let frame = 0;
    const reveal = (enhance: boolean) => {
      frame = requestAnimationFrame(() => {
        if (enhance) {
          setEnhanced(true);
        }
        setVisible(true);
      });
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      reveal(false);
      return () => cancelAnimationFrame(frame);
    }

    const alreadyInView =
      section.getBoundingClientRect().top < window.innerHeight * 0.88;
    if (alreadyInView) {
      reveal(true);
      return () => cancelAnimationFrame(frame);
    }

    frame = requestAnimationFrame(() => setEnhanced(true));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(section);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      id={group.id}
      className={cn(
        "service-pathway relative scroll-mt-28 overflow-hidden p-5 sm:p-7 lg:p-8",
        wash,
        enhanced && "is-enhanced",
        visible && "is-visible",
      )}
    >
      <span
        className={cn(
          "gallery-tape absolute -top-1 z-20 h-2.5 w-12",
          reverse ? "right-[18%] rotate-[8deg]" : "left-[22%] -rotate-6",
        )}
        aria-hidden="true"
      />

      <div
        className={cn(
          "grid items-center gap-6 sm:gap-8 lg:gap-12 xl:gap-14",
          // The service list always gets the wide column, whichever side it sits on
          reverse
            ? "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)]"
            : "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]",
        )}
      >
        <div
          className={cn(
            "service-pathway-lead relative",
            reverse && "lg:order-2 lg:flex lg:flex-col lg:items-end lg:text-right",
          )}
        >
          <p className="font-display text-xs tabular-nums text-brand-navy/60">
            <span className="text-brand-navy">{group.items.length}</span>
            {group.items.length === 1 ? " service" : " services"}
          </p>

          <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-brand-navy sm:text-[1.85rem] sm:leading-tight">
            {group.label}
          </h2>

          {/* Phones: full card width, edge to edge. Tablets: full column. Desktop: polaroid size. */}
          {group.photo ? (
            <div className="service-pathway-image relative mt-5 -mx-5 sm:mx-0 sm:w-full lg:max-w-[24rem]">
              <div
                className={cn(
                  "relative",
                  reverse ? "sm:rotate-2" : "sm:-rotate-2",
                )}
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-3 bg-paper/80",
                    reverse
                      ? "-translate-x-2 translate-y-2 -rotate-3"
                      : "translate-x-2 translate-y-2 rotate-3",
                  )}
                />
                <div className="gallery-polaroid relative border border-brand-navy/10 bg-paper p-2 pb-5 shadow-[0_14px_28px_rgb(49_65_114/0.16)] sm:p-2.5 sm:pb-6">
                  <span
                    className={cn(
                      "gallery-tape absolute -top-1 z-10 scale-90",
                      reverse ? "right-3 rotate-6" : "left-3 -rotate-6",
                    )}
                  />
                  <div className="overflow-hidden bg-mist ring-1 ring-brand-navy/10">
                    <GalleryImage
                      image={group.photo}
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 85vw"
                      className="aspect-[3/2] h-auto w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Desktop: under the photo */}
          <div className="hidden lg:block">{askLink}</div>
        </div>

        <div
          className={cn(
            "service-pathway-list relative",
            reverse && "lg:order-1",
          )}
        >
          <ol className="relative border-l border-dashed border-brand-navy/25 py-1 pl-6 sm:pl-8">
            {group.items.map((service, itemIndex) => (
              <li
                key={service.id}
                id={service.id}
                className="service-pathway-item group relative scroll-mt-28 border-b border-brand-navy/10 last:border-b-0"
                style={{
                  ["--pathway-item-delay" as string]: `${120 + itemIndex * 70}ms`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-6 size-2.5 -translate-x-1/2 rotate-45 bg-brand-orange ring-4 ring-white/70 motion-safe:transition-[background-color,transform] motion-safe:duration-300 group-hover:rotate-0 group-hover:bg-brand-teal sm:top-8 sm:-left-8"
                />
                <div className="py-5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 sm:py-6">
                  <h3 className="font-display text-lg font-medium leading-snug tracking-tight text-brand-navy motion-safe:transition-colors motion-safe:duration-300 group-hover:text-brand-teal sm:text-xl">
                    {service.name}
                  </h3>
                  {service.summary ? (
                    <p className="mt-1.5 text-sm leading-relaxed text-brand-navy/70 sm:text-base">
                      {service.summary}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>

          {/* Phones and tablets: after the services */}
          <div className="-mt-2 lg:hidden">{askLink}</div>
        </div>
      </div>
    </div>
  );
}

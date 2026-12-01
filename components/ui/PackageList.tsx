"use client";

import { useEffect, useId, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { cn } from "@/lib/utils";
import type { PackageOffering } from "@/types/content";

type PackageListProps = {
  items: readonly PackageOffering[];
  enquiryHref?: string;
  heading?: "h2" | "h3";
  variant?: "full" | "preview";
  showPathway?: boolean;
};

/**
 * Depth stage: pick one depth on the rail, study it in full on the stage.
 */
export function PackageList({
  items,
  enquiryHref = "/contact",
}: PackageListProps) {
  const featuredId =
    items.find((item) => item.tier === "featured")?.id ?? items[0]?.id ?? null;
  const [activeId, setActiveId] = useState<string | null>(featuredId);
  const baseId = useId();

  const active =
    items.find((item) => item.id === activeId) ?? items[0] ?? null;
  const activeIndex = active
    ? items.findIndex((item) => item.id === active.id)
    : 0;
  const buildsOn =
    activeIndex > 0 ? (items[activeIndex - 1]?.name ?? null) : null;

  const selectDepth = (id: string) => {
    setActiveId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined" || items.length === 0) return;

    const applyHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (id && items.some((item) => item.id === id)) {
        setActiveId(id);
      }
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [items]);

  if (!active) return null;

  const panelId = `${baseId}-panel`;
  const depthTone =
    active.tier === "executive"
      ? "from-brand-navy/[0.07]"
      : active.tier === "featured"
        ? "from-brand-orange/[0.11]"
        : active.tier === "standard"
          ? "from-brand-teal/[0.08]"
          : "from-mist/80";

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(13rem,0.32fr)_minmax(0,1fr)] lg:items-stretch lg:gap-7">
      {/* Depth rail — stretches to match stage height; tabs share that height */}
      <div className="relative flex min-h-0 flex-col">
        <p className="mb-2.5 shrink-0 font-display text-[0.58rem] font-semibold tracking-[0.14em] text-brand-navy/45 uppercase lg:mb-3">
          Select a depth
        </p>

        <div
          role="tablist"
          aria-label="Package depths"
          aria-orientation="vertical"
          className="relative flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:min-h-0 lg:flex-1 lg:flex-col lg:snap-none lg:gap-2.5 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {/* Ladder spine — desktop only */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-[1.15rem] hidden w-px bg-brand-navy/15 lg:block"
          />

          {items.map((item, index) => {
            const selected = item.id === active.id;
            const tabId = `${baseId}-tab-${item.id}`;

            return (
              <button
                key={item.id}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectDepth(item.id)}
                onKeyDown={(event) => {
                  const key = event.key;
                  if (
                    key !== "ArrowDown" &&
                    key !== "ArrowUp" &&
                    key !== "ArrowRight" &&
                    key !== "ArrowLeft" &&
                    key !== "Home" &&
                    key !== "End"
                  ) {
                    return;
                  }
                  event.preventDefault();
                  let next = index;
                  if (key === "ArrowDown" || key === "ArrowRight") {
                    next = (index + 1) % items.length;
                  } else if (key === "ArrowUp" || key === "ArrowLeft") {
                    next = (index - 1 + items.length) % items.length;
                  } else if (key === "Home") {
                    next = 0;
                  } else if (key === "End") {
                    next = items.length - 1;
                  }
                  const nextItem = items[next];
                  if (!nextItem) return;
                  selectDepth(nextItem.id);
                  document
                    .getElementById(`${baseId}-tab-${nextItem.id}`)
                    ?.focus();
                }}
                className={cn(
                  "group relative min-w-[10rem] shrink-0 snap-start border px-3 py-3 text-left outline-offset-4 motion-safe:transition-colors motion-safe:duration-200 lg:mb-0 lg:flex lg:min-h-0 lg:w-full lg:flex-1 lg:flex-col lg:justify-center",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange",
                  selected
                    ? "z-10 border-brand-navy bg-brand-navy text-brand-orange shadow-[3px_3px_0_0_color-mix(in_srgb,var(--color-brand-orange)_45%,transparent)]"
                    : "border-brand-navy/15 bg-paper text-brand-navy hover:border-brand-orange/55",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1/2 left-0 hidden size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-brand-navy/20 lg:block",
                    selected
                      ? "bg-brand-orange border-brand-orange"
                      : "bg-paper group-hover:border-brand-orange/50",
                  )}
                />

                <span
                  className={cn(
                    "block font-display text-[0.68rem] font-semibold tracking-[0.14em] tabular-nums uppercase lg:pl-2",
                    selected ? "text-brand-orange" : "text-brand-navy/50",
                  )}
                >
                  {String(item.step).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "mt-1 block font-display text-base font-semibold tracking-tight lg:pl-2 sm:text-lg",
                    selected ? "text-brand-orange" : "text-brand-navy",
                  )}
                >
                  {item.name}
                </span>
                <span
                  className={cn(
                    "mt-1 block font-display text-[0.6rem] font-semibold tracking-[0.12em] uppercase lg:pl-2",
                    selected ? "text-brand-orange/70" : "text-brand-navy/45",
                  )}
                >
                  {item.duration}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage — same column height as the tabs rail */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active.id}`}
        className={cn(
          "relative flex h-full min-h-0 flex-col border border-brand-navy/12 bg-gradient-to-br to-paper p-4 sm:p-5 lg:p-6",
          depthTone,
        )}
      >
        <div
          key={active.id}
          id={active.id}
          className="flex min-h-0 flex-1 flex-col scroll-mt-28 motion-safe:animate-[home-rise_0.45s_cubic-bezier(0.22,1,0.36,1)_both]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-navy/10 pb-3">
            <p className="font-display text-[0.62rem] font-semibold tracking-[0.14em] text-brand-navy/50 uppercase">
              Depth {String(active.step).padStart(2, "0")} of{" "}
              {String(items.length).padStart(2, "0")}
              {buildsOn ? ` · Builds on ${buildsOn}` : " · Starting point"}
            </p>
            <p className="border border-brand-navy/15 bg-paper px-2.5 py-1 font-display text-[0.68rem] font-semibold tracking-[0.1em] text-brand-navy uppercase">
              {active.duration}
            </p>
          </div>

          <div className="mt-5 grid items-start gap-5 sm:grid-cols-[minmax(11rem,0.4fr)_minmax(0,1fr)] sm:gap-6">
            {active.photo ? (
              <div className="relative mx-auto w-full max-w-[16rem] sm:mx-0 sm:max-w-none">
                <div className="absolute inset-2 translate-x-1.5 translate-y-1.5 rotate-[2deg] bg-wash-teal/65" />
                <div className="relative overflow-hidden border border-brand-navy/12 bg-mist shadow-[3px_4px_0_0_color-mix(in_srgb,var(--color-brand-navy)_10%,transparent)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 z-10 h-3 w-3 border-t border-l border-brand-orange/85"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 bottom-2 z-10 h-3 w-3 border-r border-b border-brand-orange/85"
                  />
                  <GalleryImage
                    image={active.photo}
                    sizes="(min-width: 640px) 20vw, 70vw"
                    className="aspect-[16/10] h-auto w-full object-cover object-center"
                  />
                </div>
              </div>
            ) : null}

            <div className="min-w-0">
              <h3 className="font-billboard text-[clamp(1.45rem,2.8vw,2.1rem)] font-extrabold tracking-[-0.03em] text-brand-navy uppercase leading-[1.05]">
                {active.name}
              </h3>
              <p className="mt-2 font-serif text-xl leading-snug text-brand-navy sm:text-[1.35rem]">
                {active.outcome}
              </p>
              {active.summary ? (
                <p className="mt-3 max-w-2xl font-serif text-[0.98rem] leading-snug text-brand-navy/75 sm:text-base">
                  {active.summary}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-5 grid gap-5 border-t border-brand-navy/10 pt-5 sm:grid-cols-2 sm:gap-6">
            {active.idealFor ? (
              <div>
                <p className="font-display text-[0.62rem] font-semibold tracking-[0.14em] text-brand-navy/55 uppercase">
                  Ideal for
                </p>
                <p className="mt-1.5 font-serif text-[0.95rem] leading-snug text-brand-navy/85 sm:text-base">
                  {active.idealFor}
                </p>
              </div>
            ) : null}

            {active.inclusions.length > 0 ? (
              <div>
                <p className="font-display text-[0.62rem] font-semibold tracking-[0.14em] text-brand-navy/55 uppercase">
                  {active.inclusionsLead ?? "Includes"}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {active.inclusions.map((inclusion) => (
                    <li
                      key={inclusion}
                      className="flex items-start gap-2 font-serif text-[0.95rem] leading-snug text-brand-navy/85 sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-brand-orange"
                      />
                      {inclusion}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="mt-auto space-y-4 border-t border-brand-navy/10 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <DepthStepButton
                label="Shallower"
                item={activeIndex > 0 ? items[activeIndex - 1] : null}
                onSelect={selectDepth}
              />
              <DepthStepButton
                label="Deeper"
                item={
                  activeIndex < items.length - 1
                    ? items[activeIndex + 1]
                    : null
                }
                onSelect={selectDepth}
                align="end"
              />
            </div>

            <ButtonLink href={enquiryHref} variant="primary">
              {active.enquiryLabel} →
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

function DepthStepButton({
  label,
  item,
  onSelect,
  align = "start",
}: {
  label: string;
  item: PackageOffering | null | undefined;
  onSelect: (id: string) => void;
  align?: "start" | "end";
}) {
  if (!item) {
    return <span className="min-w-[5.5rem]" aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className={cn(
        "inline-flex flex-col gap-0.5 font-display text-[0.68rem] font-semibold tracking-[0.1em] text-brand-navy uppercase outline-offset-4 hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange",
        align === "end" && "items-end text-right",
      )}
    >
      <span className="text-brand-navy/45">{label}</span>
      <span>{align === "end" ? `${item.name} →` : `← ${item.name}`}</span>
    </button>
  );
}

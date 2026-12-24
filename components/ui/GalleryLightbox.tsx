"use client";

import { useEffect, useRef } from "react";
import { GalleryImage } from "@/components/ui/GalleryImage";
import { galleryPage } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/content";

type GalleryLightboxProps = {
  images: readonly GalleryItem[];
  /** Open photo, or null when closed. */
  index: number | null;
  /** Section name for the dialog label, e.g. "Top picks". */
  label: string;
  captionFor?: (image: GalleryItem) => string | null;
  /** Short team-building line shown under the photo; falls back to the alt text. */
  phraseFor?: (image: GalleryItem) => string | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const SWIPE_MIN = 50;

/** Full-screen photo view: arrows, arrow keys or a swipe to move, Esc or a tap outside to close. */
export function GalleryLightbox({
  images,
  index,
  label,
  captionFor,
  phraseFor,
  onIndexChange,
  onClose,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const open = index !== null;
  const count = images.length;

  // Open and close the native modal dialog (it traps focus and restores it on close)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  if (count === 0) return null;

  const current = index !== null ? images[index] : null;
  const caption = current && captionFor ? captionFor(current) : null;
  const phrase = current
    ? ((phraseFor ? phraseFor(current) : null) ?? current.alt)
    : null;

  // As wide as the screen allows, but never taller than the space left for the photo
  const frameWidth = current
    ? `min(100%, 64rem, calc((100dvh - var(--lb-chrome)) * ${current.width / current.height}))`
    : undefined;

  const step = (delta: number) => {
    if (index === null) return;
    onIndexChange((index + delta + count) % count);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        }
      }}
      onClick={(event) => {
        // A tap on the dark backdrop (not the photo or the controls) closes
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        const end = event.changedTouches[0]?.clientX;
        touchStartX.current = null;
        if (start === null || end === undefined) return;
        const delta = end - start;
        if (Math.abs(delta) >= SWIPE_MIN) step(delta < 0 ? 1 : -1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-paper backdrop:bg-[rgb(22_30_58/0.95)] backdrop:backdrop-blur-sm open:flex open:flex-col"
    >
      <div className="flex items-center gap-3 px-4 pt-4 sm:px-6 sm:pt-5">
        <p
          aria-live="polite"
          className="inline-flex items-center gap-1.5 border border-white/15 bg-brand-navy px-2.5 py-1.5 font-display text-[0.62rem] font-semibold tracking-[0.16em] text-brand-orange uppercase tabular-nums shadow-[2px_2px_0_0_color-mix(in_srgb,var(--color-brand-orange)_40%,transparent)]"
        >
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-brand-orange" />
          {index !== null
            ? `${galleryPage.lightboxPhoto} ${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`
            : null}
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-white/15" />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={galleryPage.lightboxClose}
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-white/30 font-display text-2xl leading-none text-paper outline-offset-4 motion-safe:transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
        >
          ×
        </button>
      </div>

      {/* The backdrop area around the photo also closes on tap */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 pt-4 pb-20 sm:px-20 sm:pb-4"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        {current ? (
          <figure
            key={current.src}
            className="lightbox-in flex w-full flex-col items-center [--lb-chrome:18rem] sm:[--lb-chrome:14rem]"
          >
            <div
              className="relative border border-white/15 bg-paper p-1.5 shadow-[6px_7px_0_0_color-mix(in_srgb,var(--color-brand-orange)_45%,transparent)] sm:p-2"
              style={{ width: frameWidth }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 z-10 h-4 w-4 border-t-2 border-l-2 border-brand-orange sm:top-4 sm:left-4"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 z-10 h-4 w-4 border-r-2 border-b-2 border-brand-orange sm:right-4 sm:bottom-4"
              />
              <GalleryImage
                image={current}
                priority
                sizes="(min-width: 1024px) 64rem, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption
              className="mt-5 border-l-4 border-brand-orange pl-4 text-left"
              style={{ width: frameWidth }}
            >
              {caption ? (
                <span className="block font-billboard text-lg font-extrabold tracking-[-0.02em] text-brand-orange uppercase leading-tight sm:text-xl">
                  {caption}
                </span>
              ) : null}
              <span
                className={cn(
                  "block font-serif text-lg leading-snug text-paper/90 sm:text-xl",
                  caption && "mt-1",
                )}
              >
                {phrase}
              </span>
            </figcaption>
          </figure>
        ) : null}

        {count > 1 ? (
          <>
            <LightboxArrow
              side="left"
              label={galleryPage.lightboxPrev}
              onClick={() => step(-1)}
            />
            <LightboxArrow
              side="right"
              label={galleryPage.lightboxNext}
              onClick={() => step(1)}
            />
          </>
        ) : null}
      </div>
    </dialog>
  );
}

function LightboxArrow({
  side,
  label,
  onClick,
}: {
  side: "left" | "right";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "absolute top-1/2 z-10 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center border font-display text-lg font-semibold outline-offset-4 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange max-sm:top-auto max-sm:bottom-3 max-sm:translate-y-0",
        side === "left"
          ? "left-2 border-white/30 bg-brand-navy text-paper hover:border-brand-orange sm:left-5"
          : "right-2 border-brand-orange bg-brand-orange text-brand-navy hover:bg-paper sm:right-5",
      )}
    >
      {side === "left" ? "←" : "→"}
    </button>
  );
}

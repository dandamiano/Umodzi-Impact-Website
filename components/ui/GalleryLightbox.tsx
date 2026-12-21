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
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-paper backdrop:bg-[rgb(22_30_58/0.94)] backdrop:backdrop-blur-sm open:flex open:flex-col"
    >
      <div className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5">
        <p
          aria-live="polite"
          className="gallery-stamp -rotate-2 border border-brand-orange/80 bg-paper px-2.5 py-1 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-navy uppercase"
        >
          {index !== null
            ? `${galleryPage.lightboxPhoto} ${index + 1} / ${count}`
            : null}
        </p>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={galleryPage.lightboxClose}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border-2 border-paper/70 font-display text-2xl leading-none text-paper motion-safe:transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-brand-navy"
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
            className="lightbox-in flex w-full flex-col items-center"
          >
            {/* As wide as the screen allows, but never taller than the space left for the photo */}
            <div
              className="bg-paper p-1.5 pb-4 shadow-[0_24px_60px_rgb(0_0_0/0.45)] [--lb-chrome:19rem] sm:p-2 sm:pb-6 sm:[--lb-chrome:15rem]"
              style={{
                width: `min(100%, 64rem, calc((100dvh - var(--lb-chrome)) * ${
                  current.width / current.height
                }))`,
              }}
            >
              <GalleryImage
                image={current}
                priority
                sizes="(min-width: 1024px) 64rem, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 max-w-2xl px-2 text-center">
              {caption ? (
                <span className="gallery-stamp mb-2 inline-block -rotate-2 border border-brand-orange/80 px-2 py-0.5 font-display text-[0.65rem] font-semibold tracking-[0.16em] text-brand-orange uppercase">
                  {caption}
                </span>
              ) : null}
              <span className="block font-serif text-xl leading-snug text-paper italic sm:text-2xl">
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
        "absolute top-1/2 z-10 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-md border-2 border-brand-orange font-display text-lg font-semibold shadow-soft motion-safe:transition-transform motion-safe:duration-300 hover:scale-105 max-sm:top-auto max-sm:bottom-3 max-sm:translate-y-0",
        side === "left"
          ? "left-2 -rotate-2 bg-paper text-brand-navy sm:left-5"
          : "right-2 rotate-2 bg-brand-orange text-brand-navy sm:right-5",
      )}
    >
      {side === "left" ? "←" : "→"}
    </button>
  );
}

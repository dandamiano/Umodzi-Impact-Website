"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const AUTO_ADVANCE_MS = 4500;

/**
 * Auto-advancing snap row. Attach `trackRef` and `trackProps` to a
 * `relative` scroll container whose children are the slides. It only moves
 * while the row actually overflows, so a breakpoint that turns the row into
 * a grid or wall switches it off. It pauses on hover/focus and stops for
 * good after a touch, and it never runs under reduced motion.
 */
export function useAutoCarousel<T extends HTMLElement>(intervalMs = AUTO_ADVANCE_MS) {
  const trackRef = useRef<T | null>(null);
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovering, setHovering] = useState(false);

  const slides = useCallback(
    () => Array.from(trackRef.current?.children ?? []) as HTMLElement[],
    [],
  );

  const isScrollable = useCallback(() => {
    const track = trackRef.current;
    return Boolean(track && track.scrollWidth > track.clientWidth + 4);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const list = slides();
      if (!track || list.length === 0) return;
      const wrapped = (index + list.length) % list.length;
      const padding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      track.scrollTo({
        left: list[wrapped].offsetLeft - padding,
        behavior: "smooth",
      });
      setActive(wrapped);
    },
    [slides],
  );

  /** Keep the dots in step when people swipe by hand. */
  const syncActive = useCallback(() => {
    const track = trackRef.current;
    const list = slides();
    if (!track || list.length === 0) return;
    if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 4) {
      setActive(list.length - 1);
      return;
    }
    const padding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    let nearest = 0;
    let best = Infinity;
    list.forEach((slide, index) => {
      const distance = Math.abs(slide.offsetLeft - padding - track.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });
    setActive(nearest);
  }, [slides]);

  useEffect(() => {
    if (stopped || hovering) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden || !isScrollable()) return;
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      goTo(atEnd ? 0 : active + 1);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [active, stopped, hovering, goTo, isScrollable, intervalMs]);

  const trackProps = {
    onScroll: syncActive,
    onPointerEnter: () => setHovering(true),
    onPointerLeave: () => setHovering(false),
    onTouchStart: () => setStopped(true),
    onFocus: () => setHovering(true),
    onBlur: () => setHovering(false),
  };

  return { trackRef, trackProps, active, stopped, setStopped, goTo };
}

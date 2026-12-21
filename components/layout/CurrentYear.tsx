"use client";

import { useSyncExternalStore } from "react";

const BUILD_YEAR = new Date().getFullYear();
const noSubscribe = () => () => {};

/**
 * The visitor's current year. The static HTML carries the build year; the
 * browser swaps in today's year, so the footer doesn't go stale between builds.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    noSubscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
  return <>{year}</>;
}

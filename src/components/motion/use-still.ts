"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function watch(callback: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/**
 * True for people who've asked their device for less movement. Pages are built before we know who
 * is reading, so it starts false and corrects itself. Motion's own version knows too early, which
 * leaves pictures stuck where the built page put them.
 */
export const useStill = () =>
  useSyncExternalStore(
    watch,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );

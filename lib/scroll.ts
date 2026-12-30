"use client";

import { useSyncExternalStore } from "react";

export function subscribeToScroll(onScroll: () => void) {
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

// Re-renders only when the page crosses the offset, not on every scroll event.
export const useScrolledPast = (offset: number) =>
  useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > offset,
    () => false
  );

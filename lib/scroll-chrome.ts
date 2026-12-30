"use client";

import { useSyncExternalStore } from "react";

// Floating controls on phones (the bottom bar, the back-to-top button) get out of the way while
// the reader scrolls down and come back when they scroll up. One store, so they move together.

// Always shown this close to the top of the page.
const TOP_ZONE = 10;
// Smaller moves are ignored, so a resting finger doesn't make the bar flicker.
const MIN_DELTA = 8;

const listeners = new Set<() => void>();
let visible = true;
let lastY = 0;

function setVisible(next: boolean) {
  if (next === visible) return;
  visible = next;
  listeners.forEach((listener) => listener());
}

function onScroll() {
  // Overscroll at the top reports negative positions on iOS.
  const y = Math.max(window.scrollY, 0);
  const nearTop = y <= TOP_ZONE;
  const barelyMoved = Math.abs(y - lastY) < MIN_DELTA;
  if (barelyMoved && !nearTop) return;

  const scrollingUp = y < lastY;
  setVisible(nearTop || scrollingUp);
  lastY = y;
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    lastY = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("scroll", onScroll);
  };
}

export const useScrollChromeVisible = () =>
  useSyncExternalStore(
    subscribe,
    () => visible,
    () => true
  );

// Keyboard focus moving into a hidden control must bring it back on screen.
export const showScrollChrome = () => setVisible(true);

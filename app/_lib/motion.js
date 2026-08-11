"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

// The server has no OS preference to read, so it always renders the "full
// motion" tree. useSyncExternalStore is what makes the client's differing
// first-paint value a supported post-hydration update instead of a mismatch.
function getServerSnapshot() {
  return false;
}

/**
 * SSR-safe replacement for framer-motion's own `useReducedMotion`.
 *
 * That hook reads `window.matchMedia` synchronously during render, so on a
 * machine with the OS-level reduced-motion preference on, the client's very
 * first render already disagrees with the server-rendered HTML — not just in
 * a style attribute, but structurally wherever a component conditionally
 * renders a node based on the value (as TiltCard's glow overlay does), which
 * React cannot reconcile and discards to a client-only re-render.
 */
export function useReducedMotionSafe() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

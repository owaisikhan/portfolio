import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
 * gsap.registerPlugin is safe to call more than once, but it has to happen
 * before any ScrollTrigger is created and only in the browser — ScrollTrigger
 * touches window at registration time, so importing this from a Server
 * Component would throw during the render pass. Every module that imports it
 * is a Client Component.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/**
 * True when the visitor has asked their OS to reduce motion. Every animation
 * in this project checks it and degrades to "already in its final state"
 * rather than to a shorter animation.
 */
export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange) {
  const fine = window.matchMedia(QUERY);
  const reduce = window.matchMedia(REDUCED);
  fine.addEventListener("change", onChange);
  reduce.addEventListener("change", onChange);
  return () => {
    fine.removeEventListener("change", onChange);
    reduce.removeEventListener("change", onChange);
  };
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches && !window.matchMedia(REDUCED).matches;
}

// The server has no pointer to describe, so it renders nothing and the client
// takes over on hydration. useSyncExternalStore is what makes that a supported
// transition rather than a hydration mismatch.
function getServerSnapshot() {
  return false;
}

/**
 * Two-part custom cursor: a small solid dot that tracks the pointer exactly,
 * and a larger ring that lags behind on a spring and swells over interactive
 * elements.
 *
 * Only renders where there is actually a fine pointer to replace — on touch
 * there is no cursor, and hiding the native one there would be a bug. The
 * hover state drives a motion value rather than React state so that moving
 * the mouse never triggers a re-render.
 */
export default function Cursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hovering = useRef(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const size = useMotionValue(30);
  const ringOpacity = useMotionValue(0.45);

  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringSize = useSpring(size, { stiffness: 300, damping: 24 });

  const onMove = useCallback(
    (event) => {
      x.set(event.clientX);
      y.set(event.clientY);

      const target = event.target;
      const over = Boolean(
        target instanceof Element &&
          target.closest("a, button, [data-cursor-grow]"),
      );

      if (over !== hovering.current) {
        hovering.current = over;
        size.set(over ? 52 : 30);
        ringOpacity.set(over ? 1 : 0.45);
      }
    },
    [x, y, size, ringOpacity],
  );

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("custom-cursor-active");
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [enabled, onMove]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      {/* The outer element carries the pointer position; the inner one is
          centred on it with a percentage translate, so the ring stays under
          the pointer while its width and height animate. */}
      <motion.div style={{ x, y }} className="absolute top-0 left-0">
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      </motion.div>

      <motion.div style={{ x: ringX, y: ringY }} className="absolute top-0 left-0">
        <motion.div
          style={{ width: ringSize, height: ringSize, opacity: ringOpacity }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-accent"
        />
      </motion.div>
    </div>
  );
}

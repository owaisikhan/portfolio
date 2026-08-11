"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/app/_lib/motion";

// Declared at module scope on purpose. Building these inside the component
// (even memoised) creates a component type during render, which resets the
// element's state whenever the type identity changes.
const MOTION_TAGS = {
  a: motion.a,
  button: motion.button,
  div: motion.div,
};

/**
 * Pulls itself toward the pointer while hovered, then springs back on leave.
 * `strength` is the fraction of the distance from centre the element travels,
 * so it never outruns the cursor.
 */
export default function MagneticButton({
  children,
  as = "button",
  strength = 0.35,
  className = "",
  ...rest
}) {
  const ref = useRef(null);
  const reduce = useReducedMotionSafe();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const MotionTag = MOTION_TAGS[as] ?? MOTION_TAGS.button;

  function handleMove(event) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduce ? undefined : { x: springX, y: springY }}
      whileTap={reduce ? undefined : { scale: 0.96 }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

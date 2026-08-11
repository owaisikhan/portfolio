"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/app/_lib/motion";

/**
 * Subtle 3D tilt toward the pointer, plus a soft highlight that tracks it.
 * Kept deliberately shallow (max ~7deg) — enough to read as depth on hover,
 * not enough to make text hard to read mid-motion.
 *
 * The highlight position is passed down as CSS custom properties bound to
 * motion values. Interpolating them into a background string instead would
 * read each value once at render and then never update.
 */
export default function TiltCard({ children, className = "", max = 7 }) {
  const ref = useRef(null);
  const reduce = useReducedMotionSafe();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const springConfig = { stiffness: 160, damping: 20 };
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), springConfig);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), springConfig);

  const glowX = useTransform(px, (v) => `${v * 100}%`);
  const glowY = useTransform(py, (v) => `${v * 100}%`);

  function handleMove(event) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        reduce
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1100,
              "--glow-x": glowX,
              "--glow-y": glowY,
            }
      }
      className={`relative ${className}`}
    >
      {!reduce && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--glow-x) var(--glow-y), rgba(212,255,63,0.12), transparent 65%)",
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

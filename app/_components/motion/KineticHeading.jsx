"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/app/_lib/gsap";

/**
 * Word-by-word masked rise, used for the big editorial headings.
 *
 * The split happens in JSX rather than by mutating the DOM after mount, so the
 * server and client render identical markup (no hydration mismatch) and the
 * full sentence is still in the document for screen readers and crawlers —
 * the visual halves are marked aria-hidden and the whole string is exposed
 * once via sr-only.
 */
export default function KineticHeading({
  text,
  as: Tag = "h1",
  className = "",
  delay = 0,
  stagger = 0.055,
  onScroll = false,
}) {
  const ref = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll("[data-word]");
    if (!targets.length) return;

    if (prefersReducedMotion()) {
      gsap.set(targets, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { yPercent: 118, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          delay,
          stagger,
          ease: "expo.out",
          // Headings below the fold wait until they are actually on screen;
          // the hero plays straight away on mount.
          scrollTrigger: onScroll
            ? { trigger: el, start: "top 85%", once: true }
            : undefined,
        },
      );
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, onScroll]);

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="block">
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden pb-[0.12em] align-bottom"
          >
            <span data-word className="inline-block will-change-transform">
              {word}
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </Tag>
  );
}

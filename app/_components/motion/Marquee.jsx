"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/app/_lib/gsap";

/**
 * Seamless infinite ticker. The item list is rendered twice and the track is
 * translated by exactly -50%, so the second copy is in the first copy's place
 * at the moment the tween wraps — which is what makes the loop invisible.
 * Hovering slows it rather than stopping it dead.
 */
export default function Marquee({ items, speed = 26, className = "" }) {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        duration: speed,
        ease: "none",
        repeat: -1,
      });
    }, track);

    return () => ctx.revert();
  }, [speed]);

  function setRate(rate) {
    if (tweenRef.current) gsap.to(tweenRef.current, { timeScale: rate, duration: 0.4 });
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setRate(0.25)}
      onMouseLeave={() => setRate(1)}
    >
      {/* Fade the ends so items enter and leave rather than getting clipped. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />

      <div ref={trackRef} className="flex w-max gap-10 py-5">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-10" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-10 text-sm font-medium tracking-tight text-mute uppercase"
              >
                {item}
                <span className="text-accent" aria-hidden="true">
                  &#9679;
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

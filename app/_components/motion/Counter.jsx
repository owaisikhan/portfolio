"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/app/_lib/gsap";

/**
 * Counts up to a numeric value when scrolled into view.
 *
 * The tween writes to the DOM node directly rather than through state: at
 * 60fps a setState per frame would re-render the whole stat grid for no
 * benefit. The final value is what renders on the server, so it is correct
 * with JS disabled and only gets reset to 0 once we know we will animate it.
 */
export default function Counter({ value, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const counter = { n: 0 };
    el.textContent = "0";

    const ctx = gsap.context(() => {
      gsap.to(counter, {
        n: value,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = String(Math.round(counter.n));
        },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    }, el);

    return () => {
      ctx.revert();
      el.textContent = String(value);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

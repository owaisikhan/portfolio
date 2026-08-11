"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap, prefersReducedMotion } from "@/app/_lib/gsap";
import KineticHeading from "@/app/_components/motion/KineticHeading";
import MagneticButton from "@/app/_components/motion/MagneticButton";
import { siteConfig } from "@/app/_lib/siteConfig";

export default function Hero() {
  const sectionRef = useRef(null);
  const auraRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // The whole hero drifts up and fades as you scroll past it, so the work
  // section reads as arriving over the top of it rather than after it.
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Slow, permanent drift on the background aura. Not scroll-linked —
      // the point is that the page is never completely still.
      gsap.to(auraRef.current, {
        xPercent: 12,
        yPercent: -10,
        scale: 1.15,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.fromTo(
        "[data-hero-fade]",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.75,
          stagger: 0.12,
          ease: "power3.out",
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-20 lg:px-10"
    >
      {/* Ambient gradient wash behind the type. */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full opacity-45 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(212,255,63,0.30), rgba(99,102,241,0.16) 45%, transparent 70%)",
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto w-full max-w-7xl"
      >
        <div
          data-hero-fade
          className="mb-9 flex items-center gap-3 opacity-0"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-xs tracking-[0.22em] text-mute uppercase">
            {siteConfig.availability}
          </span>
        </div>

        <KineticHeading
          text={siteConfig.tagline}
          className="text-balance-tight max-w-5xl text-[clamp(2.6rem,8vw,7rem)] font-medium"
          delay={0.15}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <p
            data-hero-fade
            className="max-w-xl text-lg leading-relaxed text-mute opacity-0"
          >
            {siteConfig.intro}
          </p>

          <div
            data-hero-fade
            className="flex flex-wrap items-center gap-4 opacity-0 lg:justify-end"
          >
            <MagneticButton
              as="a"
              href="#work"
              className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink"
            >
              See the work
              <span aria-hidden="true">&#8595;</span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href={`mailto:${siteConfig.email}`}
              strength={0.25}
              className="inline-flex items-center gap-2.5 rounded-full border border-ink-line px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:border-accent"
            >
              {siteConfig.email}
            </MagneticButton>
          </div>
        </div>

        <div
          data-hero-fade
          className="mt-16 flex flex-wrap gap-x-10 gap-y-3 border-t border-ink-line pt-6 font-mono text-xs tracking-[0.18em] text-mute-dim uppercase opacity-0"
        >
          <span>{siteConfig.role}</span>
          <span>{siteConfig.location}</span>
          <span>Selected work &mdash; 2026</span>
        </div>
      </motion.div>
    </section>
  );
}

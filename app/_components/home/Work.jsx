"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/app/_lib/gsap";
import ProjectPanel from "@/app/_components/home/ProjectPanel";
import { projects } from "@/app/_data/projects";

/**
 * The work section pins itself and translates the project track sideways as
 * you scroll, so vertical scrolling reads the projects horizontally.
 *
 * Only above `lg`, and only when reduced motion is off — pinning on a phone
 * fights the browser's own scroll handling, and below that breakpoint the
 * same track is laid out as an ordinary vertical stack by CSS alone. The
 * distance is computed in a function rather than captured once so that
 * `invalidateOnRefresh` can re-measure after a resize or a late font load,
 * which is what otherwise leaves the last card unreachable.
 */
export default function Work() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (prefersReducedMotion()) return;

      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // Written straight to the DOM rather than through state: this fires
          // every scroll frame, and a setState here would re-render all seven
          // tilt cards on each one.
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.width = `${self.progress * 100}%`;
            }
            if (countRef.current) {
              const current = Math.min(
                projects.length,
                Math.floor(self.progress * projects.length) + 1,
              );
              countRef.current.textContent = String(current).padStart(2, "0");
            }
          },
        },
      });

      return () => tween.kill();
    });

    // Fonts landing after hydration change the track width; without this the
    // measured scroll distance is stale and the track stops short.
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden py-24 lg:h-screen lg:py-0"
    >
      {/* lg:pt-20 clears the fixed navbar: the pinned section is exactly one
          viewport tall, so vertically centring its content alone would tuck
          the section eyebrow underneath the header. */}
      <div className="flex h-full flex-col justify-center px-6 lg:px-10 lg:pt-20 lg:pb-8">
        <div className="mx-auto mb-12 flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 lg:mb-10">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
                01
              </span>
              <span className="font-mono text-xs tracking-[0.25em] text-mute uppercase">
                Selected work
              </span>
            </div>
            <h2 className="text-balance-tight max-w-2xl text-4xl font-medium sm:text-5xl">
              Seven products shipped in 2026.
            </h2>
          </div>

          <p className="hidden max-w-xs text-sm leading-relaxed text-mute lg:block">
            Scroll to move through the work. Every card opens a full case study
            covering the problem, the approach and what shipped.
          </p>
        </div>

        {/* Below lg this is a plain vertical stack; above it, the GSAP tween
            above translates it horizontally while the section is pinned. */}
        {/* lg:min-h-0 with lg:flex-1 lets the track absorb whatever height is
            left after the heading, so on a short laptop screen the cards
            compress instead of overflowing the pinned viewport. */}
        <div
          ref={trackRef}
          className="flex flex-col gap-6 lg:w-max lg:max-h-[34rem] lg:min-h-0 lg:flex-1 lg:flex-row lg:items-stretch lg:gap-8 lg:pr-24 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
        >
          {projects.map((project, i) => (
            <ProjectPanel key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="mx-auto mt-8 hidden w-full max-w-7xl items-center gap-4 lg:flex">
          <div className="h-px flex-1 bg-ink-line">
            <div ref={barRef} className="h-px w-0 bg-accent" />
          </div>
          <span className="font-mono text-xs tracking-[0.2em] text-mute-dim">
            <span ref={countRef}>01</span>
            {" / "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/app/_lib/gsap";
import ProjectPanel from "@/app/_components/home/ProjectPanel";
import { projects } from "@/app/_data/projects";

/**
 * The work section holds itself in place while the project track translates
 * sideways as you scroll, so vertical scrolling reads the projects
 * horizontally.
 *
 * The "hold in place" effect is plain CSS `position: sticky` on the inner
 * wrapper, not ScrollTrigger's `pin: true`. That matters: `pin: true` works
 * by wrapping the pinned element in a `.pin-spacer` div at the moment it
 * activates, physically reparenting it in the live DOM — a mutation React
 * knows nothing about. If a route change unmounts this tree while that
 * wrapper is still in place (entirely possible: the pin is active for most
 * of the section's scroll range), React's commit phase calls removeChild
 * against the parent it originally rendered into, which is no longer this
 * element's actual parent, and throws "the node to be removed is not a
 * child of this node" — reproducible by clicking a card mid-scroll. Sticky
 * positioning gets the same visual result with zero DOM mutation, so there
 * is nothing for a route change to race.
 *
 * The outer section's height is set in JS to `100vh + scrollDistance`, which
 * is what gives the sticky child room to stay in place for exactly as long
 * as the horizontal scrub needs. `onRefreshInit` recomputes it before every
 * ScrollTrigger measurement (initial load, window resize, a late font
 * swapping in), so the two stay in sync.
 *
 * Only above `lg`, and only when reduced motion is off — below that
 * breakpoint the same track lays out as an ordinary vertical stack by CSS
 * alone, no JS involved.
 */
export default function Work() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const thumbRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (prefersReducedMotion()) return;

      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const setSectionHeight = () => {
        section.style.height = `${window.innerHeight + distance()}px`;
      };
      setSectionHeight();

      // The thumb's width represents how much of the track is visible at
      // once — the same relationship a native scrollbar thumb has to its
      // content — clamped so it never shrinks to an unclickable sliver on a
      // very wide track.
      const thumbWidthPercent = () =>
        Math.min(100, Math.max(12, (window.innerWidth / track.scrollWidth) * 100));

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onRefreshInit: setSectionHeight,
          // Written straight to the DOM rather than through state: this fires
          // every scroll frame, and a setState here would re-render all seven
          // tilt cards on each one.
          onUpdate: (self) => {
            if (thumbRef.current) {
              const width = thumbWidthPercent();
              thumbRef.current.style.width = `${width}%`;
              thumbRef.current.style.left = `${self.progress * (100 - width)}%`;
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

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        section.style.height = "";
      };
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
      className="relative scroll-mt-24 py-24 lg:py-0"
    >
      {/* lg:sticky + lg:top-0 is what holds this in view — see the note above
          on why that replaces ScrollTrigger's pin: true. `overflow-hidden`
          (clipping the track's intentional horizontal overflow) lives here,
          on the sticky element itself, rather than on `section` above it —
          `overflow` other than `visible` on any ANCESTOR of a sticky element
          breaks its stickiness (it becomes that ancestor's containing block
          for scroll purposes instead of the viewport), so it has to sit on
          the sticky element or one of its descendants, never above it.
          lg:pt-20 clears the fixed navbar: this is exactly one viewport tall
          while stuck, so vertically centring its content alone would tuck
          the section eyebrow underneath the header. */}
      <div className="flex flex-col justify-center overflow-hidden px-6 lg:sticky lg:top-0 lg:h-screen lg:px-10 lg:pt-20 lg:pb-8">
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
            above translates it horizontally as the page scrolls past the
            (now much taller) section. */}
        {/* lg:min-h-0 with lg:flex-1 lets the track absorb whatever height is
            left after the heading, so on a short laptop screen the cards
            compress instead of overflowing the sticky viewport. */}
        <div
          ref={trackRef}
          className="flex flex-col gap-6 lg:w-max lg:max-h-[34rem] lg:min-h-0 lg:flex-1 lg:flex-row lg:items-stretch lg:gap-8 lg:pr-24 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
        >
          {projects.map((project, i) => (
            <ProjectPanel key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="mx-auto mt-8 hidden w-full max-w-7xl items-center gap-4 lg:flex">
          {/* Track + thumb, not a fill bar: the thumb's width represents how
              much of the reel is on screen at once, the way a native
              scrollbar thumb represents viewport-to-content ratio, rather
              than growing from zero like a loading indicator. */}
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-ink-line">
            <div
              ref={thumbRef}
              className="absolute inset-y-0 left-0 w-1/6 rounded-full bg-accent"
            />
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

"use client";

import Link from "next/link";
import TiltCard from "@/app/_components/motion/TiltCard";
import Tag from "@/app/_components/ui/Tag";

export default function ProjectPanel({ project, index }) {
  return (
    <TiltCard
      max={5}
      className="group h-full w-[min(86vw,40rem)] shrink-0 lg:w-[38rem]"
    >
      <Link
        href={`/work/${project.slug}`}
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-ink-line bg-ink-soft p-8 transition-colors duration-500 hover:border-mute-dim lg:p-10"
      >
        {/* Accent wash keyed to the project, revealed on hover. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 h-72 w-72 rounded-full opacity-0 blur-[90px] transition-opacity duration-700 group-hover:opacity-60"
          style={{ background: project.accent }}
        />

        <div className="relative">
          <div className="mb-8 flex items-start justify-between gap-6">
            <span className="font-mono text-xs tracking-[0.22em] text-mute-dim">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <span className="font-mono text-xs tracking-[0.18em] text-mute uppercase">
                {project.kind}
              </span>
              {project.isPrivate && (
                <span className="rounded-full border border-ink-line px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] text-mute-dim uppercase">
                  Client / private
                </span>
              )}
            </div>
          </div>

          <h3 className="text-balance-tight text-3xl font-medium lg:text-[2.6rem]">
            {project.name}
          </h3>

          <p className="mt-5 text-base leading-relaxed text-mute">
            {project.tagline}
          </p>

          <ul className="mt-7 space-y-2.5">
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex gap-3 text-sm text-mute-dim">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full"
                  style={{ background: project.accent }}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-10">
          <div className="mb-6 flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-ink-line pt-6">
            <span className="font-mono text-xs tracking-[0.18em] text-mute-dim uppercase">
              {project.role} &middot; {project.year}
            </span>
            <span className="flex items-center gap-2 text-sm font-medium text-bone transition-colors group-hover:text-accent">
              Case study
              <span
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:translate-x-1"
              >
                &#8594;
              </span>
            </span>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}

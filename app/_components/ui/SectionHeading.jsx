import Reveal from "@/app/_components/motion/Reveal";

/** Numbered section label plus an oversized editorial heading. */
export default function SectionHeading({ index, label, title, lead, id }) {
  return (
    <div className="max-w-3xl">
      <Reveal className="mb-6 flex items-center gap-4">
        <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
          {index}
        </span>
        <span className="h-px flex-1 bg-ink-line" />
        <span className="font-mono text-xs tracking-[0.25em] text-mute uppercase">
          {label}
        </span>
      </Reveal>

      <Reveal as="h2" id={id} className="text-balance-tight text-4xl font-medium sm:text-5xl lg:text-6xl">
        {title}
      </Reveal>

      {lead && (
        <Reveal as="p" delay={0.1} className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
          {lead}
        </Reveal>
      )}
    </div>
  );
}

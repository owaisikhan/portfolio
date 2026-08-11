import Reveal from "@/app/_components/motion/Reveal";
import KineticHeading from "@/app/_components/motion/KineticHeading";
import MagneticButton from "@/app/_components/motion/MagneticButton";
import { siteConfig } from "@/app/_lib/siteConfig";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-ink-line px-6 py-32 lg:px-10 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full opacity-30 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(212,255,63,0.42), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <Reveal className="mb-8 flex items-center gap-4">
          <span className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
            04
          </span>
          <span className="font-mono text-xs tracking-[0.25em] text-mute uppercase">
            Contact
          </span>
        </Reveal>

        <KineticHeading
          as="h2"
          onScroll
          text="Have something that needs building properly?"
          className="text-balance-tight max-w-4xl text-[clamp(2.2rem,6vw,5rem)] font-medium"
        />

        <Reveal delay={0.12} className="mt-8 max-w-xl text-lg leading-relaxed text-mute">
          Tell me what the business actually needs to do and I will tell you
          honestly whether I am the right person to build it — and roughly what
          it takes.
        </Reveal>

        <Reveal delay={0.2} className="mt-12 flex flex-wrap items-center gap-4">
          <MagneticButton
            as="a"
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-base font-semibold text-ink"
          >
            {siteConfig.email}
            <span aria-hidden="true">&#8599;</span>
          </MagneticButton>

          <MagneticButton
            as="a"
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            strength={0.25}
            className="inline-flex items-center gap-3 rounded-full border border-ink-line px-8 py-4 text-base font-medium transition-colors hover:border-accent"
          >
            GitHub
            <span aria-hidden="true">&#8599;</span>
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}

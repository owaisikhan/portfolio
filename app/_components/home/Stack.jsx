import Reveal from "@/app/_components/motion/Reveal";
import StaggerGroup from "@/app/_components/motion/StaggerGroup";
import Marquee from "@/app/_components/motion/Marquee";
import SectionHeading from "@/app/_components/ui/SectionHeading";
import { siteConfig } from "@/app/_lib/siteConfig";

export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-24 border-t border-ink-line py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="03"
          label="Stack"
          title="The tools I reach for, and why."
          lead="Deliberately narrow. I would rather know a handful of things deeply enough to debug them at 2am than have a logo wall."
        />

        <StaggerGroup className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line md:grid-cols-2 xl:grid-cols-4">
          {siteConfig.stack.map((group) => (
            <div key={group.group} data-reveal-child className="bg-ink-soft p-8 lg:p-9">
              <h3 className="font-mono text-xs tracking-[0.22em] text-accent uppercase">
                {group.group}
              </h3>
              <ul className="mt-6 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-mute transition-colors hover:text-bone"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rounded-full bg-mute-dim"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </StaggerGroup>
      </div>

      <Reveal className="mt-20 border-y border-ink-line">
        <Marquee items={siteConfig.marquee} />
      </Reveal>
    </section>
  );
}

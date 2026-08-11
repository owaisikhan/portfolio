import Reveal from "@/app/_components/motion/Reveal";
import StaggerGroup from "@/app/_components/motion/StaggerGroup";
import Counter from "@/app/_components/motion/Counter";
import SectionHeading from "@/app/_components/ui/SectionHeading";
import { siteConfig, stats } from "@/app/_lib/siteConfig";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-ink-line px-6 py-28 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="02"
          label="About"
          title="Correct first. Then fast. Then beautiful."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="space-y-6">
            {siteConfig.about.map((paragraph, i) => (
              <Reveal
                key={paragraph.slice(0, 24)}
                as="p"
                delay={i * 0.06}
                className="text-lg leading-relaxed text-mute"
              >
                {paragraph}
              </Reveal>
            ))}
          </div>

          <StaggerGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line">
            {stats.map((stat) => {
              const numeric = Number(stat.value);
              const isCountable = Number.isFinite(numeric) && numeric < 100;

              return (
                <div
                  key={stat.label}
                  data-reveal-child
                  className="bg-ink-soft p-7 lg:p-9"
                >
                  <div className="text-4xl font-medium tracking-tight lg:text-5xl">
                    {isCountable ? <Counter value={numeric} /> : stat.value}
                  </div>
                  <div className="mt-2 text-sm text-mute-dim">{stat.label}</div>
                </div>
              );
            })}
          </StaggerGroup>
        </div>

        <StaggerGroup className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2">
          {siteConfig.services.map((service) => (
            <div
              key={service.title}
              data-reveal-child
              className="group bg-ink-soft p-8 transition-colors duration-500 hover:bg-ink-raised lg:p-10"
            >
              <div className="mb-4 h-px w-10 bg-accent transition-all duration-500 group-hover:w-20" />
              <h3 className="text-xl font-medium tracking-tight">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{service.body}</p>
            </div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

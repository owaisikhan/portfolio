import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/app/_components/motion/Reveal";
import StaggerGroup from "@/app/_components/motion/StaggerGroup";
import KineticHeading from "@/app/_components/motion/KineticHeading";
import MagneticButton from "@/app/_components/motion/MagneticButton";
import Tag from "@/app/_components/ui/Tag";
import { projects, getProject } from "@/app/_data/projects";
import { siteConfig } from "@/app/_lib/siteConfig";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Next 16 passes `params` as a Promise to pages and to generateMetadata;
// synchronous access was removed in this major version.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const sections = [
    { label: "The problem", body: project.problem },
    { label: "The approach", body: project.approach },
    { label: "What shipped", body: project.outcome },
  ];

  return (
    <article>
      <header className="relative overflow-hidden px-6 pt-36 pb-20 lg:px-10 lg:pt-48 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/3 h-[32rem] w-[32rem] rounded-full opacity-25 blur-[130px]"
          style={{ background: project.accent }}
        />

        <div className="relative mx-auto max-w-5xl">
          <Reveal className="mb-10">
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-mute uppercase transition-colors hover:text-accent"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:-translate-x-1"
              >
                &#8592;
              </span>
              All work
            </Link>
          </Reveal>

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <Tag>{project.kind}</Tag>
            <Tag>{project.year}</Tag>
            <Tag>{project.role}</Tag>
            {project.isPrivate && <Tag>Client / private repository</Tag>}
          </div>

          <KineticHeading
            text={project.name}
            className="text-balance-tight text-[clamp(2.4rem,7vw,5.5rem)] font-medium"
            delay={0.1}
          />

          <Reveal as="p" delay={0.15} className="mt-8 max-w-3xl text-xl leading-relaxed text-mute">
            {project.summary}
          </Reveal>
        </div>
      </header>

      <div className="border-t border-ink-line px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-5xl gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <div className="space-y-14">
            {sections.map((section) => (
              <Reveal key={section.label}>
                <h2 className="mb-4 font-mono text-xs tracking-[0.22em] text-accent uppercase">
                  {section.label}
                </h2>
                <p className="text-lg leading-relaxed text-mute">{section.body}</p>
              </Reveal>
            ))}
          </div>

          <aside className="space-y-12">
            <Reveal>
              <h2 className="mb-5 font-mono text-xs tracking-[0.22em] text-mute uppercase">
                Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="mb-5 font-mono text-xs tracking-[0.22em] text-mute uppercase">
                Links
              </h2>
              {project.links.length > 0 ? (
                <ul className="space-y-3">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-4 border-b border-ink-line pb-3 text-sm transition-colors hover:text-accent"
                      >
                        {link.label}
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-500 group-hover:translate-x-0.5"
                        >
                          &#8599;
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-relaxed text-mute-dim">
                  Built in a private client repository, so there is no public
                  link. Happy to walk through the code and the architecture on a
                  call.
                </p>
              )}
            </Reveal>
          </aside>
        </div>
      </div>

      <section className="border-t border-ink-line px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-5xl">
          <Reveal as="h2" className="mb-10 font-mono text-xs tracking-[0.22em] text-mute uppercase">
            Highlights
          </Reveal>

          <StaggerGroup as="ul" className="grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2">
            {project.highlights.map((item) => (
              <li key={item} data-reveal-child className="bg-ink-soft p-7 lg:p-8">
                <span
                  aria-hidden="true"
                  className="mb-4 block h-px w-8"
                  style={{ background: project.accent }}
                />
                <span className="text-sm leading-relaxed text-mute">{item}</span>
              </li>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="border-t border-ink-line px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto flex max-w-5xl flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-mute uppercase">
              Next project
            </p>
            <Link
              href={`/work/${next.slug}`}
              className="text-balance-tight mt-4 block text-4xl font-medium transition-colors hover:text-accent lg:text-5xl"
            >
              {next.name}
            </Link>
          </div>

          <MagneticButton
            as="a"
            href={`mailto:${siteConfig.email}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink"
          >
            Start a project
            <span aria-hidden="true">&#8599;</span>
          </MagneticButton>
        </div>
      </section>
    </article>
  );
}

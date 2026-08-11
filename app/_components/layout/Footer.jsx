import Link from "next/link";
import { siteConfig } from "@/app/_lib/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-ink-line px-6 py-12 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-mute-dim">
          &copy; {new Date().getFullYear()} {siteConfig.name}. Built with
          Next.js, GSAP and Framer Motion.
        </p>

        <div className="flex items-center gap-6 text-sm">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="text-mute transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-mute transition-colors hover:text-accent"
          >
            Email
          </a>
          <Link href="/#work" className="text-mute transition-colors hover:text-accent">
            Work
          </Link>
        </div>
      </div>
    </footer>
  );
}

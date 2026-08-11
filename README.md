# Owais Khan — Portfolio

A motion-led portfolio site showing 2026 client and collaborative work, built
to be shown to prospective clients.

Live sections: hero, a scroll-pinned horizontal work reel, about, stack, and
contact — plus a full case-study page per project at `/work/[slug]`.

## Stack

- **Next.js 16** (App Router, `app/` at the repository root — no `src/`)
- **React 19**
- **Tailwind CSS v4** — design tokens declared with `@theme` in
  `app/_styles/globals.css`, no `tailwind.config.js`
- **GSAP + ScrollTrigger** — scroll choreography, the pinned horizontal work
  section, the marquee, and the stat counters
- **Framer Motion** — pointer-driven interaction: magnetic buttons, tilt
  cards, the custom cursor, the scroll progress bar, the mobile menu
- Plain JavaScript with `jsconfig.json` path aliases (`@/*`), flat
  `eslint.config.mjs`

## Project structure

```
app/
  _components/
    layout/   Navbar, Footer, SiteChrome
    home/     Hero, Work, ProjectPanel, About, Stack, Contact
    motion/   Reveal, StaggerGroup, KineticHeading, MagneticButton,
              TiltCard, Marquee, ScrollProgress, Cursor, Counter
    ui/       SectionHeading, Tag
  _data/      projects.js       — every project shown on the site
  _lib/       siteConfig.js     — name, contact, stack, services, stats
              gsap.js           — plugin registration + reduced-motion helper
  _styles/    globals.css       — @theme tokens and global rules
  work/[slug]/page.js           — case-study pages (statically generated)
  layout.js
  page.js
  icon.svg
docs/
  PROGRESS.md                   — why things are built the way they are
```

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Editing content

Everything visitor-facing lives in two files — no component edits needed for
routine updates:

- **`app/_lib/siteConfig.js`** — name, role, tagline, intro, about paragraphs,
  nav links, services, stack groups, marquee items, and the stat tiles.
- **`app/_data/projects.js`** — the project list. Each entry drives both its
  card in the work reel and its generated case-study page, so adding a project
  is one object; no route needs to be created.

### Project fields

| Field | Purpose |
| --- | --- |
| `slug` | URL segment for `/work/[slug]` |
| `name`, `tagline`, `summary` | Card and case-study headers |
| `problem`, `approach`, `outcome` | The three case-study body sections |
| `highlights` | Bullet list; the first three also show on the card |
| `stack` | Chips; the first four show on the card |
| `links` | `[{ label, href }]` — **leave empty for private client work** |
| `isPrivate` | Adds the "Client / private" badge and swaps the links block for a "happy to walk through it on a call" note |
| `accent` | Per-project colour used for the card glow and rules |
| `kind`, `role`, `year` | Metadata shown on the card and case study |

## Motion notes

- **Reduced motion is respected throughout.** Every animation checks
  `prefers-reduced-motion` and degrades to the *final* state rather than to a
  faster animation. `app/_lib/gsap.js` exports the helper.
- **Reveal elements are pre-hidden in CSS** (`[data-reveal]{opacity:0}`) so
  GSAP can fade them in without a flash of already-visible content. A
  `<noscript>` block in `app/layout.js` puts them back for visitors without
  JavaScript, so the page is never blank.
- **The horizontal work section only pins above `lg`** and only when reduced
  motion is off. Below that breakpoint the same markup lays out as an ordinary
  vertical stack with no JavaScript involved.
- **Scroll-frame updates write to the DOM directly**, not through React state
  — the work progress bar and the stat counters would otherwise re-render on
  every frame.

## Deployment

A standard Next.js app with no server-side data dependencies, environment
variables or database. It builds to fully static output (`/` and every
`/work/[slug]` are prerendered), so it deploys as-is to Vercel, Netlify or any
static host.

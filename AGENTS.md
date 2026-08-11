<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project: Owais Khan — Portfolio

A motion-led portfolio site showing 2026 work to prospective clients. Static,
no database, no environment variables, no API routes.

**Read `README.md` first** — it covers the stack, the folder layout, and the
two content files that drive every page. **`docs/PROGRESS.md`** records why
specific decisions were made; check it before "simplifying" any of the motion
code, because several things that look redundant are load-bearing.

## Repository conventions

These match the rest of the owner's repositories. Follow them rather than
framework defaults:

- **No `src/` directory.** `app/` sits at the repository root.
- **Underscore-prefixed private folders** inside `app/`: `_components`,
  `_lib`, `_data`, `_styles`. These are excluded from routing by Next.js.
- **Components grouped by feature**, not by type: `_components/home/`,
  `_components/layout/`, `_components/motion/`, `_components/ui/`.
- **Plain JavaScript**, not TypeScript. `jsconfig.json` provides the `@/*`
  alias; import as `@/app/_components/...`.
- **Tailwind v4 via `@tailwindcss/postcss`** with `@theme` tokens in
  `app/_styles/globals.css`. There is no `tailwind.config.js` and one should
  not be added.
- Flat `eslint.config.mjs`, `next.config.mjs`, `postcss.config.mjs`.
- `CLAUDE.md` is a one-line `@AGENTS.md` include.

## Content lives in data files, not components

Adding or editing a project means editing `app/_data/projects.js` only. Each
entry generates both its card in the work reel and its case-study page via
`generateStaticParams`. Never hard-code a project into a component, and never
create a route by hand under `app/work/`.

Site-level copy (name, tagline, about, services, stack, stats) lives in
`app/_lib/siteConfig.js`.

## Things most likely to bite you

- **Private client projects must keep `links: []`.** Those repositories are
  private; a link renders a 404 for the clients this site exists to impress.
  `isPrivate: true` swaps the links block for an offer to walk through the
  code on a call. Do not "fix" the missing links by adding repo URLs.
- **`[data-reveal]` elements are pre-hidden at `opacity: 0` in CSS.** That is
  deliberate — GSAP fades them in from an effect that runs after first paint,
  so without the pre-hide there is a visible flash. If you remove the GSAP
  that reveals them, they stay invisible forever. The `<noscript>` block in
  `app/layout.js` is the no-JS safety net and must stay in sync.
- **Never call `setState` on a scroll-frame callback.** The work progress bar
  and the stat counters write `textContent`/`style` directly through refs
  because a state update per frame re-renders every project card. ESLint's
  `react-hooks/set-state-in-effect` rule will also reject the naive version.
- **The pinned horizontal section measures itself lazily.** `distance()` is a
  function and `invalidateOnRefresh: true` is set so ScrollTrigger re-measures
  after resize and late font loads. Capturing the width once leaves the last
  card unreachable — the failure is silent and only shows at certain widths.
- **The track is capped with `lg:max-h-[34rem]` and `lg:min-h-0 lg:flex-1`.**
  That combination is what keeps cards inside one viewport on short laptop
  screens; a pinned section whose content overflows the viewport cannot be
  scrolled to.
- **`motion.create()` must not be called during render.** `MagneticButton`
  keeps a module-scope map of motion components; building the type inline
  remounts the element on every render.

## Verifying a change

There is no test suite. Verify visually:

```bash
npm run build && npm run start   # then screenshot with Playwright
```

Chromium is preinstalled in this environment at
`/opt/pw-browsers/chromium-*/chrome-linux/chrome`. Check at **1440x900 and
1440x768** (the short viewport is where the pinned section breaks first), at
**390x844** (the section must fall back to a vertical stack), and with
**reduced motion forced on** (nothing may be left at `opacity: 0`).

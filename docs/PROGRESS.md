# Progress log

Chronological record of what was built and why. The reasoning below is not
visible in the code, so read this before reverting anything that looks
redundant.

---

## 1. Repository scan to establish conventions (2026-08-11)

Before writing any code, twelve of the owner's 2026 repositories were cloned
and their structure compared, so this project would match the existing house
style rather than framework defaults.

What the scan established, consistent across the Next.js repositories
(`Stocks-RSI-Display`, `merdian-consulting`, `ecommerce-reactive-chatbot`,
`the-wild-oasis`, `Hotel-Website`, `windows-app-stocks-RSI`):

- `app/` at the repository root, **never** a `src/` directory
- Underscore-private folders: `app/_components`, `_lib`, `_data`, `_styles`
- Components grouped by feature (`_components/home/`, `/layout/`, `/admin/`)
- Plain JavaScript with `jsconfig.json` (`@/*` → `./*`), not TypeScript
- Tailwind v4 through `@tailwindcss/postcss`, `@theme` tokens in
  `globals.css`, no `tailwind.config.js`
- Flat `eslint.config.mjs`, `next.config.mjs`, `postcss.config.mjs`
- `AGENTS.md` with a `CLAUDE.md` that is a one-line `@AGENTS.md` include

All of the above is reproduced here.

## 2. Which projects are shown, and why

Scope was "2026 work from repositories I own or collaborate on". Applying
that gave three groups:

**Included (7).** Real shipped products: Offline Petrol Pump Manager, Petrol
Pump Management Software, SAAMJ Store, E-commerce Reactive Chatbot, Store AI
Agent, PSX RSI Dashboard, Meridian Digital Consulting.

**Excluded — course follow-alongs.** `the-wild-oasis`, `Hotel-Website`,
`Hotel-Management-App`, `react-pizza` and `Pizza_Made_BY_US` are all builds
of the same well-known React course projects. They were left out by explicit
decision: for a client-facing site, seven real products read stronger than
twelve entries where five are recognisable tutorial output. They can be added
back by appending to `app/_data/projects.js` — nothing else needs to change.

**Excluded — practice.** `practice-react`, `test`.

**Folded into other entries.** `Pump-manager-releases` (public releases and
licence block-list repo) is described inside the Offline Petrol Pump Manager
case study rather than listed separately, and `saam-s-store-client1` is
described as the second deployment inside the SAAMJ Store entry, since neither
is a separate product.

### Private repositories are listed without links

Four of the projects live in private repositories. They are shown with an
`isPrivate: true` flag, which renders a "Client / private" badge and replaces
the links block with an offer to walk through the code on a call.

This is deliberate: the audience is prospective clients, and a repo link that
404s for them is worse than no link. **Do not add GitHub URLs to these
entries.**

> **Accuracy caveat.** The private repositories could not be read while
> building this — the session was scoped to a single owner and cross-owner
> repository access was refused. Their case-study copy is reconstructed from
> an earlier portfolio build plus the public `Pump-manager-releases` README,
> so the *technical claims in those four entries should be checked by the
> owner before the site is shown to anyone.* The three public entries
> (chatbot, AI agent, PSX dashboard, Meridian) were written from their actual
> source and READMEs.

## 3. Design direction

Dark editorial: near-black surfaces, oversized tight-tracked headings, a
single electric-lime accent, per-project accent colours for the cards, and a
fine grain overlay so large flat dark areas do not band on cheap displays.

Deliberately distinct from the earlier portfolio attempt (indigo, card grid),
since the brief was to build fresh rather than restyle.

## 4. Motion decisions

**GSAP owns scroll. Framer Motion owns the pointer.** Splitting them this way
avoids two libraries fighting over the same properties on the same element.

- `Reveal` / `StaggerGroup` — GSAP ScrollTrigger entrances
- `KineticHeading` — word-by-word masked rise; the split is done in JSX rather
  than by mutating the DOM after mount, so server and client markup match (no
  hydration mismatch) and the full sentence stays available to screen readers
  via an `sr-only` copy
- `Work` — the pinned horizontal reel, described below
- `Marquee`, `Counter` — GSAP
- `MagneticButton`, `TiltCard`, `Cursor`, `ScrollProgress`, mobile menu —
  Framer Motion

### The pre-hide is load-bearing

`globals.css` sets `[data-reveal] { opacity: 0 }`. GSAP reveals those elements
from an effect that runs *after* the browser has already painted, so without
the pre-hide there is a visible flash of content at full opacity snapping to
invisible. The same pattern is used in `merdian-consulting`.

The cost is that a visitor with JavaScript disabled would see nothing, so
`app/layout.js` carries a `<noscript>` block that unhides them. If you change
one, change the other.

### Reduced motion degrades to the final state

Every animation checks `prefers-reduced-motion` and, when set, jumps
to the finished state instead of playing a shorter version. Verified in a
Playwright run with `reducedMotion: "reduce"`: 24 reveal elements, 0 left
below full opacity.

## 5. Bugs found and fixed during the build

1. **`TiltCard` highlight did not track the pointer.** The gradient was built
   by interpolating `motionValue.get()` into a template string, which reads
   the value once at render and never again. Fixed by passing the position
   down as CSS custom properties bound to the motion values.

2. **`MagneticButton` remounted on every render.** `motion.create(tag)` was
   being called during render, producing a new component *type* each pass, so
   React unmounted and remounted the element instead of updating it — losing
   focus and restarting the spring. Fixed with a module-scope map of motion
   components.

3. **Three `setState`-in-effect violations** (`Counter`, `Cursor`, and the
   work progress bar), all caught by `react-hooks/set-state-in-effect` under
   React 19. Each was a real problem, not a lint technicality:
   - `Counter` was re-rendering per animation frame — now writes
     `textContent` through a ref.
   - The work progress bar was re-rendering all seven project cards on every
     scroll frame — now writes `style.width` and `textContent` through refs.
   - `Cursor` used `useState` for client-only pointer detection — now uses
     `useSyncExternalStore`, which is the supported way to render nothing on
     the server and take over on hydration without a mismatch.

4. **The section eyebrow was clipped behind the fixed navbar.** The pinned
   work section is exactly one viewport tall with vertically centred content,
   so centring alone tucked the "01 / SELECTED WORK" label under the header.
   Fixed with `lg:pt-20` on the pinned container.

5. **The pinned section overflowed short viewports.** At 1440x768 the cards
   ran past the bottom of the pinned viewport, and a pinned section cannot be
   scrolled internally, so the bottom of the cards was unreachable. Fixed by
   letting the track absorb the leftover height (`lg:flex-1 lg:min-h-0`) with
   a `lg:max-h-[34rem]` cap so it does not stretch absurdly on tall screens.

### The horizontal pin measures lazily on purpose

In `Work.jsx` the scroll distance is a function (`distance()`) and
`invalidateOnRefresh: true` is set, plus a `ScrollTrigger.refresh()` once
`document.fonts.ready` resolves. Capturing `scrollWidth` once at mount leaves
the final card unreachable after any resize or late font load — and it fails
silently, so it only shows up at particular window widths.

## 6. Verification performed

`npm run lint` and `npm run build` both clean; `/` and all seven
`/work/[slug]` pages prerender statically. Then, against the production
build in headless Chromium:

| Check | Result |
| --- | --- |
| Hero, work reel, about, stack, contact at 1440x900 | renders correctly |
| Pinned reel reaches the last card, 1440x900 and 1440x768 | last card fully on screen, progress reads 07/07 |
| Cards fit vertically inside the pin at 768px tall | 202–688px of a 768px viewport |
| Section eyebrow vs fixed header | eyebrow at 147px, header ends at 73px |
| Mobile 390x844 | reel falls back to a vertical stack |
| Reduced motion forced | 24 reveal elements, 0 hidden |
| Case-study pages, public and private variants | both render; private shows the no-link note |
| Console and page errors | none |

**Not verified:** real-device touch behaviour, Safari and Firefox (only
Chromium was available), and the accuracy of the four private-repository
case studies — see the caveat in section 2.

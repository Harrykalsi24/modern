# Build this site

This folder is https://demo.codeandchill.store/norda/ converted to a Next.js project (App Router) with Tailwind
CSS v4: its home page.
The markup and the styles are the site's, so every page already **looks** like
the original when nothing moves. What it doesn't have is the site's JavaScript:
4 scripts of the site's own (3 touch the page; using GSAP, ScrollTrigger, Lenis, jQuery)
drive its loaders, text reveals, scroll effects, smooth scrolling, menus,
sliders and hover states, and none of that runs here yet.

Your job, in this order:
1. **Make it behave like the original**: rebuild what the site's JavaScript does
   as this project's own React code, one script at a time, each checked against
   the live site.
2. **Make it a clean project**: shared components, content in one place, readable
   design tokens, nothing pointing back to the original site or its builder.
3. **Make it the owner's**: ask what to change, and change it.

"Like the original" is measured, not judged by eye: the same layout and page
length at every scroll position and width (390, 1024 and 1440px), the same
animations starting at the same moments with the same values, the same hover and
click states, and no errors or failed requests the original doesn't have. "It
builds" or "the code looks right" is not done. `npm run check` decides.

## Start

```
npm install
npm run dev          # http://localhost:3764
npm run check        # in another terminal: every page against demo.codeandchill.store
```

Run `npm run check` once before changing anything and keep its output: it's the
baseline. Differences there now are what's missing (mostly motion). Chrome or
Edge must be installed for the checks (`CHROME_PATH` points at another browser).

## What's in this folder

| Path | What it is | Edit it? |
| --- | --- | --- |
| `app/` | The pages, `layout.tsx` and `globals.css` (the site's base styles, tokens and the rules Tailwind utilities can't express) | Yes |
| `components/` | One folder per section, components for repeated items | Yes |
| `components/interactions/` | Where the rebuilt behavior goes (create it) | Yes |

| `public/` | Images, fonts, video and other media, all local | Yes |
| `scripts/check.mjs` | `npm run check`: every page against the original at three widths | No |
| `scripts/check-motion.mjs` | `npm run check:motion`: one section's screenshots, motion, hover and click states against the original | No |
| `.livery-build/handoff/original/` | The site's own scripts, made readable: the source of truth for what to rebuild | Never (read only) |
| `.livery-build/handoff/pages/`, `.livery-build/handoff/original/page.html` | Each page's HTML exactly as the site sends it, before scripts run | Never |
| `.livery-build/site/` | The scan: 1 HTML, CSS, JS and JSON files the page loads, as the site sent them, libraries included | Never |
| `.livery-build/site/assets.json` | Every file the page loads (1), with its URL, type and size | Never |
| `.livery-build/recordings/` | What the live page does, measured in Chrome: motion, GSAP tweens, Web Animations, hover and click states (see its README) | Never |
| `.claude/skills/rewrite-site-js/` | How to rebuild the scripts, and `inventory.md`: every script, what it touches, in order | Only the inventory's Status column |
| `.claude/skills/check-against-original/` | How to run and read both checks | No |

`.livery-build/` is reference. Nothing in the project may import, fetch or `<script>`
anything from it, and Tailwind is told to ignore it (`@source not` in the CSS).
The project must build and run the same with `.livery-build/` deleted: copy what you
use (a model, a shader, a texture) into the project.

## Where the code goes

Rebuilt code follows this layout (create folders as you need them):

```
app/                              routes and layouts (server components)
components/
  <section>/                      the page's sections, as converted (server components)
  interactions/                   DOM behavior, one effect per file ("use client"),
    HeroTextReveal.tsx            rendered by the section it belongs to
    MenuToggle.tsx
  scenes/                         3D and canvas: one folder per scene
    <Scene>/
      <Scene>.tsx                 "use client": the <canvas>, sizing, mounting
      index.ts                    next/dynamic(() => import("./<Scene>"), { ssr: false })
lib/
  motion/                         shared by the effects, created once
    gsap.ts                       gsap + registerPlugin(ScrollTrigger, …), the site's eases
    smooth-scroll.ts              the one Lenis instance, synced with ScrollTrigger
  scenes/
    <scene>/                      framework-free: no React in here
      create.ts                   createScene(canvas, options) → { resize, update, dispose }
      materials.ts                materials and their uniforms
      assets.ts                   loaders: models, textures, environment, decoders
  hooks/                          small shared hooks (useReducedMotion, useInView…)
shaders/
  <scene>/
    <name>.vert.ts                export default /* glsl */ `…` (a TS module: no loader config)
    <name>.frag.ts
    <name>.wgsl.ts                WebGPU shaders the same way
public/
  3d/<scene>/                     models (.glb, .gltf + .bin), textures, .hdr/.exr, .ktx2
  3d/decoders/                    Draco, Basis/KTX2 and Meshopt decoders, copied from node_modules
content/site.json                 every text, link and image path
styles/tokens.css                 colors, fonts, sizes as named variables (@theme)
```

- An effect that belongs to one section lives in `components/interactions/` and is
  rendered by that section; anything two effects share (the GSAP setup, the
  smooth scroller, a custom ease, a pointer tracker) goes in `lib/motion/`.
- A scene's rendering code is plain TypeScript in `lib/scenes/<scene>/` (easy to
  read next to the original, testable, no re-renders); its React component only
  creates the canvas, calls `createScene`, forwards resize, scroll and pointer,
  and calls `dispose()` in its cleanup.
- Name files after what they do on the page (`ProjectsSlider`, `HeroWater`),
  not after the original's file names (`inline-12`, `chunk-4f2a`).

## Ground rules

- **Behavior comes from the original, not from taste.** Copy durations, easings,
  delays, staggers, distances, breakpoints and trigger points from the scripts and
  the recordings. Don't add effects the site doesn't have, and don't drop ones it has.
- **Keep the site's class names and ids on the elements** while anything (CSS or
  a script you're rebuilding) still looks them up. The first class on each
  element and every class in inventory.md are hooks; the rest are Tailwind
  utilities.
- **Server components by default.** Only the interaction components are client
  components (`"use client"`), small, rendered by the section that owns them.
- **Every effect cleans up after itself**: one `useEffect` that returns a cleanup
  removing listeners, observers, timers, animation frames, tweens and
  ScrollTriggers (`gsap.context()` + `revert()`), and classes, styles and
  elements it added. React runs effects twice in development.
- **No `window`, `document`, dates or random values during render**: hydration
  errors are console errors, and the check fails on them.
- **Libraries from npm**, at the major version the site used (look in
  `.livery-build/site/assets.json` and the files' headers): `gsap` (with
  `ScrollTrigger`, `SplitText`… from `gsap/…`), `lenis`, `swiper`, `split-type`,
  `three`, `@babylonjs/core`, `ogl`, `pixi.js`. No CDN script tags. jQuery code
  becomes plain DOM code.
- **Nothing loads from demo.codeandchill.store or the builder's hosts** when you're done: fonts,
  images and data are in `public/` (the check lists requests to other sites).
- **Don't skip analytics by accident, skip it on purpose**: tracking, consent
  banners, chat widgets and A/B tests are not rebuilt (mark them `not needed`).
- **One change, one check.** Small steps, each checked, beat a big rewrite that
  fails in ways you can't trace.
- Don't change `scripts/check*.mjs` to make a check pass, and don't raise the
  tolerance to hide a difference: fix the project or report the difference.

## The work

### 1. Look before you change anything

- Open https://demo.codeandchill.store/norda/ in a browser and use it: load it fresh, scroll slowly to the bottom
  and back up, hover everything that looks interactive, open the menu, resize
  across the breakpoints. Write down every effect: trigger,
  elements, what changes.
- Read `.claude/skills/rewrite-site-js/inventory.md`: the site's scripts, what
  each looks up and switches, and the components with its elements.
- Compare the page's HTML in `.livery-build/handoff/` with the live DOM (DevTools):
  what the scripts add or change (split text, cloned marquee items, a cursor,
  inline styles) is what you'll rebuild.

### 2. Rebuild the behavior (the rewrite-site-js skill)

Follow `.claude/skills/rewrite-site-js/SKILL.md`: one script at a time, in the
inventory's order. For each: read it all, write down what it does, take a
baseline with `npm run check:motion`, write it as a client component in
`components/interactions/`, check it, mark it in the inventory. Order matters:
- **Page-wide first**: smooth scrolling (one Lenis instance driving
  ScrollTrigger), a page loader or intro others wait for, a custom cursor.
- **Then each section** from the top of the page down.
- **Then states**: hover and click effects, the menu, modals, tabs, accordions.
- Scripts with no elements on the page last: often helpers of another script or
  code for pages that weren't exported.

### 3. Organize

Only once the page behaves like the original (and with the check passing after
every step):
- One `Header` and one `Footer` shared by every page.
- One component per section, named for what it is (`Hero`, `Work`, `Contact`).
- Repeated items (cards, list rows, logos) as one component with props, mapped
  over data. Builders often keep one copy of a section per breakpoint, hidden
  with CSS: merge them into one responsive component only when the check stays
  green at all three widths.
- Delete dead code: components nothing renders, CSS rules nothing matches,
  unused images in `public/`.

### 4. Content and design tokens

- Every text, link, image path, alt text and page title in `content/site.json`,
  read by the components (typed, one place for the owner to edit).
- Colors, fonts, font sizes and spacing that repeat as tokens in
  `styles/tokens.css` (CSS variables with readable names: `--color-ink`,
  `--font-display`), exposed to Tailwind with `@theme`. Only the ones used.
  The builder's variables were already renamed neutrally (`--ui-*`, `ui-*`
  classes, `data-layer`); give the ones that stay readable names.

### 5. Remove what points back

Badges ("Made in …", "Built with …"), template and "remix" buttons, the
builder's editor attributes, links to demo.codeandchill.store (pages that were exported link to
their route; ones that weren't: ask the owner), and the original's analytics.

### 6. Make it the owner's

Ask what to change: name, logo, projects, photos, colors, links, contact
details, pages to add or remove. Change them in `content/site.json` and the
tokens first. After that, `npm run check` stops being the target (the content
is now different on purpose): use it for errors and failed requests, and the
screenshots to keep the layout's quality.

## Checking

- `npm run check`: every page at 390, 1024 and 1440px. Page length,
  screenshots down the page (against the original's own variation), text that's
  there but invisible, console errors, failed requests, requests to other sites.
  `npm run check -- --page about --width 390` for one (`--page home` for `/`).
  Differences go in `.check/<page>/` as `-original.png`, `-project.png` and
  `-diff.png`: look at the images.
- `npm run check:motion -- --page <page> --section "<selector>" --classes a,b`:
  one section, and how the elements with those classes move (opacity,
  transform, clip-path…) at each scroll position; `--interact` replays the
  hover and click states recorded on the live site. Report in `.check/motion/`.
- `npm run build` and `npx tsc --noEmit`.

What failures usually mean:
- **Page length differs**: a pinned section isn't pinned yet (ScrollTrigger adds
  its scroll distance), a smooth scroller's spacer is missing, a section's height
  depends on JavaScript, or a font hasn't loaded when ScrollTrigger measures
  (`ScrollTrigger.refresh()` after `document.fonts.ready` and `load`).
- **Invisible text**: a reveal (opacity 0, clip-path, lines split and pushed
  down) whose script isn't rebuilt, or one that starts but never finishes.
- **Screenshots differ at one position only**: an effect tied to that scroll
  position (parallax, sticky, a counter, a color change).
- **Console errors**: hydration (render reads the browser), a GSAP plugin used
  before `registerPlugin`, an effect without cleanup running twice.
- **Requests to other sites**: a font, image or script still on demo.codeandchill.store or a CDN.

## Done means

- [ ] Every row of the inventory is `rebuilt in …` or `not needed (why)` (or
      `stuck`, reported to the owner with what differs).
- [ ] `npm run check` passes on every page at every width.
- [ ] `npm run check:motion -- --widths 1440,1024,390 --interact` passes on every page.
- [ ] `npm run build` and `npx tsc --noEmit` pass; no console errors or warnings
      in the browser.
- [ ] Nothing imports or loads `.livery-build/`, demo.codeandchill.store or a CDN.
- [ ] The code follows "Where the code goes".
- [ ] Shared Header and Footer, one component per section, content in
      `content/site.json`, tokens in `styles/tokens.css`.
- [ ] Checked by hand once next to the original: scroll down and back up, hover,
      click, resize, reload in the middle of the page.

Say which checks you ran and what they reported; never say it matches without
running them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# How demo.codeandchill.store is built

A short tour of https://demo.codeandchill.store/norda/, as this folder has it: how the layout is put together, the type and colour, what moves and what makes it move. Every link opens the file it's about, so you can read along.

## At a glance

- **Its scripts use** GSAP, ScrollTrigger, Lenis and jQuery.
- **3 sections**, top to bottom, each a component in [`components/`](<components/>).
- **The layout changes at** 481px.
- **Set in** Instrument Sans, DM Mono and Anton (9 font files in [`public/`](<public/>)).
- **4 scripts of its own** drive what moves; [`inventory.md`](<.claude/skills/rewrite-site-js/inventory.md>) lists them.
- **It loads 1 file** (0.0 MB).

## The page, top to bottom

The page file is [`app/(home)/page.tsx`](<app/(home)/page.tsx>). It renders these sections in order:

1. **Nav** ([`components/layout/Nav.tsx`](<components/layout/Nav.tsx>)). Moved by `inline-3.js`.
2. **MainContentSection** ([`components/home/MainContentSection.tsx`](<components/home/MainContentSection.tsx>)). Moved by `index-DIo1gln0.js`.
3. **ContactSection** ([`components/home/ContactSection.tsx`](<components/home/ContactSection.tsx>)).

## The layout

The page is laid out with flexbox and CSS grid in roughly equal measure: 40 flex containers and 53 grids.

The grids it uses most:

- `grid-template-columns: minmax(0, 1fr)`
- `grid-template-columns: repeat(3,minmax(0,1fr))`
- `grid-template-columns: 74% 26%`

It changes shape at 481px: in the components these are the `min-[…]:` and `max-[…]:` prefixes (or `sm:`, `md:`, `lg:`), in the CSS the `@media` rules. Resize the browser across them to watch it happen.

56 sizes use `clamp()`, so they scale smoothly with the window between those steps.

## Type and colour

The type is **Instrument Sans**, **DM Mono** and **Anton**, declared in [`app/globals.css`](<app/globals.css>), with the font files themselves in [`public/`](<public/>).

The colours used most, in order: `#6f7a64`, `#4a5543`, `#cbbfae`, `#8f8272`, `#d6ccbd`, `#b3a58f`.

## What moves, and what moves it

In CSS alone: 73 transitions (hover states, fades, the small things).

The rest is JavaScript. This folder has the markup and styles but not this code yet: the readable copies are reference, for rebuilding it.

- [`index-DIo1gln0.js`](<.livery-build/handoff/original/norda/assets/index-DIo1gln0.js>) (10597 lines, from a file of the site): uses GSAP, ScrollTrigger, Lenis and jQuery; listens for `change`, `matchMediaInit`, `matchMediaRevert` and `matchMedia`; switches `.pin-spacer`, `.is-loaded` and `.has-img`; touches [`page.tsx`](<app/(home)/page.tsx>), [`ArrivalsSection.tsx`](<components/home/ArrivalsSection.tsx>) and [`CategoriesSection.tsx`](<components/home/CategoriesSection.tsx>).
- [`inline-1.js`](<.livery-build/handoff/original/inline-1.js>) (4 lines, from inline script 1 on the page): switches `.js` and `.coarse`.
- [`inline-2.js`](<.livery-build/handoff/original/inline-2.js>) (196 lines, from inline script 2 on the page): listens for `popstate`, `hashchange` and `message`; uses timers; switches `.cc-framed` and `.aria-current`; touches [`page.tsx`](<app/(home)/page.tsx>).
- [`inline-3.js`](<.livery-build/handoff/original/inline-3.js>) (33 lines, from inline script 3 on the page): listens for `load` and `resize`; uses timers; switches `.--cc-lift`, `.fixed` and `.sticky`; touches [`page.tsx`](<app/(home)/page.tsx>) and [`Nav.tsx`](<components/layout/Nav.tsx>).

What those scripts actually do on the live page (durations, easings, start and end values) was measured in Chrome: [`.livery-build/recordings/`](<.livery-build/recordings/>).

## How the menu opens

[`index-DIo1gln0.js`](<.livery-build/handoff/original/norda/assets/index-DIo1gln0.js>) opens it on `change`, `matchMediaInit` and `matchMediaRevert`: it adds or removes `.pin-spacer`, `.is-loaded` and `.has-img` on the elements in [`app/(home)/page.tsx`](<app/(home)/page.tsx>) and [`components/home/ArrivalsSection.tsx`](<components/home/ArrivalsSection.tsx>), and the CSS does the rest.

## Read next

- [`.livery-build/handoff/`](<.livery-build/handoff/>): the site's own scripts made readable, and its HTML as the server sends it.
- [`.livery-build/site/assets.json`](<.livery-build/site/assets.json>): every file the page loads, with its size.
- [`AGENTS.md`](<AGENTS.md>): how to finish the project with Claude Code (or any coding agent).

---
name: check-against-original
description: Compare this project, running locally, with the live site it was made from (https://demo.codeandchill.store/norda/): page length, screenshots down every page at phone, tablet and desktop width, invisible text, console errors, failed requests, how chosen elements move, and hover and click states. Use after any change to markup, styles or interactions, and before saying the site is done.
---

# Checking the project against the live site

Two checks. Both play the live site and this project in headless Chrome (or
Edge; `CHROME_PATH` picks another browser) and only count what the project does
differently: the live site's own errors, loops and clocks aren't the project's.
Both start from the dev server on port 3764 (`npm run dev`); `npm run check`
starts it itself when it isn't running.

## 1. Every page, every width: `npm run check`

`scripts/check.mjs`. For each page (`/`) at 390, 1024 and 1440px:
the page's length, screenshots at 0, 25, 50, 75 and 100% down (the original is
played twice, so what changes on its own isn't counted), text that's there but
can't be seen, console errors, failed requests, and requests to other sites.

- One page or width: `npm run check -- --page about --width 390` (`--page home`
  for the home page). Another tolerance: `--tolerance 5` (percent of pixels).
- What differs goes in `.check/<page>/`: `<width>-<position>-original.png`,
  `-project.png` and `-diff.png`. **Look at the images**, not only the numbers.
  `.check/report.json` has every problem with the page's file.

Reading it:
- **Page length differs**: a section is missing or has the wrong height, a pinned
  section isn't pinned (ScrollTrigger adds its scroll distance), or a smooth
  scroller's spacer is missing. Compare the screenshots from the top: the first
  one that differs points at the section.
- **Invisible text**: text the site reveals with a script (opacity 0, clipped,
  split into lines) whose reveal hasn't been rebuilt, or that never ran.
- **Requests to other sites**: fonts, images or scripts still loading from the
  original's hosts. Download them into `public/` and point to them.
- **Canvases that draw differ** ("webgl2 ×1" on the original, "none" here): a
  3D or canvas scene isn't rebuilt yet, fails to start (look for its error in
  the console), or uses another kind of context than the site (WebGL instead of
  WebGPU). Both pages run in the same software-rendered Chrome, so a scene
  that draws on the original can draw here.
- **Console errors**: hydration mismatches (`window`, dates or random values
  read during render), a library used before it's registered, an effect without
  cleanup running twice.

## 2. Sections, motion and interactions: `npm run check:motion`

`scripts/check-motion.mjs`, for the details of one part of a page:

- `npm run check:motion -- --page about --section ".hero" --classes hero-title,hero-image`
  screenshots that section at each scroll position and samples how the elements
  with those classes move (opacity, transform, clip-path, visibility, translate,
  scale, rotate), on both pages. `--section` can be repeated.
- `--widths 1440,1024,390` (default 1440,390); `--min 0.95` for another pass mark
  (default 0.97 of the pixels the same).
- Canvases and videos are hidden in both screenshots (they change with time, not
  with the code); `--mask none` compares them too, `--mask "canvas, video, .ticker"`
  hides more.
- `--interact` plays every hover and click recorded on the live site
  (`.livery-build/recordings/interactions.json`) on both pages and compares the states of
  the parts that change; `--interact menu-button,card` plays only the ones whose
  element has one of those classes. A state that ends differently fails it.
- The report is `.check/motion/report.md` with `-live.png`, `-project.png` and
  `-diff.png` per view. Moving properties that differ are listed without
  failing the check: they're where an animation "looks off" (wrong easing,
  start, distance or duration).

## When it passes

Exit code 0: no errors or failed loads the live site doesn't have, every view
within tolerance, and every hover and click ends like the live site's.

## Notes

- The live site changes over time, and some content is live (dates, counters,
  random images, "latest posts"): a difference there isn't the project's. Compare
  the diff with both screenshots before changing code.
- Animations are caught mid-way; a 1–2% difference in a view with motion is
  normal. A view that's very different means something is missing, hidden or
  moved: start there.
- A check can't feel timing: after it passes, scroll the page by hand next to the
  original once.

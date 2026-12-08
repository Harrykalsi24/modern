#!/usr/bin/env node
// Compares this project, running locally, with the live site it was exported
// from. Used by the rewrite-site-js skill after each change.
//
//   npm run dev                       (in another terminal)
//   npm run check:motion                     the whole home page
//   npm run check:motion -- --page about --section ".about" --classes about-para,about-title
//   npm run check:motion -- --mask none          (canvases and videos are hidden in the screenshots by default)
//   npm run check:motion -- --interact           (plays the hover and click states recorded on the live site)
//
// For each page it notes console errors, uncaught exceptions and requests that
// fail; then at each scroll position it screenshots the page (or the section)
// and samples the moving properties of the classes given (opacity, transform,
// clip-path, visibility): an animation that runs differently shows up there even
// when a still frame matches. Only what the project does differently counts:
// the live site's own errors aren't the project's.
//
// The report goes to .check/motion/report.md (and .json), with screenshots and
// diff images. It exits with 1 when the project has errors or failed loads the
// site doesn't, or a view differs more than --min (default 0.97).

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at === -1 ? fallback : args[at + 1];
};
const many = (name) => args.flatMap((a, i) => (a === `--${name}` ? [args[i + 1]] : []));

// --page about (or /about; home for the home page) compares that page.
const PAGE_ARG = opt("page", "home").replace(/^[A-Za-z]:[\\/].*?[\\/]Git[\\/]/, "/").replace(/\\/g, "/");
const PAGE = PAGE_ARG === "home" || PAGE_ARG === "/home" ? "/" : "/" + PAGE_ARG.replace(/^\/+/, "");
const LIVE = opt("live", new URL(PAGE, "https://demo.codeandchill.store/norda/").href);
const LOCAL = opt("local", new URL(PAGE, "http://localhost:3764/").href);
const WIDTHS = opt("widths", "1440,390").split(",").map(Number);
const SECTIONS = many("section");
const CLASSES = (opt("classes", "") || "").split(",").filter(Boolean);
const MIN = Number(opt("min", "0.97"));
// Hidden in both screenshots: they change with time (a WebGL scene, a video), not
// with the code. Hidden, not painted over: what's drawn on top of them still counts.
const MASK = opt("mask", "canvas, video");
const OUT = opt("out", ".check/motion");
// --interact [classes]: plays the hover and click states recorded on the live
// site, on both pages (all of them, or the ones whose element has one of the classes).
const INTERACT_AT = args.indexOf("--interact");
const INTERACT = INTERACT_AT === -1 ? null : args[INTERACT_AT + 1] && !args[INTERACT_AT + 1].startsWith("--") ? args[INTERACT_AT + 1].split(",").map((c) => c.replace(/^\./, "")) : [];
const RECORDED = ".livery-build/recordings/interactions.json";
const VIEWS = [0, 0.25, 0.5, 0.75, 1];
const PROPS = ["opacity", "transform", "clipPath", "visibility", "translate", "scale", "rotate"];

if (!LIVE) {
  console.error("No live URL: pass --live <url>.");
  process.exit(2);
}

function chrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) {
    console.error("No Chrome or Edge found: set CHROME_PATH to the browser's path.");
    process.exit(2);
  }
  return found;
}

/**
 * Scrolls the page to a share of its height (0 to 1). Pages that scroll inside a
 * container of their own (smooth-scroll sites: the window doesn't move) scroll
 * that container instead.
 */
const SCROLL_TO = `(share) => {
  const doc = document.scrollingElement || document.documentElement;
  let box = doc;
  if (doc.scrollHeight - innerHeight < 50) {
    let most = 0;
    for (const el of document.querySelectorAll("body *")) {
      const extra = el.scrollHeight - el.clientHeight;
      if (extra > most && el.clientHeight > innerHeight / 2 && /auto|scroll|overlay/.test(getComputedStyle(el).overflowY)) {
        box = el;
        most = extra;
      }
    }
  }
  const y = Math.round((box.scrollHeight - box.clientHeight) * share);
  box.scrollTop = y;
  if (window.lenis && typeof window.lenis.scrollTo === "function") window.lenis.scrollTo(y, { immediate: true, force: true });
}`;

/** The moving properties of the first few elements of each class. */
const SAMPLE = `({ classes, props }) => {
  const out = {};
  for (const cls of classes) {
    let els = [];
    try { els = [...document.querySelectorAll("." + CSS.escape(cls))].slice(0, 4); } catch {}
    els.forEach((el, i) => {
      const s = getComputedStyle(el);
      for (const p of props) out[cls + "#" + i + " " + p] = s[p];
    });
  }
  return out;
}`;

async function play(page, url, width, label) {
  const errors = [];
  const failed = [];
  const onConsole = (m) => m.type() === "error" && errors.push(m.text().slice(0, 300));
  const onError = (e) => errors.push(e.message.slice(0, 300));
  const onResponse = (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`);
  const onFailed = (r) => !/ERR_ABORTED/.test(r.failure()?.errorText ?? "") && failed.push(`${r.failure()?.errorText} ${r.url()}`);
  page.on("console", onConsole);
  page.on("pageerror", onError);
  page.on("response", onResponse);
  page.on("requestfailed", onFailed);
  const views = [];
  try {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(url, { waitUntil: "load", timeout: 120_000 });
    // Next.js's dev badge isn't part of the page.
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" }).catch(() => {});
    await page.waitForTimeout(5_000);
    const shotOptions = { animations: "disabled", timeout: 15_000, ...(MASK !== "none" ? { style: `${MASK} { visibility: hidden !important; }` } : {}) };
    for (const at of VIEWS) {
      await page.evaluate(`(${SCROLL_TO})(${at})`);
      await page.waitForTimeout(1_000);
      const sample = CLASSES.length ? await page.evaluate(`(${SAMPLE})(${JSON.stringify({ classes: CLASSES, props: PROPS })})`) : {};
      const shots = {};
      if (SECTIONS.length) {
        for (const sel of SECTIONS) {
          const el = await page.$(sel);
          if (el) shots[sel] = await el.screenshot(shotOptions).catch(() => null);
        }
      } else {
        shots.page = await page.screenshot(shotOptions);
      }
      views.push({ at, sample, shots });
    }
  } catch (err) {
    errors.push(`${label} didn't load: ${String(err?.message ?? err).slice(0, 200)}`);
  } finally {
    page.off("console", onConsole);
    page.off("pageerror", onError);
    page.off("response", onResponse);
    page.off("requestfailed", onFailed);
  }
  return { errors, failed, views };
}

/** The styles a hover or click changes, read the same way on both pages. */
const STATE = `(el) => {
  const s = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  return {
    opacity: s.opacity, transform: s.transform, translate: s.translate, scale: s.scale, rotate: s.rotate,
    color: s.color, backgroundColor: s.backgroundColor, borderColor: s.borderColor, boxShadow: s.boxShadow,
    clipPath: s.clipPath, filter: s.filter, visibility: s.visibility, display: s.display,
    width: String(Math.round(r.width)), height: String(Math.round(r.height)),
  };
}`;

/** Plays the recorded interactions on a page: each element's parts' states after the hover or click. */
async function playInteractions(page, url, list) {
  const out = {};
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: "load", timeout: 120_000 });
  await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" }).catch(() => {});
  await page.waitForTimeout(4_500); // past loaders and entrances
  for (const [cls, rec] of list) {
    const where = await page.evaluate(
      ({ cls, parts }) => {
        const el = [...document.getElementsByClassName(cls)].find((e) => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden");
        if (!el) return null;
        el.scrollIntoView({ block: "center" });
        window.__checkTargets = parts.map((p) => (p ? el.getElementsByClassName(p)[0] ?? null : el));
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      },
      { cls, parts: rec.targets.map((t) => t.cls) },
    );
    if (!where) {
      out[cls] = { missing: true };
      continue;
    }
    // Until the pointer would reach it (a loader or an overlay may still cover it).
    await page
      .waitForFunction(({ x, y, cls }) => document.elementFromPoint(x, y)?.closest("." + CSS.escape(cls)), { ...where, cls }, { timeout: 4_000, polling: 200 })
      .catch(() => {});
    await page.waitForTimeout(300);
    const read = () => page.evaluate(`window.__checkTargets.map((el) => (el ? (${STATE})(el) : null))`);
    const before = await read();
    if (rec.kind === "hover") await page.mouse.move(where.x, where.y, { steps: 3 });
    else await page.mouse.click(where.x, where.y);
    await page.waitForTimeout(Math.max(400, Math.round((rec.duration ?? 0.3) * 1000) + 200));
    const after = await read();
    // Back the way it was.
    if (rec.kind === "hover") await page.mouse.move(1, 1);
    else await page.mouse.click(where.x, where.y).catch(() => {});
    await page.waitForTimeout(500);
    if (page.url().split("#")[0] !== url.split("#")[0]) {
      await page.goto(url, { waitUntil: "load", timeout: 120_000 });
      await page.waitForTimeout(3_000);
    }
    out[cls] = { before, after };
  }
  return out;
}

/** Text without what always differs between the two pages: origins, query strings, line numbers. */
const kind = (t) =>
  t
    .replace(/https?:\/\/[^/\s]+/g, "")
    .replace(/\?[^\s)]*/g, "")
    .replace(/:\d+:\d+/g, "")
    .trim();

/** Two style values the same, numbers within a little (subpixel layout, rounding). */
function same(a, b) {
  if (a === b) return true;
  if (a === undefined || b === undefined) return false;
  const num = /-?\d+(\.\d+)?(e-?\d+)?/g;
  const na = a.match(num) ?? [];
  const nb = b.match(num) ?? [];
  if (na.length !== nb.length || a.replace(num, "#") !== b.replace(num, "#")) return false;
  return na.every((x, i) => Math.abs(Number(x) - Number(nb[i])) <= Math.max(0.6, Math.abs(Number(x)) * 0.02));
}

async function main() {
  const { chromium } = await import("playwright-core");
  const pixelmatch = (await import("pixelmatch")).default;
  const { PNG } = await import("pngjs");
  mkdirSync(OUT, { recursive: true });
  // Software WebGL (and WebGPU where Chrome has it): without a GPU, headless Chrome draws no 3D at all.
  const browser = await chromium.launch({ executablePath: chrome(), headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--enable-unsafe-webgpu"] });
  const page = await browser.newPage();
  const report = { live: LIVE, local: LOCAL, widths: [], newErrors: [], newFailed: [], views: [], styles: [] };
  try {
    for (const width of WIDTHS) {
      console.log(`${width}px: the live site…`);
      const live = await play(page, LIVE, width, "the live site");
      console.log(`${width}px: the project…`);
      const local = await play(page, LOCAL, width, "the project");
      const known = new Set([...live.errors, ...live.failed].map(kind));
      for (const e of local.errors) if (!known.has(kind(e)) && !report.newErrors.includes(e)) report.newErrors.push(e);
      for (const f of local.failed) if (!known.has(kind(f)) && !report.newFailed.includes(f)) report.newFailed.push(f);
      for (const [i, view] of local.views.entries()) {
        const before = live.views[i];
        if (!before) continue;
        for (const [name, shot] of Object.entries(view.shots)) {
          const original = before.shots[name];
          const tag = `${width}-${Math.round(view.at * 100)}-${name.replace(/[^\w-]+/g, "_")}`;
          if (!shot || !original) {
            report.views.push({ width, at: view.at, name, similarity: 0, note: shot ? "missing on the live site" : "missing in the project" });
            continue;
          }
          const a = PNG.sync.read(original);
          const b = PNG.sync.read(shot);
          const w = Math.min(a.width, b.width);
          const h = Math.min(a.height, b.height);
          const crop = (img) => {
            const out = new PNG({ width: w, height: h });
            PNG.bitblt(img, out, 0, 0, w, h, 0, 0);
            return out;
          };
          const diff = new PNG({ width: w, height: h });
          const changed = pixelmatch(crop(a).data, crop(b).data, diff.data, w, h, { threshold: 0.15 });
          const similarity = Math.round((1 - changed / (w * h)) * 1000) / 1000;
          writeFileSync(path.join(OUT, `${tag}-live.png`), original);
          writeFileSync(path.join(OUT, `${tag}-project.png`), shot);
          writeFileSync(path.join(OUT, `${tag}-diff.png`), PNG.sync.write(diff));
          report.views.push({ width, at: view.at, name, similarity, ...(a.height !== b.height ? { note: `height ${a.height} vs ${b.height}` } : {}), files: `${tag}-*.png` });
        }
        for (const [key, value] of Object.entries(before.sample)) {
          if (!same(value, view.sample[key])) report.styles.push({ width, at: view.at, element: key, live: value, project: view.sample[key] ?? "(missing)" });
        }
      }
      report.widths.push(width);
    }
    if (INTERACT) {
      const recorded = existsSync(RECORDED) ? JSON.parse(readFileSync(RECORDED, "utf8")) : {};
      const list = Object.entries(recorded).filter(([cls]) => !INTERACT.length || INTERACT.includes(cls));
      if (!list.length) console.log(existsSync(RECORDED) ? "No recorded interactions match." : `No recordings (${RECORDED}): export with checking on to record them.`);
      else {
        console.log(`Hover and click: ${list.length} on the live site…`);
        const live = await playInteractions(page, LIVE, list);
        console.log(`Hover and click: ${list.length} on the project…`);
        const local = await playInteractions(page, LOCAL, list);
        report.interactions = list.map(([cls, rec]) => {
          const a = live[cls];
          const b = local[cls];
          const name = `${rec.kind} .${cls}`;
          if (!b || b.missing) return { name, ok: false, detail: "the element isn't in the project (or is hidden)" };
          if (!a || a.missing) return { name, ok: true, detail: "not on the live site any more: skipped" };
          const differences = [];
          rec.targets.forEach((t, i) => {
            const label = t.cls ? `.${t.cls}` : `.${cls}`;
            const want = a.after[i];
            const got = b.after[i];
            if (!want) return;
            if (!got) return differences.push(`${label} is missing`);
            for (const key of Object.keys(want)) {
              // Only what the hover or click changes on the live site.
              if (same(a.before[i]?.[key], want[key])) continue;
              if (!same(want[key], got[key])) differences.push(`${label} ${key}: ${got[key]} instead of ${want[key]}`);
            }
          });
          return { name, ok: !differences.length, detail: differences.slice(0, 4).join("; ") };
        });
      }
    }
  } finally {
    await browser.close();
  }
  const worst = report.views.length ? Math.min(...report.views.map((v) => v.similarity)) : 1;
  const states = report.interactions ?? [];
  const statesOff = states.filter((s) => !s.ok).length;
  const ok = !report.newErrors.length && !report.newFailed.length && worst >= MIN && !statesOff;
  const lines = [
    `# Check against ${LIVE}`,
    "",
    `Project: ${LOCAL} · widths ${report.widths.join(", ")} · ${ok ? "**matches**" : "**differs**"}`,
    "",
    "## Errors and failed loads only the project has",
    "",
    ...(report.newErrors.length || report.newFailed.length ? [...report.newErrors.map((e) => `- error: ${e.replace(/\s+/g, " ")}`), ...report.newFailed.map((f) => `- doesn't load: \`${f}\``)] : ["None."]),
    "",
    `## Views (share of matching pixels; ${MIN * 100}% passes)`,
    "",
    "| Width | Scroll | View | Match | Files |",
    "| --- | --- | --- | --- | --- |",
    ...report.views.map((v) => `| ${v.width} | ${Math.round(v.at * 100)}% | ${v.name} | ${Math.round(v.similarity * 1000) / 10}%${v.note ? ` (${v.note})` : ""} | ${v.files ?? ""} |`),
    "",
    "## Moving properties that differ",
    "",
    ...(CLASSES.length
      ? report.styles.length
        ? ["| Width | Scroll | Element | Live site | Project |", "| --- | --- | --- | --- | --- |", ...report.styles.slice(0, 80).map((s) => `| ${s.width} | ${Math.round(s.at * 100)}% | ${s.element} | ${s.live} | ${s.project} |`)]
        : ["None: the sampled elements move the same."]
      : ["Not sampled (pass --classes a,b,c to compare how those elements move)."]),
    "",
    "## Hover and click states",
    "",
    ...(INTERACT
      ? states.length
        ? [`${states.length - statesOff} of ${states.length} end as on the live site.`, "", ...states.map((s) => `- ${s.ok ? "same" : "**differs**"}: ${s.name}${s.detail ? ` (${s.detail})` : ""}`)]
        : ["None recorded."]
      : ["Not played (pass --interact to play the hover and click states recorded on the live site)."]),
    "",
  ];
  writeFileSync(path.join(OUT, "report.md"), lines.join("\n"));
  writeFileSync(path.join(OUT, "report.json"), JSON.stringify({ ok, worst, ...report }, null, 2));
  console.log(`${ok ? "Matches" : "Differs"}: ${report.newErrors.length} new errors, ${report.newFailed.length} failed loads, views ${Math.round(worst * 1000) / 10}%+, ${report.styles.length} style differences${INTERACT ? `, ${statesOff} of ${states.length} hover/click states differ` : ""}. Report: ${path.join(OUT, "report.md")}`);
  process.exit(ok ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});

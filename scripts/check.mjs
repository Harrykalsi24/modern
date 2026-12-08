// Compares this project with the original site in Chrome, page by page, at phone,
// tablet and desktop width: page length, screenshots down the page, text left
// invisible, console errors, failed requests and requests to other sites. The
// original is played twice, so what moves on its own (loops, clocks) doesn't count.
//
//   npm run check                          every page at 390, 1024 and 1440px
//   npm run check -- --page about --width 390     (--page home for the home page)
//
// It starts the dev server when it isn't running. Screenshots of what differs and
// report.json go in .check/. Uses your installed Chrome (or Edge); CHROME_PATH picks another.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { chromium } from "playwright-core";

const CONFIG = {"original":"https://demo.codeandchill.store/norda/","port":3764,"pages":["/"]};
const WIDTHS = [390, 1024, 1440];
const POINTS = [0, 0.25, 0.5, 0.75, 1];

const arg = (name) => {
  const i = process.argv.indexOf("--" + name);
  return i > 0 ? process.argv[i + 1] : undefined;
};
/** --page about, /about, home or / (Git Bash on Windows turns a lone "/x" into "C:/Program Files/Git/x"). */
function pageArg(raw) {
  const p = raw.replace(/^[A-Za-z]:[\\/].*?[\\/]Git[\\/]/, "/").replace(/\\/g, "/");
  const route = p === "home" || p === "/home" ? "/" : "/" + p.replace(/^\/+|\/+$/g, "");
  if (CONFIG.pages.includes(route)) return route;
  console.error("No page " + route + ". The pages: " + CONFIG.pages.join(", "));
  process.exit(1);
}
const pages = arg("page") ? [pageArg(arg("page"))] : CONFIG.pages;
const widths = arg("width") ? [Number(arg("width"))] : WIDTHS;
const tolerance = Number(arg("tolerance") ?? 3);
const local = "http://localhost:" + CONFIG.port;

/** The file that renders a route: app/(group)/about/page.tsx for /about. */
function pageFile(route) {
  const want = route.split("/").filter(Boolean).join("/");
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        const found = walk(p);
        if (found) return found;
      } else if (e.name === "page.tsx") {
        const r = path.relative("app", path.dirname(p)).split(path.sep).filter((s) => s && !/^\(.*\)$/.test(s)).join("/");
        if (r === want) return p.split(path.sep).join("/");
      }
    }
    return null;
  };
  return existsSync("app") ? walk("app") : null;
}

async function up(url) {
  try {
    return (await fetch(url)).status < 500;
  } catch {
    return false;
  }
}

/** The dev server, started here when it isn't running (and stopped at the end). */
async function devServer() {
  if (await up(local)) return null;
  console.log("Starting the dev server on port " + CONFIG.port + "…");
  const child = spawn("npx next dev -p " + CONFIG.port, { stdio: "ignore", shell: true });
  for (let i = 0; i < 240; i++) {
    if (await up(local)) return child;
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("The dev server didn't start on port " + CONFIG.port);
}

// Software WebGL (and WebGPU where Chrome has it): without a GPU, headless Chrome draws no 3D at all.
const ARGS = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--enable-unsafe-webgpu"];

async function launch() {
  if (process.env.CHROME_PATH) return chromium.launch({ executablePath: process.env.CHROME_PATH, args: ARGS });
  for (const channel of ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel, args: ARGS });
    } catch {}
  }
  throw new Error("Chrome wasn't found: install it, or set CHROME_PATH");
}

/**
 * Notes the kind of drawing each canvas gets (webgl2, webgpu, 2d…), before the page's
 * scripts run. Counted where they're created: a scene's canvas may never be in the
 * document (drawn elsewhere, in a shadow root, or not attached yet).
 */
function noteContexts() {
  const getContext = HTMLCanvasElement.prototype.getContext;
  const seen = new WeakSet();
  window.__checkContexts = [];
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const context = getContext.call(this, type, ...rest);
    if (context && !seen.has(this)) {
      seen.add(this);
      window.__checkContexts.push(type === "experimental-webgl" ? "webgl" : type);
    }
    return context;
  };
}

/** Plays a page: its length, screenshots down it, invisible text, canvases, errors and requests. */
async function play(browser, url, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.addInitScript(noteContexts);
  const host = new URL(url).host;
  const errors = [], failed = [], elsewhere = new Set();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("response", (r) => r.status() >= 400 && failed.push(r.status() + " " + r.url()));
  page.on("requestfailed", (r) => failed.push("failed " + r.url()));
  page.on("request", (r) => {
    const h = new URL(r.url()).host;
    if (h && h !== host && /^https?:/.test(r.url())) elsewhere.add(h);
  });
  try {
    await page.goto(url, { waitUntil: "load", timeout: 120000 }).catch(() => {});
    // Next's dev indicator isn't part of the page.
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" }).catch(() => {});
    await page.waitForTimeout(4000);
    const lenis = "(window.lenis && typeof window.lenis.scrollTo === 'function' ? window.lenis : null)";
    const length = await page.evaluate("Math.max(0, document.documentElement.scrollHeight - innerHeight)");
    const shots = [];
    for (const at of POINTS) {
      const y = Math.round(length * at);
      await page.evaluate(lenis + " ? " + lenis + ".scrollTo(" + y + ", { immediate: true, force: true }) : window.scrollTo(0, " + y + ")");
      await page.waitForTimeout(1500);
      // Videos at their first frame: two plays never catch a looping video at the same moment.
      await page.evaluate("document.querySelectorAll('video').forEach((v) => { v.pause(); v.currentTime = 0; })");
      await page.waitForTimeout(200);
      shots.push(await page.screenshot());
    }
    // Text that's there but can't be seen: opacity 0, or no size.
    const invisible = await page.evaluate(`[...document.body.querySelectorAll("*")].filter((e) => {
      if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false;
      for (let a = e; a; a = a.parentElement) { const s = getComputedStyle(a); if (s.display === "none" || s.visibility === "hidden") return false; }
      const r = e.getBoundingClientRect();
      let o = 1;
      for (let a = e; a; a = a.parentElement) o *= Number(getComputedStyle(a).opacity);
      return o < 0.05 || r.width < 1 || r.height < 1;
    }).map((e) => e.textContent.trim().replace(/\\s+/g, " ").slice(0, 40))`);
    // The canvases that draw, by kind: "webgl2 ×1, 2d ×2".
    const canvases = await page.evaluate("window.__checkContexts || []");
    return { length, shots, invisible, canvases: drawing(canvases), errors, failed, elsewhere: [...elsewhere] };
  } finally {
    await page.close();
  }
}

function drawing(kinds) {
  const counts = {};
  for (const k of kinds) counts[k] = (counts[k] || 0) + 1;
  return Object.keys(counts).sort().map((k) => k + " ×" + counts[k]).join(", ") || "none";
}

function difference(a, b, out) {
  const x = PNG.sync.read(a);
  const y = PNG.sync.read(b);
  if (x.width !== y.width || x.height !== y.height) return 100;
  const diff = new PNG({ width: x.width, height: x.height });
  const n = pixelmatch(x.data, y.data, diff.data, x.width, x.height, { threshold: 0.1 });
  if (out) writeFileSync(out, PNG.sync.write(diff));
  return (n / (x.width * x.height)) * 100;
}

const server = await devServer();
const browser = await launch();
const report = [];
let failures = 0;
try {
  for (const route of pages) {
    const file = pageFile(route);
    for (const width of widths) {
      const original = new URL(route, CONFIG.original).href;
      const a = await play(browser, original, width);
      const b = await play(browser, original, width);
      const ours = await play(browser, local + route, width);
      const dir = path.join(".check", route === "/" ? "home" : route.slice(1).replace(/\//g, "-"));
      const problems = [];
      if (Math.abs(ours.length - a.length) > Math.max(8, a.length * 0.01)) problems.push("page length " + ours.length + "px, the original " + a.length + "px");
      for (const [i, at] of POINTS.entries()) {
        const noise = difference(a.shots[i], b.shots[i]);
        const diff = difference(a.shots[i], ours.shots[i]);
        if (diff > noise + tolerance) {
          mkdirSync(dir, { recursive: true });
          const name = width + "-" + String(at * 100).padStart(3, "0");
          writeFileSync(path.join(dir, name + "-original.png"), a.shots[i]);
          writeFileSync(path.join(dir, name + "-project.png"), ours.shots[i]);
          difference(a.shots[i], ours.shots[i], path.join(dir, name + "-diff.png"));
          problems.push(at * 100 + "% down: " + diff.toFixed(1) + "% of pixels differ (the original against itself: " + noise.toFixed(1) + "%), see " + path.join(dir, name + "-diff.png").split(path.sep).join("/"));
        }
      }
      // A scene that doesn't draw (or draws with another kind of context) is missing, whatever the screenshots say.
      if (ours.canvases !== a.canvases) problems.push("canvases that draw: " + ours.canvases + ", the original " + a.canvases);
      const invisible = ours.invisible.filter((t) => !a.invisible.includes(t));
      if (invisible.length) problems.push("invisible text: " + invisible.slice(0, 5).map((t) => JSON.stringify(t)).join(", ") + (invisible.length > 5 ? " (+" + (invisible.length - 5) + ")" : ""));
      const errors = ours.errors.filter((e) => !/hydrat|Download the React DevTools/i.test(e));
      if (errors.length) problems.push("console errors: " + errors.slice(0, 3).join(" | "));
      if (ours.failed.length) problems.push("failed requests: " + ours.failed.slice(0, 3).join(", "));
      if (ours.elsewhere.length) problems.push("requests to other sites: " + ours.elsewhere.join(", "));
      failures += problems.length ? 1 : 0;
      report.push({ route, width, file, problems });
      console.log((problems.length ? "✗ " : "✓ ") + route + " at " + width + "px" + (problems.length && file ? "  (" + file + ")" : "") + (a.canvases !== "none" ? "  [draws: " + a.canvases + "]" : ""));
      for (const p of problems) console.log("    " + p);
    }
  }
  mkdirSync(".check", { recursive: true });
  writeFileSync(path.join(".check", "report.json"), JSON.stringify(report, null, 2));
  console.log(failures ? "\n" + failures + " of " + report.length + " page/width checks differ from the original (.check/report.json)." : "\nEvery page matches the original at every width.");
  process.exitCode = failures ? 1 : 0;
} finally {
  await browser.close();
  if (server) {
    if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
    else server.kill();
  }
}

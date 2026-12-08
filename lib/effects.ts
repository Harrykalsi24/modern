import { animate, hover, inView, press, scroll, type AnimationPlaybackControls } from "motion";

// The page's interactions, as small reusable effects on top of the `motion`
// library. Each section's *Motion.tsx calls these with the exact values from the
// original site (springs, durations, delays, loop targets) or, where the site's
// settings couldn't be read, with keyframes recorded from the original page.
// Every effect returns a function that stops it.

export type Values = Partial<
  Record<
    "opacity" | "x" | "y" | "scale" | "scaleX" | "scaleY" | "rotate" | "rotateX" | "rotateY" | "skewX" | "skewY",
    number
  >
>;

export type Transition = {
  type?: "spring" | "tween";
  duration?: number;
  delay?: number;
  ease?: [number, number, number, number] | "linear";
  stiffness?: number;
  damping?: number;
  mass?: number;
  bounce?: number;
};

export type Stop = () => void;

const NEUTRAL: Required<Values> = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
  scaleX: 1,
  scaleY: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  skewX: 0,
  skewY: 0,
};

/** The neutral state for the same properties: where loops start and hovers return. */
const neutralOf = (values: Values): Values =>
  Object.fromEntries(Object.keys(values).map((k) => [k, NEUTRAL[k as keyof Values]]));

const prepared = new WeakSet<HTMLElement>();

/**
 * Elements carry their layout offset (centering like translate(-50%, -50%)) in
 * the same inline transform that animations write to. Move it to the separate
 * `translate` property so animating x/y/rotate keeps the element in place, and
 * drop the generic CSS entrance this element no longer needs.
 */
function prepare(el: HTMLElement) {
  if (prepared.has(el)) return;
  prepared.add(el);
  el.removeAttribute("data-appear");
  const offsets: string[] = [];
  // Inline, or from globals.css, where the page's centering usually ends up.
  const own = el.style.transform || sheetTransform(el);
  // Only percentages are layout (centering); px translates are an animation's state.
  const rest = own.replace(/\btranslate(X|Y)?\(([^)]*%[^)]*)\)\s*/g, (_, axis: string | undefined, args: string) => {
    const parts = args.split(",").map((s) => s.trim());
    if (axis === "X") offsets.push(parts[0], "0px");
    else if (axis === "Y") offsets.push("0px", parts[0]);
    else offsets.push(parts[0], parts[1] ?? "0px");
    return "";
  });
  if (offsets.length) {
    // Several translate() calls add up.
    const x = offsets.filter((_, i) => i % 2 === 0);
    const y = offsets.filter((_, i) => i % 2 === 1);
    el.style.translate = `calc(${x.join(" + ")}) calc(${y.join(" + ")})`;
    el.style.transform = rest.trim() || "none";
  } else if (own && !el.style.transform) {
    // A designed tilt or scale from the stylesheet: inline, so effects start from it.
    el.style.transform = own;
  }
}

/** The transform the stylesheets give an element: the last matching rule (in a matching media query) that sets one. */
function sheetTransform(el: HTMLElement): string {
  let found = "";
  const walk = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSMediaRule) {
        if (matchMedia(rule.media.mediaText).matches) walk(rule.cssRules);
      } else if (rule instanceof CSSStyleRule && rule.style.transform) {
        try {
          if (el.matches(rule.selectorText)) found = rule.style.transform;
        } catch {
          // A selector this browser can't match.
        }
      }
    }
  };
  for (const sheet of document.styleSheets) {
    try {
      walk(sheet.cssRules);
    } catch {
      // Another origin's stylesheet: not readable, and not ours.
    }
  }
  return found;
}

/** The element's inline transform as values (after its layout offset moved out). */
function ownTransform(el: HTMLElement): Values {
  const t = el.style.transform;
  if (!t || t === "none") return {};
  const m = new DOMMatrix(t);
  return { x: m.m41, y: m.m42, rotate: (Math.atan2(m.m12, m.m11) * 180) / Math.PI, scale: Math.hypot(m.m11, m.m12) };
}

function elements(selector: string): HTMLElement[] {
  const list = [...document.querySelectorAll<HTMLElement>(selector)];
  list.forEach(prepare);
  return list;
}

const set = (el: HTMLElement, values: Values) => animate(el, values, { duration: 0 });

/**
 * Faded out for good (a loader): the original removes it from the page, so
 * whatever it covered takes the pointer again. Hidden rather than removed, so
 * nothing around it moves.
 */
function gone(el: HTMLElement) {
  el.style.visibility = "hidden";
  el.style.pointerEvents = "none";
}

function whenInView(el: HTMLElement, amount: number, onEnter: () => void | (() => void), once: boolean): Stop {
  let stop: Stop = () => {};
  stop = inView(
    el,
    () => {
      const onLeave = onEnter();
      if (once) {
        stop();
        return;
      }
      return onLeave || undefined;
    },
    { amount },
  );
  return () => stop();
}

/**
 * Appear effect: starts at `from`, animates to `to` when `amount` of the element
 * is in view. `once` plays it only the first time; otherwise it goes back when
 * the element leaves. `exit` is a state to go to afterwards (a loader fading out),
 * and `loop` starts a loop once the entrance is done.
 */
export function appear(
  selector: string,
  from: Values,
  to: Values,
  transition: Transition,
  opts: {
    amount?: number;
    once?: boolean;
    exit?: { values: Values; transition: Transition };
    loop?: Parameters<typeof loop>[1] & { transition: LoopTransition };
  } = {},
): Stop {
  const stops: Stop[] = [];
  for (const el of elements(selector)) {
    set(el, from);
    stops.push(
      whenInView(
        el,
        opts.amount ?? 0,
        () => {
          const entrance = animate(el, to, transition);
          if (opts.once && opts.exit) {
            const exit = opts.exit;
            void entrance
              .then(() => animate(el, exit.values, exit.transition))
              .then(() => {
                if (exit.values.opacity === 0) gone(el);
              });
          }
          if (opts.loop) {
            const looping = opts.loop;
            void entrance.then(() => stops.push(loopElement(el, looping, looping.transition)));
          }
          if (!opts.once) return () => void animate(el, opts.exit?.values ?? from, opts.exit?.transition ?? transition);
        },
        !!opts.once,
      ),
    );
  }
  return () => stops.forEach((stop) => stop());
}

export type LoopTransition = Transition & {
  repeatType?: "mirror" | "loop" | "reverse";
  repeatDelay?: number;
  pauseOffscreen?: boolean;
};

function loopElement(el: HTMLElement, to: Values, transition: LoopTransition): Stop {
  const { repeatType = "mirror", repeatDelay = 0, pauseOffscreen, ...rest } = transition;
  // Loops add to the element's own designed transform (a tilt, an offset): a
  // layer drawn at -15° looping by 30° swings from -15° to 15°.
  const own = ownTransform(el);
  const keyframes = Object.fromEntries(
    Object.keys(to).map((k) => {
      const key = k as keyof Values;
      const base = own[key] ?? NEUTRAL[key];
      const target = to[key]!;
      const end = key === "opacity" ? target : key.startsWith("scale") ? base * target : base + target;
      return [k, [base, end]];
    }),
  );
  const controls: AnimationPlaybackControls = animate(el, keyframes, {
    ...rest,
    repeat: Infinity,
    repeatType,
    repeatDelay,
  });
  if (!pauseOffscreen) return () => controls.stop();
  // Paused until it's on screen, like the original.
  controls.pause();
  const stopWatching = inView(el, () => {
    controls.play();
    return () => controls.pause();
  });
  return () => {
    stopWatching();
    controls.stop();
  };
}

/** Loops between the element's normal state and `to` forever. */
export function loop(selector: string, to: Values, transition: LoopTransition): Stop {
  const stops = elements(selector).map((el) => loopElement(el, to, transition));
  return () => stops.forEach((stop) => stop());
}

/** Animates from `from` to `to` when the page loads. */
export function presence(selector: string, from: Values, to: Values, transition: Transition): Stop {
  const controls = elements(selector).map((el) => {
    set(el, from);
    return animate(el, to, transition);
  });
  return () => controls.forEach((c) => c.stop());
}

/** Goes to `states[1]` while in view and back to `states[0]` when it leaves. */
export function viewTransform(selector: string, states: [Values, Values], transition: Transition, amount = 0): Stop {
  const stops = elements(selector).map((el) => {
    set(el, states[0]);
    return whenInView(
      el,
      amount,
      () => {
        animate(el, states[1], transition);
        return () => void animate(el, states[0], transition);
      },
      false,
    );
  });
  return () => stops.forEach((stop) => stop());
}

/** Values at `progress` (0..1) along evenly spaced states. */
function between(states: Values[], progress: number): Values {
  const p = Math.min(1, Math.max(0, progress)) * (states.length - 1);
  const i = Math.min(states.length - 2, Math.floor(p));
  const t = p - i;
  const a = states[i];
  const b = states[i + 1];
  return Object.fromEntries(
    Object.keys({ ...a, ...b }).map((k) => {
      const key = k as keyof Values;
      const from = a[key] ?? NEUTRAL[key];
      return [k, from + ((b[key] ?? NEUTRAL[key]) - from) * t];
    }),
  );
}

/**
 * Scroll-linked: moves through `states` as the page scrolls ("page") or as the
 * element scrolls out of view from the top ("element"), smoothed by `transition`.
 */
export function scrollTransform(
  selector: string,
  states: Values[],
  transition: Transition,
  track: "page" | "element" = "element",
): Stop {
  const stops = elements(selector).map((el) => {
    set(el, states[0]);
    return scroll(
      (progress: number) => void animate(el, between(states, progress), transition),
      track === "element" ? { target: el, offset: ["start start", "end start"] } : {},
    );
  });
  return () => stops.forEach((stop) => stop());
}

/** Animates to `to` on hover and back when the pointer leaves. */
export function hoverEffect(selector: string, to: Values, transition: Transition): Stop {
  const stops = elements(selector).map((el) =>
    hover(el, () => {
      animate(el, to, transition);
      return () => void animate(el, neutralOf(to), transition);
    }),
  );
  return () => stops.forEach((stop) => stop());
}

// ---------- hover and press, recorded from the original page ----------

/** Transform deltas from the element's normal state, plus colors and filters as CSS values. */
export type Styles = Values &
  Partial<
    Record<
      "color" | "backgroundColor" | "borderColor" | "filter" | "boxShadow" | "borderRadius" | "width" | "height",
      string
    >
  > & {
    /** CSS variables the site's styles read (site builders keep colors and borders in them). */
    [variable: `--${string}`]: string;
  };

/** One element that changes: the hovered element itself (selector null) or one inside it. */
export type StyleTarget = { selector: string | null; from: Styles; to: Styles };

function targetsIn(el: HTMLElement, targets: StyleTarget[]) {
  return targets.flatMap((t) => {
    const els = t.selector ? [...el.querySelectorAll<HTMLElement>(t.selector)] : [el];
    els.forEach(prepare);
    return els.map((target) => ({ target, t }));
  });
}

/** Moves the hovered element (and parts of it) to the recorded hover state and back. */
export function hoverStyles(
  selector: string,
  targets: StyleTarget[],
  transition: Transition,
  opts: { trigger?: "hover" | "press"; className?: string } = {},
): Stop {
  const stops = elements(selector).map((el) => {
    const parts = targetsIn(el, targets);
    const start = () => {
      if (opts.className) el.classList.add(opts.className);
      parts.forEach(({ target, t }) => {
        // No recorded start state: take the element's current one, once.
        if (!Object.keys(t.from).length) t.from = currentStyles(target, t.to);
        play(target, t.to, transition);
      });
      return () => {
        if (opts.className) el.classList.remove(opts.className);
        parts.forEach(({ target, t }) => play(target, t.from, transition));
      };
    };
    return opts.trigger === "press" ? press(el, start) : hover(el, start);
  });
  return () => stops.forEach((stop) => stop());
}

/** The element's computed values for the given properties (CSS variables included). */
function currentStyles(el: HTMLElement, keys: Styles): Styles {
  const cs = getComputedStyle(el);
  const out: Record<string, string | number> = {};
  for (const k of Object.keys(keys)) {
    if (k.startsWith("--")) out[k] = cs.getPropertyValue(k).trim();
    else if (k in NEUTRAL) out[k] = k === "opacity" ? parseFloat(cs.opacity) : NEUTRAL[k as keyof Values];
    else out[k] = cs.getPropertyValue(k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`));
  }
  return out as Styles;
}

/** A design-token color, var(--token, rgb(…)), as the color it resolves to, so it can be animated. */
function resolved(value: string | number): string | number {
  if (typeof value !== "string" || !value.includes("var(")) return value;
  const probe = document.createElement("span");
  probe.style.color = value;
  document.body.appendChild(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color || value;
}

/** Animates values; CSS variables can't be interpolated, so they're set directly. */
function play(el: HTMLElement, styles: Styles, transition: Transition) {
  const animated: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(styles)) {
    if (v === undefined) continue;
    if (k.startsWith("--")) el.style.setProperty(k, String(v));
    else animated[k] = resolved(v);
  }
  if (Object.keys(animated).length) animate(el, animated, transition);
}

/** Switches between the normal and the recorded "open" state on each click (menus, toggles). */
export function toggleStyles(selector: string, targets: StyleTarget[], transition: Transition): Stop {
  const stops = elements(selector).map((el) => {
    const parts = targetsIn(el, targets);
    let open = false;
    const onClick = () => {
      open = !open;
      parts.forEach(({ target, t }) => animate(target, open ? t.to : t.from, transition));
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  });
  return () => stops.forEach((stop) => stop());
}

// ---------- Webflow interactions ----------

/** One action of a Webflow interaction: which element (null: the trigger itself), what values, and how. */
export type Ix2Step = {
  target: string | null;
  /** Look the target up inside the trigger element instead of the whole page. */
  children?: boolean;
  values: Record<string, string | number>;
  duration: number;
  delay: number;
  ease: [number, number, number, number] | "linear";
};

function ix2Targets(el: HTMLElement, s: { target: string | null; children?: boolean }): HTMLElement[] {
  const found = s.target === null ? [el] : [...(s.children ? el : document).querySelectorAll<HTMLElement>(s.target)];
  found.forEach(prepare);
  return found;
}

/**
 * A Webflow interaction: on the trigger, plays its action groups one after the
 * other (actions in a group together), from an optional initial state.
 */
export function ix2(
  selector: string,
  trigger: "load" | "view" | "hoverIn" | "hoverOut" | "click",
  groups: Ix2Step[][],
  opts: { initial?: Ix2Step[]; amount?: number; once?: boolean } = {},
): Stop {
  const stops: Stop[] = [];
  for (const el of document.querySelectorAll<HTMLElement>(selector)) {
    opts.initial?.forEach((s) => ix2Targets(el, s).forEach((t) => set(t, s.values as Values)));
    const run = async () => {
      for (const group of groups) {
        await Promise.all(
          group.flatMap((s) =>
            ix2Targets(el, s).map((t) =>
              animate(t, s.values as Values, { duration: s.duration, delay: s.delay, ease: s.ease }),
            ),
          ),
        );
      }
    };
    if (trigger === "load") void run();
    else if (trigger === "view") stops.push(whenInView(el, opts.amount ?? 0, () => void run(), opts.once ?? true));
    else {
      const type = trigger === "hoverIn" ? "mouseenter" : trigger === "hoverOut" ? "mouseleave" : "click";
      const handler = () => void run();
      el.addEventListener(type, handler);
      stops.push(() => el.removeEventListener(type, handler));
    }
  }
  return () => stops.forEach((stop) => stop());
}

/** A Webflow "while scrolling in view" interaction: values set at scroll keyframes (0–1 through the element's pass). */
export function ix2Scroll(
  selector: string,
  keyframes: { at: number; target: string | null; children?: boolean; values: Values }[],
): Stop {
  const stops = [...document.querySelectorAll<HTMLElement>(selector)].map((el) =>
    scroll(
      (progress: number) => {
        const byTarget = new Map<string, typeof keyframes>();
        for (const k of keyframes)
          byTarget.set(`${k.target}|${k.children}`, [...(byTarget.get(`${k.target}|${k.children}`) ?? []), k]);
        for (const list of byTarget.values()) {
          const sorted = [...list].sort((a, b) => a.at - b.at);
          const i = Math.max(0, sorted.findIndex((k) => k.at >= progress) - 1);
          const a = sorted[i];
          const b = sorted[Math.min(sorted.length - 1, i + 1)];
          const v = between([a.values, b.values], b.at === a.at ? 1 : (progress - a.at) / (b.at - a.at));
          ix2Targets(el, a).forEach((t) => set(t, v));
        }
      },
      { target: el, offset: ["start end", "end start"] },
    ),
  );
  return () => stops.forEach((stop) => stop());
}

// ---------- Web Animations, exactly as the original ran them ----------

export type WebAnimationSpec = {
  keyframes: Keyframe[];
  timing: { duration: number; delay: number; easing: string; iterations: number; direction: string; fill: string };
  /** ms after navigation that it started on the original page. */
  startTime: number;
};

/** Plays the original's Web Animations on matching elements, starting at the same moment after page load. */
export function webAnimations(selector: string, list: WebAnimationSpec[]): Stop {
  const running: Animation[] = [];
  for (const el of document.querySelectorAll<HTMLElement>(selector)) {
    el.removeAttribute("data-appear");
    for (const { keyframes, timing, startTime } of list) {
      const wait = Math.max(0, startTime - performance.now());
      running.push(
        el.animate(keyframes, {
          duration: timing.duration,
          delay: timing.delay + wait,
          easing: timing.easing,
          iterations: timing.iterations < 0 ? Infinity : timing.iterations,
          direction: timing.direction as PlaybackDirection,
          // Hold the end state: the markup's inline style is the start state.
          fill: "both",
        }),
      );
    }
  }
  return () => running.forEach((a) => a.cancel());
}

// ---------- recorded from the original page ----------

/**
 * Keyframes recorded over time (`times` in seconds): after load, or with
 * `inView` from the moment the element comes into view (once, an entrance).
 */
export function keyframes(
  selector: string,
  times: number[],
  values: Values[],
  opts: { repeat?: "mirror" | "loop"; inView?: boolean } = {},
): Stop {
  const duration = Math.max(0.001, times[times.length - 1] - times[0]);
  const offsets = times.map((t) => (t - times[0]) / duration);
  const tracks = Object.fromEntries(
    Object.keys(values[0]).map((k) => [k, values.map((v) => v[k as keyof Values] ?? NEUTRAL[k as keyof Values])]),
  );
  const fadesOut = !opts.repeat && values[values.length - 1].opacity === 0;
  const play = (el: HTMLElement) => {
    const c = animate(el, tracks, {
      duration,
      delay: times[0],
      times: offsets,
      ease: "linear",
      ...(opts.repeat ? { repeat: Infinity, repeatType: opts.repeat } : {}),
    });
    if (fadesOut) void c.then(() => gone(el));
    return c;
  };
  if (opts.inView) {
    const stops = elements(selector).map((el) => {
      set(el, values[0]);
      return whenInView(el, 0, () => void play(el), true);
    });
    return () => stops.forEach((stop) => stop());
  }
  const controls = elements(selector).map(play);
  return () => controls.forEach((c) => c.stop());
}

/** Values recorded at scroll positions (`scrollY` in px), interpolated in between. */
export function scrollKeyframes(selector: string, scrollY: number[], values: Values[]): Stop {
  const els = elements(selector);
  const update = () => {
    const y = window.scrollY;
    let i = 0;
    while (i < scrollY.length - 2 && y > scrollY[i + 1]) i++;
    const span = scrollY[i + 1] - scrollY[i] || 1;
    const v = between([values[i], values[i + 1] ?? values[i]], (y - scrollY[i]) / span);
    els.forEach((el) => set(el, v));
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

// ---------- live widgets ----------

/** Keeps the text of matching elements showing the current time. */
export function clock(selector: string, opts: { seconds?: boolean; hour12?: boolean; timeZone?: string } = {}): Stop {
  const format = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    ...(opts.seconds ? { second: "2-digit" } : {}),
    hour12: opts.hour12 ?? true,
    ...(opts.timeZone ? { timeZone: opts.timeZone } : {}),
  });
  const els = [...document.querySelectorAll<HTMLElement>(selector)];
  const tick = () => els.forEach((el) => (el.textContent = format.format(new Date())));
  tick();
  const timer = window.setInterval(tick, 1000);
  return () => window.clearInterval(timer);
}

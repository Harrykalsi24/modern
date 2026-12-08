"use client";

import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let refCount = 0;

export function isReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isRecordMode(): boolean {
  return new URLSearchParams(window.location.search).has("record");
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function stopLenis(): void {
  lenisInstance?.stop();
}

export function startLenis(): void {
  lenisInstance?.start();
}

export function scrollToTarget(target: string | Element, immediate = false): void {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el as HTMLElement, {
      immediate,
      duration: 1.4,
    });
  } else {
    el.scrollIntoView({ block: "start" });
  }
}

export function initSmoothScroll(): () => void {
  refCount += 1;

  if (refCount === 1) {
    if (isRecordMode()) {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }

    if (!isReducedMotion() && !isRecordMode()) {
      const lenis = new Lenis({
        lerp: 0.09,
        wheelMultiplier: 1,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const cb = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(cb);
      gsap.ticker.lagSmoothing(0);
      document.documentElement.classList.add("lenis");
      lenisInstance = lenis;
      tickerCallback = cb;
    }
  }

  return () => {
    refCount -= 1;
    if (refCount === 0 && lenisInstance) {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      lenisInstance.destroy();
      lenisInstance = null;
      for (const cls of Array.from(document.documentElement.classList)) {
        if (cls === "lenis" || cls.startsWith("lenis-")) {
          document.documentElement.classList.remove(cls);
        }
      }
    }
  };
}

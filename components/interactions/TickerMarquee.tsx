"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { getLenis, isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function TickerMarquee() {
  useEffect(() => {
    const row = document.querySelector<HTMLElement>(".ticker__row");
    if (!row) return;

    const originalCount = row.children.length;
    const clones: Node[] = [];
    for (let pass = 0; pass < 2; pass++) {
      const snapshot = Array.from(row.children).map((el) => el.cloneNode(true));
      snapshot.forEach((node) => clones.push(node));
      row.append(...snapshot);
    }

    let halfWidth = 0;
    let xPos = 0;
    let isActive = false;
    let dir = 1;

    const measure = () => {
      halfWidth = row.scrollWidth / 2;
    };
    measure();

    let mounted = true;
    document.fonts?.ready.then(() => {
      if (mounted) measure();
    });

    let lastWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        measure();
      }
    };
    window.addEventListener("resize", onResize);

    const reduced = isReducedMotion();
    let tickerFn: ((time: number, deltaTime: number) => void) | null = null;

    const ctx = gsap.context(() => {
      if (reduced) return;

      ScrollTrigger.create({
        trigger: ".ticker",
        start: "top bottom",
        end: "bottom top",
        refreshPriority: REFRESH_PRIORITY.ticker,
        onToggle: (self) => {
          isActive = self.isActive;
        },
      });

      tickerFn = (_time: number, deltaTime: number) => {
        if (!isActive || !halfWidth) return;
        const lenis = getLenis();
        const vel = lenis ? lenis.velocity : 0;
        if (Math.abs(vel) > 0.5) {
          dir = Math.sign(vel);
        }
        const speedScale = gsap.globalTimeline.timeScale();
        xPos = gsap.utils.wrap(
          -halfWidth,
          0,
          xPos - (0.04 + Math.min(Math.abs(vel) * 0.02, 0.9)) * deltaTime * speedScale * dir
        );
        gsap.set(row, { x: xPos });
      };
      gsap.ticker.add(tickerFn);
    });

    return () => {
      mounted = false;
      window.removeEventListener("resize", onResize);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      ctx.revert();
      while (row.children.length > originalCount) {
        row.lastElementChild?.remove();
      }
    };
  }, []);

  return null;
}

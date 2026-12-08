"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function CategoriesMotion() {
  useEffect(() => {
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = Array.from(document.querySelectorAll<HTMLElement>(".cats__row li"));
      gsap.set(items, { y: 50, opacity: 0, scale: 0.9 });

      ScrollTrigger.create({
        trigger: ".cats__row",
        start: "top 88%",
        once: true,
        refreshPriority: REFRESH_PRIORITY.categories,
        onEnter: () => {
          gsap.to(items, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: "back.out(1.7)",
          });
        },
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 821px)", () => {
        const row = document.querySelector<HTMLElement>(".cats__row");
        const viewport = document.querySelector<HTMLElement>(".cats__viewport");
        if (!row || !viewport) return;

        const tween = gsap.fromTo(
          row,
          { x: () => window.innerWidth * 0.12 },
          {
            x: () =>
              Math.min(0, viewport.clientWidth - row.scrollWidth) - window.innerWidth * 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: ".cats",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
              refreshPriority: REFRESH_PRIORITY.categories,
            },
          }
        );

        return () => {
          tween.scrollTrigger?.kill();
          gsap.set(row, { clearProps: "all" });
        };
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}

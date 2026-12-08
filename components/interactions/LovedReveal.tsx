"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function LovedReveal() {
  useEffect(() => {
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>(".lcard").forEach((card, idx) => {
        const mask = card.querySelector<HTMLElement>(".lcard__mask");
        const media = card.querySelector<HTMLElement>(".lcard__media");
        const captionParts = [
          card.querySelector<HTMLElement>(".lcard__badge"),
          card.querySelector<HTMLElement>(".lcard__cap"),
        ].filter(Boolean) as HTMLElement[];

        if (mask) gsap.set(mask, { yPercent: 100 });
        if (media) gsap.set(media, { yPercent: -80, scale: 1.3 });
        gsap.set(captionParts, { y: 20, opacity: 0 });

        ScrollTrigger.create({
          trigger: ".loved",
          start: "top 82%",
          once: true,
          refreshPriority: REFRESH_PRIORITY.loved,
          onEnter: () => {
            gsap
              .timeline({ delay: idx * 0.14 })
              .to(mask, { yPercent: 0, duration: 1.2, ease: "expo.out" }, 0)
              .to(media, { yPercent: 0, scale: 1, duration: 1.6, ease: "expo.out" }, 0)
              .to(
                captionParts,
                { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" },
                0.55
              );
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}

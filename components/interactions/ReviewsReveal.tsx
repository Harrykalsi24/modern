"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function ReviewsReveal() {
  useEffect(() => {
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      const quotes = Array.from(document.querySelectorAll<HTMLElement>(".quote"));
      const marks = Array.from(document.querySelectorAll<HTMLElement>(".quote__mark"));

      gsap.set(quotes, {
        y: 100,
        opacity: 0,
        rotation: (idx: number) => (idx - 1) * 6,
        transformOrigin: "50% 100%",
      });
      gsap.set(marks, { scale: 0, rotation: -30 });

      ScrollTrigger.create({
        trigger: ".quotes",
        start: "top 85%",
        once: true,
        refreshPriority: REFRESH_PRIORITY.reviews,
        onEnter: () => {
          gsap.to(quotes, {
            y: 0,
            opacity: 1,
            rotation: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "power4.out",
            clearProps: "transform",
          });
          gsap.to(marks, {
            scale: 1,
            rotation: 0,
            duration: 0.9,
            delay: 0.5,
            stagger: 0.12,
            ease: "back.out(2.4)",
          });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}

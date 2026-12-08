"use client";

import { useEffect } from "react";
import { gsap, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function CtaMotion() {
  useEffect(() => {
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta__bg",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".cta",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            refreshPriority: REFRESH_PRIORITY.cta,
          },
        }
      );

      gsap.from(".cta__card", {
        y: 90,
        scale: 0.94,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".cta__card",
          start: "top 88%",
          once: true,
          refreshPriority: REFRESH_PRIORITY.cta,
        },
      });

      gsap.from(".cta__card > p, .cta__card > .btn", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.35,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".cta__card",
          start: "top 88%",
          once: true,
          refreshPriority: REFRESH_PRIORITY.cta,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}

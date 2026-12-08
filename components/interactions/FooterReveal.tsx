"use client";

import { useEffect } from "react";
import { gsap, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function FooterReveal() {
  useEffect(() => {
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer__top > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer__top",
          start: "top 88%",
          once: true,
          refreshPriority: REFRESH_PRIORITY.contact,
        },
      });

      gsap.fromTo(
        ".footer__word span",
        { yPercent: 100 },
        {
          yPercent: 0,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".footer__word",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.6,
            refreshPriority: REFRESH_PRIORITY.contact,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return null;
}

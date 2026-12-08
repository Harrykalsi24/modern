"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function WhyMotion() {
  useEffect(() => {
    if (isReducedMotion()) return;

    const perks = Array.from(document.querySelectorAll<HTMLElement>(".perk"));
    const ctx = gsap.context(() => {
      perks.forEach((perk) => perk.style.setProperty("--draw", "0"));
      gsap.set(".perk > *", { y: 24, opacity: 0 });

      ScrollTrigger.create({
        trigger: ".perks",
        start: "top 85%",
        once: true,
        refreshPriority: REFRESH_PRIORITY.why,
        onEnter: () => {
          perks.forEach((perk, idx) => {
            gsap.to(perk, {
              "--draw": 1,
              duration: 1.1,
              delay: idx * 0.12,
              ease: "expo.inOut",
            });
            gsap.to(perk.querySelectorAll(":scope > *"), {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: 0.25 + idx * 0.12,
              stagger: 0.06,
              ease: "power3.out",
            });
          });
        },
      });

      const mediaTrigger = {
        trigger: ".why__media",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        refreshPriority: REFRESH_PRIORITY.why,
      };

      gsap.fromTo(".why__big", { y: 60 }, { y: -60, ease: "none", scrollTrigger: mediaTrigger });
      gsap.fromTo(
        ".why__small",
        { y: 150, rotation: -3 },
        { y: -90, rotation: 2, ease: "none", scrollTrigger: { ...mediaTrigger } }
      );
    });

    return () => {
      ctx.revert();
      perks.forEach((perk) => perk.style.removeProperty("--draw"));
    };
  }, []);

  return null;
}

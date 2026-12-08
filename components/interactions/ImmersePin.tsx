"use client";

import { useEffect } from "react";
import { gsap, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function ImmersePin() {
  useEffect(() => {
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 821px)", () => {
        document.documentElement.classList.add("pin-h");
        const words = Array.from(document.querySelectorAll<HTMLElement>(".immerse__words span"));

        const tl = gsap
          .timeline({
            scrollTrigger: {
              trigger: ".immerse",
              start: "top top",
              end: "+=170%",
              pin: true,
              scrub: 0.7,
              refreshPriority: REFRESH_PRIORITY.immerse,
            },
          })
          .fromTo(
            ".immerse__frame",
            { scale: 0.52 },
            { scale: 1, ease: "power2.inOut", duration: 1 },
            0
          )
          .fromTo(
            ".immerse__media",
            { scale: 1.45 },
            { scale: 1, ease: "power2.inOut", duration: 1 },
            0
          )
          .fromTo(
            words,
            {
              xPercent: (idx: number) => Number(words[idx]?.dataset.from ?? 0) * 140,
              opacity: 0,
            },
            {
              xPercent: 0,
              opacity: 1,
              ease: "power3.out",
              duration: 0.7,
              stagger: 0.12,
            },
            0.6
          )
          .to({}, { duration: 0.35 });

        return () => {
          document.documentElement.classList.remove("pin-h");
          tl.scrollTrigger?.kill();
          gsap.set([".immerse__frame", ".immerse__media", ...words], { clearProps: "all" });
        };
      });

      mm.add("(max-width: 820px)", () => {
        const words = Array.from(document.querySelectorAll<HTMLElement>(".immerse__words span"));

        const frameTween = gsap.fromTo(
          ".immerse__frame",
          { scale: 0.84 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".immerse",
              start: "top bottom",
              end: "center center",
              scrub: true,
              refreshPriority: REFRESH_PRIORITY.immerse,
            },
          }
        );

        const wordsTween = gsap.from(words, {
          xPercent: (idx: number) => Number(words[idx]?.dataset.from ?? 0) * 60,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".immerse",
            start: "top 55%",
            once: true,
            refreshPriority: REFRESH_PRIORITY.immerse,
          },
        });

        return () => {
          frameTween.scrollTrigger?.kill();
          wordsTween.scrollTrigger?.kill();
          gsap.set([".immerse__frame", ...words], { clearProps: "all" });
        };
      });
    });

    return () => {
      document.documentElement.classList.remove("pin-h");
      ctx.revert();
    };
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function ProductDetailMotion() {
  useEffect(() => {
    const reduced = isReducedMotion();
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (reduced) return;

      const media = document.querySelector<HTMLElement>(".pdetail__media");
      const infoItems = Array.from(document.querySelectorAll<HTMLElement>(".pdetail__info > *"));
      const thumbs = Array.from(document.querySelectorAll<HTMLElement>(".pdetail__thumb"));

      if (media) {
        gsap.from(media, {
          opacity: 0,
          y: 28,
          scale: 0.97,
          duration: 1,
          ease: "expo.out",
          clearProps: "transform",
        });
      }

      if (thumbs.length > 0) {
        gsap.from(thumbs, {
          opacity: 0,
          y: 16,
          duration: 0.7,
          stagger: 0.05,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      if (infoItems.length > 0) {
        gsap.from(infoItems, {
          opacity: 0,
          y: 26,
          duration: 0.85,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      if (hoverCapable) {
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
          const onMove = (e: MouseEvent) => {
            const rect = btn.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
            const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
            gsap.to(btn, { x: dx, y: dy, duration: 0.4, ease: "power2.out" });
          };
          const onLeave = () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
          };
          btn.addEventListener("mousemove", onMove);
          btn.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            btn.removeEventListener("mousemove", onMove);
            btn.removeEventListener("mouseleave", onLeave);
          });
        });
      }
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return null;
}

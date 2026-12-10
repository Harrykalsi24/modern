"use client";

import { useEffect, useLayoutEffect } from "react";
import { gsap, ScrollTrigger, getRefreshPriority } from "@/lib/motion/gsap";
import { initSmoothScroll, isReducedMotion, scrollToTarget } from "@/lib/motion/smooth-scroll";

export default function PageRuntime() {
  useLayoutEffect(() => {
    const cleanups: Array<() => void> = [];

    const lineEls = Array.from(document.querySelectorAll<HTMLElement>("[data-lines] .line"));
    const originalHtml = lineEls.map((el) => el.innerHTML);
    lineEls.forEach((el) => {
      el.innerHTML = `<span>${el.innerHTML}</span>`;
    });
    cleanups.push(() => {
      lineEls.forEach((el, idx) => {
        el.innerHTML = originalHtml[idx];
      });
    });

    const ctx = gsap.context(() => {
      if (!isReducedMotion()) {
        document.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
          gsap.from(el.querySelectorAll(".line > span"), {
            yPercent: 110,
            rotation: 2,
            duration: 1.1,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
              refreshPriority: getRefreshPriority(el),
            },
          });
        });

        document.querySelectorAll<HTMLElement>(".head .btn").forEach((el) => {
          gsap.from(el, {
            x: 30,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
              refreshPriority: getRefreshPriority(el),
            },
          });
        });
      }
    });

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  useEffect(() => {
    const cleanupLenis = initSmoothScroll();
    const imgListeners: Array<() => void> = [];

    document.querySelectorAll<HTMLImageElement>("img[data-ph]").forEach((img) => {
      const markLoaded = () => {
        if (img.naturalWidth) {
          img.classList.add("is-loaded");
          img.parentElement?.classList.add("has-img");
        }
      };
      if (img.complete) {
        markLoaded();
      } else {
        img.addEventListener("load", markLoaded, { once: true });
        imgListeners.push(() => img.removeEventListener("load", markLoaded));
      }
    });

    const anchorListeners: Array<() => void> = [];
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
      const onClick = (e: MouseEvent) => {
        const href = anchor.getAttribute("href");
        if (!href || href.length < 2 || !document.querySelector(href)) return;
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("norda:close-nav"));
        scrollToTarget(href);
        window.history.replaceState(null, "", href === "#top" ? window.location.pathname : href);
      };
      anchor.addEventListener("click", onClick);
      anchorListeners.push(() => anchor.removeEventListener("click", onClick));
    });

    let active = true;
    document.fonts?.ready.then(() => {
      if (!active) return;
      ScrollTrigger.refresh();
      if (window.location.hash && document.querySelector(window.location.hash)) {
        scrollToTarget(window.location.hash, true);
      }
    });

    const onLoad = () => {
      ScrollTrigger.refresh();
      if (window.location.hash) {
        scrollToTarget(window.location.hash, true);
      }
    };
    window.addEventListener("load", onLoad);

    return () => {
      active = false;
      window.removeEventListener("load", onLoad);
      anchorListeners.forEach((fn) => fn());
      imgListeners.forEach((fn) => fn());
      cleanupLenis();
    };
  }, []);

  return null;
}

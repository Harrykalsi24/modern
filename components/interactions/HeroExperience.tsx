"use client";

import { useEffect, useLayoutEffect } from "react";
import { gsap, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isRecordMode, isReducedMotion, startLenis, stopLenis } from "@/lib/motion/smooth-scroll";

declare global {
  interface Window {
    NORDA?: {
      start: () => void;
      speed: number;
    };
  }
}

function animateCount(el: HTMLElement | null, reduced: boolean) {
  if (!el) return;
  const target = Number(el.dataset.count);
  if (reduced) {
    el.textContent = String(target);
    return;
  }
  const state = { n: 0 };
  gsap.to(state, {
    n: target,
    duration: 1.8,
    ease: "power2.out",
    onUpdate: () => {
      el.textContent = String(Math.round(state.n));
    },
  });
}

export default function HeroExperience() {
  useLayoutEffect(() => {
    const titleLines = Array.from(document.querySelectorAll<HTMLElement>(".hero__title .line"));
    const originalTexts = titleLines.map((line) => line.textContent ?? "");

    titleLines.forEach((line, idx) => {
      const text = originalTexts[idx];
      line.setAttribute("aria-label", text);
      line.textContent = "";
      for (const ch of text) {
        const span = document.createElement("span");
        span.className = "ch";
        span.setAttribute("aria-hidden", "true");
        span.textContent = ch;
        line.append(span);
      }
    });

    return () => {
      titleLines.forEach((line, idx) => {
        line.removeAttribute("aria-label");
        line.textContent = originalTexts[idx];
      });
    };
  }, []);

  useEffect(() => {
    const reduced = isReducedMotion();
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const recordMode = isRecordMode();

    const slots = Array.from(document.querySelectorAll<HTMLElement>(".hero__slot"));
    const railItems = Array.from(document.querySelectorAll<HTMLElement>(".rail__item"));
    const floor = document.querySelector<HTMLElement>(".hero__floor");
    const tag = document.querySelector<HTMLElement>(".hero__tag");
    const tagName = document.querySelector<HTMLElement>(".hero__tag-name");
    const tagPrice = document.querySelector<HTMLElement>(".hero__tag-price");
    const nav = document.querySelector<HTMLElement>("[data-nav]");
    const hero = document.querySelector<HTMLElement>(".hero");
    const heroTitle = document.querySelector<HTMLElement>(".hero__title");
    const heroFly = document.querySelector<HTMLElement>(".hero__fly");

    let activeIndex = 0;
    let switchTl: gsap.core.Timeline | null = null;
    let queuedIndex: number | null = null;
    const cleanups: Array<() => void> = [];

    const switchSlot = (nextIdx: number) => {
      if (nextIdx === activeIndex || !slots[activeIndex] || !slots[nextIdx] || !railItems[nextIdx]) {
        return;
      }
      if (switchTl) {
        queuedIndex = nextIdx;
        return;
      }

      const prevSlot = slots[activeIndex];
      const nextSlot = slots[nextIdx];
      const nextRail = railItems[nextIdx];

      railItems.forEach((item, idx) => {
        item.classList.toggle("is-on", idx === nextIdx);
        item.setAttribute("aria-selected", String(idx === nextIdx));
        item.tabIndex = idx === nextIdx ? 0 : -1;
      });

      activeIndex = nextIdx;

      if (reduced) {
        prevSlot.classList.remove("is-on");
        nextSlot.classList.add("is-on");
        if (tagName) tagName.textContent = nextRail.dataset.name ?? "";
        if (tagPrice) tagPrice.textContent = nextRail.dataset.price ?? "";
        return;
      }

      const tagParts = [tagName, tagPrice].filter(Boolean) as HTMLElement[];
      switchTl = gsap
        .timeline()
        .to(prevSlot, {
          y: 40,
          scale: 0.8,
          rotation: -7,
          opacity: 0,
          duration: 0.45,
          ease: "power3.in",
          transformOrigin: "50% 90%",
        })
        .to(
          floor,
          {
            scaleX: 0.45,
            opacity: 0.3,
            duration: 0.45,
            ease: "power2.in",
          },
          0
        )
        .to(
          tagParts,
          {
            yPercent: -110,
            opacity: 0,
            duration: 0.3,
            stagger: 0.05,
            ease: "power2.in",
          },
          0
        )
        .add(() => {
          prevSlot.classList.remove("is-on");
          gsap.set(prevSlot, { clearProps: "transform,opacity" });
          nextSlot.classList.add("is-on");
          if (tagName) tagName.textContent = nextRail.dataset.name ?? "";
          if (tagPrice) tagPrice.textContent = nextRail.dataset.price ?? "";
        })
        .fromTo(
          nextSlot,
          { y: -90, scale: 0.78, rotation: 8, opacity: 0 },
          {
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 1.05,
            ease: "back.out(1.5)",
            transformOrigin: "50% 90%",
          }
        )
        .to(
          floor,
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.9,
            ease: "elastic.out(1, 0.5)",
          },
          "<0.25"
        )
        .fromTo(
          tagParts,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: "power3.out",
          },
          "<-0.1"
        )
        .add(() => {
          switchTl = null;
          if (queuedIndex !== null) {
            const q = queuedIndex;
            queuedIndex = null;
            switchSlot(q);
          }
        }, "<0.2");
    };

    railItems.forEach((item, idx) => {
      item.tabIndex = idx === 0 ? 0 : -1;
      const onClick = () => switchSlot(idx);
      const onKeyDown = (e: KeyboardEvent) => {
        const dir = ["ArrowDown", "ArrowRight"].includes(e.key)
          ? 1
          : ["ArrowUp", "ArrowLeft"].includes(e.key)
            ? -1
            : 0;
        if (!dir) return;
        e.preventDefault();
        const nextIdx = (idx + dir + railItems.length) % railItems.length;
        railItems[nextIdx].focus();
        switchSlot(nextIdx);
      };
      item.addEventListener("click", onClick);
      item.addEventListener("keydown", onKeyDown);
      cleanups.push(() => {
        item.removeEventListener("click", onClick);
        item.removeEventListener("keydown", onKeyDown);
      });
    });

    const initMagnetic = () => {
      if (!hoverCapable || reduced) return;
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "elastic.out(1, 0.4)" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "elastic.out(1, 0.4)" });
        const onMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          xTo((e.clientX - rect.left - rect.width / 2) * 0.25);
          yTo((e.clientY - rect.top - rect.height / 2) * 0.4);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });
      });
    };

    const ctx = gsap.context(() => {
      if (hoverCapable && !reduced && hero) {
        const slotQuickTos = slots.map((slot) => {
          const img = slot.querySelector("img");
          return {
            x: gsap.quickTo(img, "x", { duration: 1, ease: "power3" }),
            y: gsap.quickTo(img, "y", { duration: 1, ease: "power3" }),
            r: gsap.quickTo(img, "rotation", { duration: 1.2, ease: "power3" }),
          };
        });
        const onMove = (e: PointerEvent) => {
          const rect = hero.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          const active = slotQuickTos[activeIndex];
          if (active) {
            active.x(nx * -34);
            active.y(ny * -18);
            active.r(nx * -3);
          }
        };
        const onLeave = () => {
          const active = slotQuickTos[activeIndex];
          if (active) {
            active.x(0);
            active.y(0);
            active.r(0);
          }
        };
        hero.addEventListener("pointermove", onMove);
        hero.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          hero.removeEventListener("pointermove", onMove);
          hero.removeEventListener("pointerleave", onLeave);
        });
      }

      if (reduced) {
        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => animateCount(el, true));
        return;
      }

      if (heroTitle && heroFly) {
        const isDesktop = window.matchMedia("(min-width: 821px)").matches;
        const fontSize = parseFloat(getComputedStyle(heroTitle).fontSize);
        const chars = Array.from(document.querySelectorAll<HTMLElement>(".hero__title .ch"));
        const copyTargets = [".hero__sub", ".hero__copy .btn", ".proof"];
        const flyRect = heroFly.getBoundingClientRect();
        const dx = window.innerWidth / 2 - (flyRect.left + flyRect.width / 2);
        const dy = window.innerHeight / 2 - (flyRect.top + flyRect.height / 2);

        gsap.set(heroFly, { x: dx, y: dy, scale: 0.05, rotation: -10, opacity: 0 });
        if (isDesktop) {
          gsap.set(".hero__panel", { scaleX: 1 / 0.74 });
        }
        gsap.set(chars, {
          x: (_i, target: HTMLElement) => {
            const siblings = target.parentNode ? Array.from(target.parentNode.children) : [];
            return fontSize * (0.9 + siblings.indexOf(target) * 0.32);
          },
          opacity: 0,
        });
        gsap.set(copyTargets, { y: 26, opacity: 0 });
        gsap.set(railItems, { x: isDesktop ? 40 : 0, y: isDesktop ? 0 : 30, opacity: 0 });
        if (floor) gsap.set(floor, { scaleX: 0.3, opacity: 0 });
        if (tag) gsap.set(tag, { opacity: 0 });
        if (nav) gsap.set(nav, { y: -24, opacity: 0 });

        stopLenis();
        let speed = 1;

        const introTl = gsap
          .timeline({
            defaults: { ease: "power3.out" },
            onComplete: () => {
              startLenis();
              gsap.set([...copyTargets, nav].filter(Boolean), { clearProps: "y" });
              gsap.set(railItems, { clearProps: "transform" });
              initMagnetic();
            },
          })
          .to(heroFly, { opacity: 1, duration: 0.4, ease: "power1.out" }, 0.15)
          .to(heroFly, { scale: 0.09, duration: 0.7, ease: "sine.inOut" }, 0.15)
          .to(
            heroFly,
            { x: 0, y: 0, scale: 1, rotation: 0, duration: 1.6, ease: "expo.inOut" },
            0.8
          )
          .to(".hero__panel", { scaleX: 1, duration: 1.3, ease: "expo.inOut" }, 1.1)
          .to(floor, { scaleX: 1, opacity: 1, duration: 1, ease: "power2.out" }, 1.9)
          .to(
            chars,
            { x: 0, opacity: 1, duration: 1.4, ease: "expo.out", stagger: 0.035 },
            1.45
          )
          .to(nav, { y: 0, opacity: 1, duration: 0.8 }, 2)
          .to(copyTargets, { y: 0, opacity: 1, duration: 0.9, stagger: 0.09 }, 2.1)
          .add(() => animateCount(document.querySelector<HTMLElement>(".proof [data-count]"), false), 2.3)
          .to(
            railItems,
            { x: 0, y: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: "back.out(1.6)" },
            2.1
          )
          .to(tag, { opacity: 1, duration: 0.6 }, 2.5);

        if (window.location.hash) {
          introTl.progress(1);
        }

        if (recordMode) {
          introTl.pause(0);
          window.NORDA = {
            start: () => introTl.play(),
            get speed() {
              return speed;
            },
            set speed(val: number) {
              speed = val;
              gsap.globalTimeline.timeScale(val);
            },
          };
        }
      }

      const heroLines = Array.from(document.querySelectorAll<HTMLElement>(".hero__title .line"));
      if (heroLines.length >= 2) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
              refreshPriority: REFRESH_PRIORITY.top,
            },
          })
          .to(heroLines[0], { xPercent: -18, ease: "none" }, 0)
          .to(heroLines[1], { xPercent: 14, ease: "none" }, 0)
          .to(".hero__copy", { y: -60, opacity: 0.15, ease: "none" }, 0)
          .to(".hero__stage", { yPercent: -12, scale: 1.08, ease: "none" }, 0)
          .to(".rail", { yPercent: -30, ease: "none" }, 0);
      }
    });

    return () => {
      startLenis();
      switchTl?.kill();
      cleanups.forEach((fn) => fn());
      ctx.revert();
      delete window.NORDA;
    };
  }, []);

  return null;
}

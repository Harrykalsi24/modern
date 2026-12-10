"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function NavBehavior({ solid = false }: { solid?: boolean }) {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("[data-nav]");
    const burger = document.querySelector<HTMLButtonElement>(".nav__burger");
    if (!nav || !burger) return;
    if (solid) nav.classList.add("is-solid");

    const setOpen = (open: boolean) => {
      nav.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    const onBurgerClick = () => setOpen(!nav.classList.contains("is-open"));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onCloseNav = () => setOpen(false);

    burger.addEventListener("click", onBurgerClick);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("norda:close-nav", onCloseNav);

    let hidden = false;
    const showNav = () => {
      if (hidden) {
        hidden = false;
        gsap.to(nav, {
          yPercent: 0,
          duration: 0.5,
          ease: "power3.out",
          overwrite: true,
        });
      }
    };
    const onShowNav = () => showNav();
    window.addEventListener("norda:show-nav", onShowNav);

    const reduced = isReducedMotion();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          const y = self.scroll();
          nav.classList.toggle("is-solid", solid || y > window.innerHeight * 0.6);
          if (reduced) return;
          const shouldHide = self.direction === 1 && y > 240 && !nav.classList.contains("is-open");
          if (shouldHide !== hidden) {
            if (!shouldHide) {
              showNav();
              return;
            }
            hidden = true;
            gsap.to(nav, {
              yPercent: -110,
              duration: 0.45,
              ease: "power2.in",
              overwrite: true,
            });
          }
        },
      });

      const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav__links a"));
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        const target = href && href.startsWith("#") ? document.querySelector(href) : null;
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: "top 45%",
          end: "bottom 45%",
          refreshPriority: 0,
          onToggle: (self) => {
            if (self.isActive) {
              navLinks.forEach((l) => l.classList.toggle("is-here", l === link));
            }
          },
        });
      });
    });

    return () => {
      ctx.revert();
      burger.removeEventListener("click", onBurgerClick);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("norda:close-nav", onCloseNav);
      window.removeEventListener("norda:show-nav", onShowNav);
      if (!solid) nav.classList.remove("is-solid");
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
    };
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

export default function ArrivalsAndCart() {
  useEffect(() => {
    const reduced = isReducedMotion();
    const cartBtn = document.querySelector<HTMLElement>("[data-cart]");
    const cartCountEl = document.querySelector<HTMLElement>("[data-cart-n]");
    let cartCount = 0;

    const bumpCart = () => {
      cartCount += 1;
      if (cartCountEl) cartCountEl.textContent = String(cartCount);
      if (cartBtn) {
        cartBtn.setAttribute("aria-label", `Cart, ${cartCount} item${cartCount > 1 ? "s" : ""}`);
        cartBtn.classList.add("has-items");
      }
      if (!reduced && cartCountEl && cartBtn) {
        gsap.fromTo(
          cartCountEl,
          { scale: 1.8 },
          {
            scale: 1,
            duration: 0.7,
            ease: "elastic.out(1, 0.4)",
            clearProps: "transform",
          }
        );
        const svg = cartBtn.querySelector("svg");
        if (svg) {
          gsap.fromTo(
            svg,
            { rotation: -14 },
            {
              rotation: 0,
              duration: 0.8,
              ease: "elastic.out(1.2, 0.35)",
              transformOrigin: "50% 20%",
            }
          );
        }
      }
    };

    const addCleanups: Array<() => void> = [];
    const activeClones = new Set<HTMLElement>();

    document.querySelectorAll<HTMLElement>("[data-add]").forEach((btn) => {
      let resetCall: gsap.core.Tween | null = null;

      const onClick = () => {
        const product = btn.closest(".product");
        const media = product?.querySelector<HTMLElement>(".product__media");
        btn.textContent = "✓";
        resetCall?.kill();
        resetCall = gsap.delayedCall(1.4, () => {
          btn.textContent = "+";
        });

        if (reduced || !media || !cartBtn) {
          bumpCart();
          return;
        }

        window.dispatchEvent(new CustomEvent("norda:show-nav"));
        const mediaRect = media.getBoundingClientRect();
        const clone = media.cloneNode(true) as HTMLElement;
        clone.classList.add("fly");
        clone.removeAttribute("data-label");
        Object.assign(clone.style, {
          width: `${mediaRect.width}px`,
          height: `${mediaRect.height}px`,
          margin: "0",
        });
        document.body.append(clone);
        activeClones.add(clone);

        gsap.set(clone, { x: mediaRect.left, y: mediaRect.top });
        const cartRect = cartBtn.getBoundingClientRect();
        const destX = cartRect.left + cartRect.width / 2 - mediaRect.width / 2;
        const destY = Math.max(cartRect.top, 10) + cartRect.height / 2 - mediaRect.height / 2;
        const duration = 0.9;

        gsap
          .timeline({
            onComplete: () => {
              clone.remove();
              activeClones.delete(clone);
              bumpCart();
            },
          })
          .to(clone, { x: destX, duration, ease: "power1.inOut" }, 0)
          .to(clone, { y: destY, duration, ease: "back.in(1.6)" }, 0)
          .to(clone, { scale: 0.1, rotation: 28, duration, ease: "power2.in" }, 0)
          .to(clone, { opacity: 0, duration: 0.15 }, duration - 0.12);
      };

      btn.addEventListener("click", onClick);
      addCleanups.push(() => {
        resetCall?.kill();
        btn.removeEventListener("click", onClick);
        btn.textContent = "+";
      });
    });

    const ctx = gsap.context(() => {
      if (reduced) return;
      const products = Array.from(document.querySelectorAll<HTMLElement>(".product"));
      const productImgs = Array.from(document.querySelectorAll<HTMLElement>(".product__media img"));

      gsap.set(products, { y: 80, opacity: 0 });
      gsap.set(productImgs, { scale: 1.3, rotation: 6 });

      ScrollTrigger.create({
        trigger: ".products",
        start: "top 85%",
        once: true,
        refreshPriority: REFRESH_PRIORITY.arrivals,
        onEnter: () => {
          gsap.to(products, {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          });
          gsap.to(productImgs, {
            scale: 1,
            rotation: 0,
            duration: 1.4,
            stagger: 0.1,
            ease: "expo.out",
            clearProps: "transform",
            onComplete() {
              (this.targets() as HTMLElement[]).forEach((img) => {
                img.closest(".product")?.classList.add("is-in");
              });
            },
          });
        },
      });
    });

    return () => {
      ctx.revert();
      addCleanups.forEach((fn) => fn());
      activeClones.forEach((clone) => clone.remove());
      activeClones.clear();
      document.querySelectorAll(".product.is-in").forEach((el) => el.classList.remove("is-in"));
    };
  }, []);

  return null;
}

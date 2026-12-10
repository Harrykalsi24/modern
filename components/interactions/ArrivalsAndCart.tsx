"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, REFRESH_PRIORITY } from "@/lib/motion/gsap";
import { isReducedMotion } from "@/lib/motion/smooth-scroll";

const CART_STORAGE_KEY = "me_cart_count";

export default function ArrivalsAndCart() {
  useEffect(() => {
    const reduced = isReducedMotion();
    const cartBtn = document.querySelector<HTMLElement>("[data-cart]");
    const cartCountEl = document.querySelector<HTMLElement>("[data-cart-n]");

    let cartCount = 0;
    try {
      const saved = Number(window.sessionStorage.getItem(CART_STORAGE_KEY) ?? "0");
      if (Number.isFinite(saved) && saved > 0) cartCount = saved;
    } catch {
      // ignore storage errors
    }

    const syncCartDom = (count: number) => {
      if (cartCountEl) cartCountEl.textContent = String(count);
      if (cartBtn) {
        cartBtn.setAttribute(
          "aria-label",
          count === 0 ? "Cart, 0 items" : `Cart, ${count} item${count > 1 ? "s" : ""}`,
        );
        cartBtn.classList.toggle("has-items", count > 0);
      }
    };

    syncCartDom(cartCount);

    const bumpCart = () => {
      cartCount += 1;
      try {
        window.sessionStorage.setItem(CART_STORAGE_KEY, String(cartCount));
      } catch {
        // ignore storage errors
      }
      syncCartDom(cartCount);
      if (!reduced && cartCountEl && cartBtn) {
        gsap.fromTo(
          cartCountEl,
          { scale: 1.8 },
          {
            scale: 1,
            duration: 0.7,
            ease: "elastic.out(1, 0.4)",
            clearProps: "transform",
          },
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
            },
          );
        }
      }
    };

    const activeClones = new Set<HTMLElement>();
    const resetCalls = new WeakMap<HTMLElement, gsap.core.Tween>();

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLElement>("[data-add]");
      if (!btn) return;

      e.preventDefault();
      e.stopPropagation();

      const product = btn.closest(".product, .pdetail");
      const media = product?.querySelector<HTMLElement>(".product__media, .pdetail__media");
      const originalText = btn.dataset.originalLabel ?? "+";
      if (!btn.dataset.originalLabel) {
        btn.dataset.originalLabel = btn.textContent?.trim() || "+";
      }

      btn.textContent = originalText === "+" ? "✓" : "Added ✓";
      resetCalls.get(btn)?.kill();
      resetCalls.set(
        btn,
        gsap.delayedCall(1.4, () => {
          btn.textContent = btn.dataset.originalLabel ?? "+";
        }),
      );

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

    document.addEventListener("click", onDocumentClick);

    const ctx = gsap.context(() => {
      if (reduced) return;
      const productsEl = document.querySelector(".products");
      if (!productsEl) return;

      const products = Array.from(document.querySelectorAll<HTMLElement>(".product"));
      const productImgs = Array.from(document.querySelectorAll<HTMLElement>(".product__media img"));
      if (products.length === 0) return;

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
      document.removeEventListener("click", onDocumentClick);
      activeClones.forEach((clone) => clone.remove());
      activeClones.clear();
      document.querySelectorAll(".product.is-in").forEach((el) => el.classList.remove("is-in"));
    };
  }, []);

  return null;
}

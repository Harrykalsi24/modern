"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const REFRESH_PRIORITY: Record<string, number> = {
  top: 9,
  ticker: 8,
  arrivals: 8,
  categories: 7,
  loved: 6,
  immerse: 5,
  why: 4,
  reviews: 3,
  cta: 2,
  contact: 1,
};

export function getRefreshPriority(el: Element): number {
  const sectionId = el.closest("section, footer, .ticker")?.id;
  if (sectionId && sectionId in REFRESH_PRIORITY) {
    return REFRESH_PRIORITY[sectionId];
  }
  const sectionCls = el.closest("section")?.className.match(/immerse|reviews|cta/)?.[0];
  if (sectionCls && sectionCls in REFRESH_PRIORITY) {
    return REFRESH_PRIORITY[sectionCls];
  }
  return 1;
}

export { gsap, ScrollTrigger };

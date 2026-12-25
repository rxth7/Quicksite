"use client";

import type { ScrollSmoother } from "gsap/ScrollSmoother";

let instance: ScrollSmoother | null = null;

export function setSmoother(smoother: ScrollSmoother | null) {
  instance = smoother;
}

export function scrollToSelector(selector: string) {
  const target = document.querySelector(selector);
  if (!target) return;
  if (instance) {
    instance.scrollTo(target as Element, true, "top top");
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

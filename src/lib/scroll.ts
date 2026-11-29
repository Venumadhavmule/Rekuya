"use client";

import { gsap } from "@/lib/gsap";

export function scrollToSectionById(sectionId: string, offsetY = 80): void {
  if (typeof window === "undefined") return;
  const target = document.getElementById(sectionId);
  if (!target) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion) {
    const effectiveOffset = offsetY === 0 ? 80 : offsetY;
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - effectiveOffset
    );
    window.scrollTo({ top, behavior: "auto" });
    return;
  }

  gsap.to(window, {
    duration: 0.95,
    ease: "silkEase",
    scrollTo: { y: target, offsetY, autoKill: true },
  });
}

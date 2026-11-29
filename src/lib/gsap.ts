"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { CustomEase } from "gsap/CustomEase";

export const SILK_EASE = "silkEase";

let isRegistered = false;

if (typeof window !== "undefined" && !isRegistered) {
  gsap.registerPlugin(
    useGSAP,
    ScrollTrigger,
    SplitText,
    Flip,
    ScrollToPlugin,
    CustomEase
  );

  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
  });

  CustomEase.create(SILK_EASE, "M0,0 C0.22,1 0.36,1 1,1");
  isRegistered = true;
}

export function refreshScrollTriggerOnFontsReady(): () => void {
  if (typeof window === "undefined" || !("fonts" in document)) {
    return () => {};
  }
  let cancelled = false;
  document.fonts.ready.then(() => {
    if (cancelled) return;
    requestAnimationFrame(() => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    });
  });
  return () => {
    cancelled = true;
  };
}

export {
  gsap,
  useGSAP,
  ScrollTrigger,
  SplitText,
  Flip,
  ScrollToPlugin,
  CustomEase,
};

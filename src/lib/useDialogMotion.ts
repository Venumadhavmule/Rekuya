"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export type DialogMotionVariant = "drawer" | "modal";

interface UseDialogMotionOptions {
  isOpen: boolean;
  variant: DialogMotionVariant;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  surfaceRef: React.RefObject<HTMLDivElement | null>;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Coordinates GSAP open/close transitions for fixed overlays without mutating
 * CSS `pointer-events` in GSAP (keeping pointer-hit accuracy deterministic on
 * rapid open -> close -> reopen cycles).
 */
export function useDialogMotion({
  isOpen,
  variant,
  overlayRef,
  surfaceRef,
  initialFocusRef,
}: UseDialogMotionOptions): void {
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    const surface = surfaceRef.current;
    if (!overlay || !surface) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (!isOpen) {
        gsap.set(overlay, { autoAlpha: 0 });
        if (variant === "drawer") {
          gsap.set(surface, { xPercent: 100 });
        } else {
          gsap.set(surface, { autoAlpha: 0, y: 14, scale: 0.97 });
        }
        return;
      }
    }

    if (isOpen) {
      if (reducedMotion) {
        gsap.set(overlay, { autoAlpha: 1 });
        if (variant === "drawer") {
          gsap.set(surface, { xPercent: 0 });
        } else {
          gsap.set(surface, { autoAlpha: 1, y: 0, scale: 1 });
        }
      } else {
        gsap.to(overlay, {
          autoAlpha: 1,
          duration: 0.22,
          ease: "power2.out",
          overwrite: "auto",
        });

        if (variant === "drawer") {
          gsap.to(surface, {
            xPercent: 0,
            duration: 0.28,
            ease: "power2.out",
            overwrite: "auto",
          });
        } else {
          gsap.fromTo(
            surface,
            { autoAlpha: 0, y: 14, scale: 0.97 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.3,
              ease: "power2.out",
              clearProps: "transform",
              overwrite: "auto",
            }
          );
        }
      }

      const focusRaf = requestAnimationFrame(() => {
        initialFocusRef?.current?.focus();
      });
      return () => cancelAnimationFrame(focusRaf);
    }

    if (reducedMotion) {
      gsap.set(overlay, { autoAlpha: 0 });
      if (variant === "drawer") {
        gsap.set(surface, { xPercent: 100 });
      }
      return;
    }

    if (variant === "drawer") {
      gsap.to(surface, {
        xPercent: 100,
        duration: 0.24,
        ease: "power2.in",
        overwrite: "auto",
      });
      gsap.to(overlay, {
        autoAlpha: 0,
        duration: 0.2,
        delay: 0.04,
        ease: "power2.in",
        overwrite: "auto",
      });
    } else {
      gsap.to(surface, {
        autoAlpha: 0,
        y: 10,
        scale: 0.98,
        duration: 0.18,
        ease: "power2.in",
        overwrite: "auto",
      });
      gsap.to(overlay, {
        autoAlpha: 0,
        duration: 0.2,
        delay: 0.02,
        ease: "power2.in",
        overwrite: "auto",
      });
    }
  }, [isOpen, variant, overlayRef, surfaceRef, initialFocusRef]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const surface = surfaceRef.current;
    return () => {
      if (overlay) gsap.killTweensOf(overlay);
      if (surface) gsap.killTweensOf(surface);
    };
  }, [overlayRef, surfaceRef]);
}

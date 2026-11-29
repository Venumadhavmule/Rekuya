"use client";

import React, { useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowRight, Flame } from "lucide-react";
import { CRAFT_ACTS, type CraftActSpec } from "@/data/craft-steps";
import { AtreyapuramSeal } from "@/components/brand/RekuyaIdentity";
import { gsap, ScrollTrigger, SILK_EASE, useGSAP } from "@/lib/gsap";

const ACT_PROGRESS_BOUNDS = [0, 0.16, 0.32, 0.5, 0.65, 0.82] as const;

interface NutSpec {
  id: number;
  left: string;
  top: string;
  kind: "cashew" | "pista" | "almond" | "jaggery";
  size: number;
  baseRot: number;
}

const NUT_PARTICLES: readonly NutSpec[] = [
  { id: 1, left: "34%", top: "36%", kind: "cashew", size: 14, baseRot: -18 },
  { id: 2, left: "44%", top: "33%", kind: "pista", size: 11, baseRot: 22 },
  { id: 3, left: "55%", top: "35%", kind: "almond", size: 13, baseRot: -10 },
  { id: 4, left: "63%", top: "39%", kind: "jaggery", size: 8, baseRot: 15 },
  { id: 5, left: "39%", top: "44%", kind: "pista", size: 10, baseRot: -25 },
  { id: 6, left: "49%", top: "42%", kind: "cashew", size: 15, baseRot: 12 },
  { id: 7, left: "59%", top: "45%", kind: "jaggery", size: 9, baseRot: -30 },
  { id: 8, left: "35%", top: "51%", kind: "almond", size: 13, baseRot: 28 },
  { id: 9, left: "46%", top: "50%", kind: "jaggery", size: 8, baseRot: 5 },
  { id: 10, left: "54%", top: "52%", kind: "cashew", size: 14, baseRot: -14 },
  { id: 11, left: "64%", top: "51%", kind: "pista", size: 11, baseRot: 32 },
  { id: 12, left: "41%", top: "58%", kind: "almond", size: 12, baseRot: -22 },
  { id: 13, left: "51%", top: "59%", kind: "pista", size: 10, baseRot: 18 },
  { id: 14, left: "60%", top: "58%", kind: "cashew", size: 13, baseRot: -8 },
  { id: 15, left: "45%", top: "63%", kind: "jaggery", size: 9, baseRot: 20 },
  { id: 16, left: "56%", top: "63%", kind: "almond", size: 12, baseRot: -16 },
  { id: 17, left: "38%", top: "47%", kind: "jaggery", size: 7, baseRot: 10 },
  { id: 18, left: "52%", top: "47%", kind: "pista", size: 9, baseRot: -19 },
];

function subscribeReducedMotion(callback: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function getOffsetCenterInAncestor(
  el: HTMLElement,
  ancestor: HTMLElement
): { cx: number; cy: number; w: number; h: number } {
  let left = 0;
  let top = 0;
  let cur: HTMLElement | null = el;

  while (cur && cur !== ancestor) {
    left += cur.offsetLeft;
    top += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }

  return {
    cx: left + el.offsetWidth / 2,
    cy: top + el.offsetHeight / 2,
    w: el.offsetWidth,
    h: el.offsetHeight,
  };
}

function resolveActIndex(progress: number): number {
  for (let i = ACT_PROGRESS_BOUNDS.length - 1; i >= 0; i--) {
    if (progress >= ACT_PROGRESS_BOUNDS[i]) return i;
  }
  return 0;
}

export function CraftSequenceSection() {
  const uid = useId().replace(/:/g, "");
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const rollRef = useRef<HTMLDivElement>(null);
  const slot10Ref = useRef<HTMLDivElement>(null);
  const stepCounterRef = useRef<HTMLSpanElement>(null);
  const ingredientPillRef = useRef<HTMLSpanElement>(null);
  const lastActIdxRef = useRef<number>(0);

  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [activeReducedStep, setActiveReducedStep] = useState(1);

  const { contextSafe } = useGSAP(
    () => {
      if (isReducedMotion) {
        requestAnimationFrame(() => ScrollTrigger.refresh());
        return;
      }

      const mm = gsap.matchMedia();

      const setupPinnedTimeline = (isDesktop: boolean) => {
        const stageEl = stageRef.current;
        const cameraEl = cameraRef.current;
        const rollEl = rollRef.current;
        const slot10El = slot10Ref.current;
        if (!stageEl || !cameraEl || !rollEl || !slot10El) return;

        const computeSlot10Delta = () => {
          const rollBox = getOffsetCenterInAncestor(rollEl, cameraEl);
          const slotBox = getOffsetCenterInAncestor(slot10El, cameraEl);
          return {
            x: slotBox.cx - rollBox.cx,
            y: slotBox.cy - rollBox.cy,
            // Roll rotates 90deg clockwise from horizontal cylinder into vertical cavity
            scaleX: rollBox.w > 0 ? (slotBox.h * 0.9) / rollBox.w : 0.41,
            scaleY: rollBox.h > 0 ? (slotBox.w * 0.84) / rollBox.h : 0.62,
          };
        };

        const syncActReadout = (actIdx: number) => {
          const act = CRAFT_ACTS[actIdx] ?? CRAFT_ACTS[0];
          if (stepCounterRef.current) {
            stepCounterRef.current.textContent = `STEP ${act.code} / 06`;
          }
          if (ingredientPillRef.current) {
            ingredientPillRef.current.textContent = act.ingredientMeter;
          }
          const railButtons = gsap.utils.toArray<HTMLElement>(
            "[data-craft-step-btn]",
            sectionRef.current
          );
          railButtons.forEach((btn, i) => {
            btn.setAttribute("data-active", i === actIdx ? "true" : "false");
          });
        };

        lastActIdxRef.current = 0;
        syncActReadout(0);

        // Pre-paint deterministic initial states (zero FOUC or leaked later acts)
        gsap.set("[data-craft-bg-warmth]", { autoAlpha: 0 });
        gsap.set("[data-craft-kunda-group]", {
          autoAlpha: 1,
          yPercent: 0,
          scale: 1,
        });
        gsap.set("[data-craft-ember-glow]", { scale: 0.85, autoAlpha: 0.45 });
        gsap.set("[data-craft-heat-waves]", { y: 12, autoAlpha: 0 });
        gsap.set("[data-craft-cloth-wiper]", {
          xPercent: -68,
          y: 16,
          rotation: -18,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-batter-film]", {
          clipPath: "circle(0% at 50% 50%)",
          autoAlpha: 0,
        });

        gsap.set("[data-craft-work-surface]", { scale: 0.92, autoAlpha: 0 });
        gsap.set("[data-craft-reku-1]", {
          y: 0,
          rotationX: 0,
          scale: 1,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-reku-1-curl]", {
          scale: 0.95,
          rotationX: 0,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-ghee-drops]", {
          y: -46,
          scale: 0.65,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-ghee-sheen]", {
          clipPath: "inset(0 100% 0 0)",
          autoAlpha: 0,
        });
        gsap.set("[data-craft-ghee-photo]", {
          clipPath: "circle(0% at 50% 50%)",
          autoAlpha: 0,
        });
        gsap.set("[data-craft-jaggery-dust]", { scale: 0.72, autoAlpha: 0 });
        gsap.set("[data-craft-nut]", { y: -56, scale: 0.4, autoAlpha: 0 });
        gsap.set("[data-craft-reku-2]", {
          y: -90,
          rotationX: 18,
          scale: 1.05,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-ghee-kiss-2]", {
          clipPath: "circle(0% at 50% 50%)",
          autoAlpha: 0,
        });
        gsap.set("[data-craft-flap-left]", {
          transformOrigin: "left center",
          scaleX: 0,
          rotationY: -70,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-flap-right]", {
          transformOrigin: "right center",
          scaleX: 0,
          rotationY: 70,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-parcel-flat]", {
          clipPath: "inset(0 0 0% 0)",
          yPercent: 0,
          scaleY: 1,
          autoAlpha: 1,
        });
        gsap.set(rollEl, {
          x: 0,
          y: 34,
          scaleX: 0.92,
          scaleY: 0.55,
          rotation: 0,
          rotationX: -24,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-roll-sheen]", { xPercent: -45, autoAlpha: 0 });

        gsap.set(cameraEl, { scale: 1, yPercent: 0 });
        gsap.set("[data-craft-gift-box]", { scale: 0.92, y: 20, autoAlpha: 0 });
        gsap.set("[data-craft-slot-pulse]", { autoAlpha: 0.95, scale: 1 });
        gsap.set("[data-craft-batch-seal]", {
          scale: 1.4,
          rotation: -12,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-final-cta]", { y: 16, autoAlpha: 0 });

        gsap.set("[data-craft-copy]", { autoAlpha: 0, y: 16 });
        gsap.set('[data-craft-copy="1"]', { autoAlpha: 1, y: 0 });

        const railFillVarsFrom = isDesktop
          ? { scaleY: 0, scaleX: 1, transformOrigin: "top center" }
          : { scaleX: 0, scaleY: 1, transformOrigin: "left center" };
        const railFillVarsTo = {
          scaleY: 1,
          scaleX: 1,
          duration: 10,
          ease: "none",
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            id: "craft-sequence-pin",
            trigger: stageEl,
            start: "top top",
            end: isDesktop ? "+=480%" : "+=360%",
            pin: true,
            pinSpacing: true,
            scrub: 1.1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 80,
            onUpdate: (self) => {
              const nextIdx = resolveActIndex(self.progress);
              if (nextIdx !== lastActIdxRef.current) {
                lastActIdxRef.current = nextIdx;
                syncActReadout(nextIdx);
              }
            },
          },
        });

        // Continuous progress rail spanning 0 -> 10s
        tl.fromTo(
          "[data-craft-rail-fill]",
          railFillVarsFrom,
          railFillVarsTo,
          0
        );

        // ============================================================
        // ACT 1: "kunda" (0.00 -> 1.60 | 0%–16%)
        // ============================================================
        tl.addLabel("kunda", 0)
          .to(
            "[data-craft-ember-glow]",
            { scale: 1.12, autoAlpha: 1, duration: 0.75, ease: "sine.inOut" },
            0.05
          )
          .to(
            "[data-craft-heat-waves]",
            {
              y: -10,
              autoAlpha: 0.85,
              stagger: 0.12,
              duration: 0.65,
              ease: "sine.out",
            },
            0.15
          )
          .to(
            "[data-craft-cloth-wiper]",
            {
              xPercent: 65,
              y: -6,
              rotation: 16,
              autoAlpha: 1,
              duration: 0.7,
              ease: "power2.inOut",
            },
            0.35
          )
          .to(
            "[data-craft-cloth-wiper]",
            {
              autoAlpha: 0,
              y: 12,
              duration: 0.3,
              ease: "power2.in",
            },
            1.05
          )
          .to(
            "[data-craft-batter-film]",
            {
              clipPath: "circle(52% at 50% 50%)",
              autoAlpha: 0.96,
              duration: 0.8,
              ease: SILK_EASE,
            },
            0.48
          );

        // ============================================================
        // ACT 2: "peel" (1.60 -> 3.20 | 16%–32%)
        // ============================================================
        tl.addLabel("peel", 1.6)
          .to(
            '[data-craft-copy="1"]',
            { autoAlpha: 0, y: -14, duration: 0.25, ease: "power2.in" },
            1.6
          )
          .to(
            '[data-craft-copy="2"]',
            { autoAlpha: 1, y: 0, duration: 0.3, ease: SILK_EASE },
            1.72
          )
          .to(
            "[data-craft-reku-1-curl]",
            {
              scale: 1.03,
              rotationX: 14,
              autoAlpha: 1,
              duration: 0.45,
              ease: "power2.out",
            },
            1.65
          )
          .to(
            "[data-craft-reku-1]",
            {
              y: -36,
              rotationX: 16,
              scale: 1.04,
              autoAlpha: 1,
              duration: 0.5,
              ease: SILK_EASE,
            },
            1.85
          )
          .to(
            "[data-craft-kunda-group]",
            {
              yPercent: 28,
              scale: 0.88,
              autoAlpha: 0,
              duration: 0.6,
              ease: "power2.inOut",
            },
            2.0
          )
          .to(
            "[data-craft-work-surface]",
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.55,
              ease: SILK_EASE,
            },
            2.15
          )
          .to(
            "[data-craft-reku-1]",
            {
              y: 0,
              rotationX: 0,
              scale: 1,
              duration: 0.6,
              ease: SILK_EASE,
            },
            2.45
          )
          .to(
            "[data-craft-reku-1-curl]",
            {
              autoAlpha: 0.25,
              rotationX: 0,
              scale: 1,
              duration: 0.4,
            },
            2.55
          );

        // ============================================================
        // ACT 3: "fill" (3.20 -> 5.00 | 32%–50%)
        // ============================================================
        tl.addLabel("fill", 3.2)
          .to(
            '[data-craft-copy="2"]',
            { autoAlpha: 0, y: -14, duration: 0.25, ease: "power2.in" },
            3.2
          )
          .to(
            '[data-craft-copy="3"]',
            { autoAlpha: 1, y: 0, duration: 0.3, ease: SILK_EASE },
            3.32
          )
          .to(
            "[data-craft-bg-warmth]",
            { autoAlpha: 0.55, duration: 0.8, ease: "sine.inOut" },
            3.25
          )
          .to(
            "[data-craft-ghee-drops]",
            {
              y: 10,
              scale: 1.05,
              autoAlpha: 1,
              stagger: 0.08,
              duration: 0.45,
              ease: "power2.in",
            },
            3.35
          )
          .to(
            "[data-craft-ghee-drops]",
            {
              y: 22,
              scale: 0.4,
              autoAlpha: 0,
              stagger: 0.06,
              duration: 0.25,
            },
            3.8
          )
          .to(
            "[data-craft-ghee-photo]",
            {
              clipPath: "circle(48% at 50% 50%)",
              autoAlpha: 0.65,
              duration: 0.65,
              ease: SILK_EASE,
            },
            3.5
          )
          .to(
            "[data-craft-ghee-sheen]",
            {
              clipPath: "inset(0 0% 0 0)",
              autoAlpha: 0.92,
              duration: 0.65,
              ease: SILK_EASE,
            },
            3.55
          )
          .to(
            "[data-craft-jaggery-dust]",
            {
              scale: 1,
              autoAlpha: 0.95,
              duration: 0.55,
              ease: "power2.out",
            },
            3.85
          )
          .to(
            "[data-craft-nut]",
            {
              y: 0,
              scale: 1,
              rotation: "random(-18, 18)",
              autoAlpha: 1,
              stagger: { amount: 0.5, from: "random" },
              duration: 0.55,
              ease: "power3.out",
            },
            3.95
          );

        // ============================================================
        // ACT 4: "layer" (5.00 -> 6.50 | 50%–65%)
        // ============================================================
        tl.addLabel("layer", 5.0)
          .to(
            '[data-craft-copy="3"]',
            { autoAlpha: 0, y: -14, duration: 0.25, ease: "power2.in" },
            5.0
          )
          .to(
            '[data-craft-copy="4"]',
            { autoAlpha: 1, y: 0, duration: 0.3, ease: SILK_EASE },
            5.12
          )
          .to(
            "[data-craft-reku-2]",
            {
              y: 0,
              rotationX: 0,
              scale: 1,
              autoAlpha: 0.9,
              duration: 0.78,
              ease: SILK_EASE,
            },
            5.15
          )
          .to(
            "[data-craft-ghee-kiss-2]",
            {
              clipPath: "circle(55% at 50% 50%)",
              autoAlpha: 0.88,
              duration: 0.55,
              ease: SILK_EASE,
            },
            5.75
          );

        // ============================================================
        // ACT 5: "roll" (6.50 -> 8.20 | 65%–82%)
        // ============================================================
        tl.addLabel("roll", 6.5)
          .to(
            '[data-craft-copy="4"]',
            { autoAlpha: 0, y: -14, duration: 0.25, ease: "power2.in" },
            6.5
          )
          .to(
            '[data-craft-copy="5"]',
            { autoAlpha: 1, y: 0, duration: 0.3, ease: SILK_EASE },
            6.62
          )
          .to(
            "[data-craft-flap-left]",
            {
              scaleX: 1,
              rotationY: 0,
              autoAlpha: 1,
              duration: 0.45,
              ease: "power2.inOut",
            },
            6.6
          )
          .to(
            "[data-craft-flap-right]",
            {
              scaleX: 1,
              rotationY: 0,
              autoAlpha: 1,
              duration: 0.45,
              ease: "power2.inOut",
            },
            "<"
          )
          .to(
            "[data-craft-parcel-flat]",
            {
              clipPath: "inset(0 0 86% 0)",
              yPercent: -22,
              scaleY: 0.35,
              autoAlpha: 0,
              duration: 0.72,
              ease: "power2.inOut",
            },
            7.05
          )
          .to(
            rollEl,
            {
              y: 0,
              scaleX: 1,
              scaleY: 1,
              rotationX: 0,
              autoAlpha: 1,
              duration: 0.72,
              ease: SILK_EASE,
            },
            7.12
          )
          .to(
            "[data-craft-roll-sheen]",
            {
              xPercent: 45,
              autoAlpha: 0.85,
              duration: 0.45,
              ease: "sine.inOut",
            },
            7.5
          )
          .to(
            "[data-craft-roll-sheen]",
            { autoAlpha: 0, duration: 0.25 },
            7.95
          );

        // ============================================================
        // ACT 6: "box" (8.20 -> 10.00 | 82%–100%)
        // ============================================================
        tl.addLabel("box", 8.2)
          .to(
            '[data-craft-copy="5"]',
            { autoAlpha: 0, y: -14, duration: 0.25, ease: "power2.in" },
            8.2
          )
          .to(
            '[data-craft-copy="6"]',
            { autoAlpha: 1, y: 0, duration: 0.3, ease: SILK_EASE },
            8.32
          )
          .to(
            "[data-craft-bg-warmth]",
            { autoAlpha: 1, duration: 0.65, ease: "sine.inOut" },
            8.2
          )
          .to(
            "[data-craft-work-surface]",
            { autoAlpha: 0, scale: 0.94, duration: 0.45 },
            8.2
          )
          .to(
            cameraEl,
            { scale: 0.88, yPercent: -2, duration: 0.65, ease: SILK_EASE },
            8.25
          )
          .to(
            "[data-craft-gift-box]",
            { scale: 1, y: 0, autoAlpha: 1, duration: 0.6, ease: SILK_EASE },
            8.3
          )
          .to(
            rollEl,
            {
              x: () => computeSlot10Delta().x,
              y: () => computeSlot10Delta().y,
              scaleX: () => computeSlot10Delta().scaleX,
              scaleY: () => computeSlot10Delta().scaleY,
              rotation: 90,
              duration: 0.68,
              ease: SILK_EASE,
            },
            8.48
          )
          .to(
            "[data-craft-slot-pulse]",
            { autoAlpha: 0.15, scale: 0.96, duration: 0.3 },
            9.02
          )
          .to(
            "[data-craft-batch-seal]",
            {
              scale: 1,
              rotation: -4,
              autoAlpha: 1,
              duration: 0.36,
              ease: "back.out(1.6)",
            },
            9.06
          )
          .to(
            "[data-craft-final-cta]",
            { y: 0, autoAlpha: 1, duration: 0.34, ease: SILK_EASE },
            9.1
          );
      };

      mm.add("(min-width: 768px)", () => {
        setupPinnedTimeline(true);
      });

      mm.add("(max-width: 767px)", () => {
        setupPinnedTimeline(false);
      });

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [isReducedMotion],
      revertOnUpdate: true,
    }
  );

  const handleJumpToAct = contextSafe((act: CraftActSpec) => {
    if (isReducedMotion) {
      setActiveReducedStep(act.stepNumber);
      return;
    }

    const st = ScrollTrigger.getById("craft-sequence-pin");
    if (!st) return;

    const targetScroll = st.labelToScroll(act.label);
    if (!Number.isFinite(targetScroll)) return;

    gsap.to(window, {
      duration: 0.85,
      ease: SILK_EASE,
      scrollTo: { y: targetScroll, autoKill: true },
    });
  });

  const handleClaimBoxClick = contextSafe(() => {
    const target = document.getElementById("flavor-showcase");
    if (!target) return;

    if (
      isReducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "auto" });
      return;
    }

    gsap.to(window, {
      duration: 0.95,
      ease: SILK_EASE,
      scrollTo: { y: target, offsetY: 80, autoKill: true },
    });
  });

  const reducedAct = CRAFT_ACTS[activeReducedStep - 1] ?? CRAFT_ACTS[0];

  return (
    <section
      id="craft-sequence"
      ref={sectionRef}
      data-craft-section
      aria-label="Atreyapuram Pootharekulu 6-Act Craft Sequence"
      className="rekuya-grain-dark relative bg-[#18120E] text-[#FAF6EE]"
    >
      {isReducedMotion ? (
        /* ==============================================================
           REDUCED-MOTION FALLBACK: Unpinned Interactive 6-Step Storyboard
           ============================================================== */
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 pt-24 pb-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[rgba(250,246,238,0.14)] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-stamp text-[11px] tracking-[0.22em] text-[#E3B65B] uppercase">
                6-ACT CRAFT STORYBOARD • ATREYAPURAM
              </p>
              <h2 className="font-serif-display mt-2 text-3xl font-medium tracking-[-0.02em] text-[#FAF6EE] sm:text-5xl">
                From Heated Kunda to Keepsake Box
              </h2>
            </div>
            <p className="font-mono-stamp text-[11px] tracking-[0.18em] text-[#C9BCAE] uppercase">
              STEP {reducedAct.code} / 06 • {reducedAct.ingredientMeter}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pootharekulu Crafting Steps"
            className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6"
          >
            {CRAFT_ACTS.map((act) => {
              const selected = act.stepNumber === activeReducedStep;
              return (
                <button
                  key={act.code}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`craft-reduced-panel-${act.code}`}
                  onClick={() => setActiveReducedStep(act.stepNumber)}
                  className={`cursor-pointer rounded-[4px] border px-3 py-2.5 text-left transition-colors ${
                    selected
                      ? "border-[#E3B65B] bg-[#241912] text-[#FAF6EE]"
                      : "border-[rgba(250,246,238,0.14)] bg-[#18120E] text-[#C9BCAE] hover:border-[rgba(200,146,46,0.45)]"
                  }`}
                >
                  <span className="font-mono-stamp block text-[10px] tracking-[0.2em] text-[#E3B65B]">
                    {act.code}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium">
                    {act.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`craft-reduced-panel-${reducedAct.code}`}
            role="tabpanel"
            className="mt-8 grid grid-cols-1 items-center gap-8 rounded-[4px] border border-[rgba(200,146,46,0.28)] bg-[#241912]/70 p-5 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.3)] bg-[#18120E]">
                {activeReducedStep <= 2 && (
                  <Image
                    src="/images/craft-kunda-hands.png"
                    alt="Atreyapuram artisan lifting a freshly formed rice sheet off the heated inverted kunda"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                )}
                {activeReducedStep >= 3 && activeReducedStep <= 5 && (
                  <Image
                    src="/images/craft-ghee-drizzle.png"
                    alt="Molten cow ghee poured over crisp rice parchment with Konaseema jaggery and dry fruits"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                )}
                {activeReducedStep === 6 && (
                  <div className="relative h-full w-full bg-[#EAE0CE]">
                    <Image
                      src="/images/box-nine-of-ten-open.png"
                      alt="Open REKUYA keepsake gift box with nine cushioned Pootharekulu rolls and final tenth slot completed"
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-contain"
                    />
                    <div
                      style={{
                        left: "70.3%",
                        top: "51.2%",
                        width: "8.5%",
                        height: "26.8%",
                      }}
                      className="absolute flex items-center justify-center rounded-[2px] border border-[#E3B65B] bg-gradient-to-b from-[#F5E6C8] via-[#E8CCA0] to-[#DFBD88] shadow-inner"
                    >
                      <span className="font-mono-stamp rotate-90 text-[8px] tracking-[0.14em] text-[#231710] uppercase">
                        10/10
                      </span>
                    </div>
                    <div
                      style={{
                        left: "4%",
                        top: "28%",
                        width: "18%",
                        height: "40%",
                      }}
                      className="absolute flex items-center justify-center"
                    >
                      <AtreyapuramSeal
                        tone="gold"
                        topText="REKUYA • BATCH FRESH"
                        bottomText="10 / 10 COMPLETE"
                        className="h-full max-h-24 w-full max-w-24"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono-stamp text-[11px] tracking-[0.22em] text-[#E3B65B] uppercase">
                {reducedAct.eyebrow}
              </p>
              <h3 className="font-serif-display mt-3 text-3xl font-medium tracking-[-0.02em] text-[#FAF6EE] sm:text-4xl">
                {reducedAct.title}
              </h3>
              <p className="mt-3 text-base leading-[1.65] text-[#C9BCAE]">
                {reducedAct.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleClaimBoxClick}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-[4px] bg-[#C8922E] px-6 py-3.5 text-sm font-semibold tracking-[0.04em] text-[#18120E] transition-colors hover:bg-[#E3B65B]"
                >
                  <span>Claim This Fresh Box — From ₹329</span>
                  <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ==============================================================
           PINNED 100svh 6-ACT CHOREOGRAPHED CRAFT STAGE
           ============================================================== */
        <div
          ref={stageRef}
          data-craft-stage
          className="relative h-[100svh] max-h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#18120E] pt-20"
        >
          {/* Child Warmth Backdrop (NEVER animate pinned stageRef itself) */}
          <div
            data-craft-bg-warmth
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(75% 70% at 38% 48%, rgba(168, 106, 61, 0.24) 0%, rgba(36, 25, 18, 0.92) 56%, rgba(24, 18, 14, 1) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-4 pb-4 sm:px-8 sm:pb-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:pb-6">
            {/* TOP / LEFT (48% inner height mobile, 7 cols desktop): Unified 4:3 Craft Stage */}
            <div className="flex h-[48%] min-h-[190px] items-center justify-center py-1 lg:col-span-7 lg:h-full lg:py-0">
              <div
                data-craft-canvas-wrap
                style={{ perspective: "1200px" }}
                className="relative aspect-[4/3] w-[min(100%,calc(38svh*1.3333))] lg:w-[min(100%,590px,calc(70svh*1.3333))]"
              >
                <div
                  ref={cameraRef}
                  data-craft-camera
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative h-full w-full will-change-transform"
                >
                  {/* ACT 1 & 2: Heated Inverted Kunda + Ember + Cotton Cloth + Batter Film */}
                  <div
                    data-craft-kunda-group
                    className="absolute inset-0 z-20 flex items-center justify-center"
                  >
                    {/* Subtle Photographic Kunda Artisan Backing */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[6%] overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.24)] opacity-45"
                    >
                      <Image
                        src="/images/craft-kunda-hands.png"
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 90vw, 590px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#18120E] via-[#18120E]/45 to-[#18120E]/65" />
                    </div>

                    {/* Radial Wood-Ember Glow */}
                    <div
                      data-craft-ember-glow
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[12%] h-[42%] w-[64%] rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(227,138,46,0.62) 0%, rgba(139,30,36,0.34) 48%, rgba(24,18,14,0) 76%)",
                      }}
                    />

                    {/* Rising Heat Waves */}
                    <svg
                      viewBox="0 0 360 120"
                      className="pointer-events-none absolute bottom-[22%] w-[62%] overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        data-craft-heat-waves
                        d="M70 90 Q86 65 72 40 T76 5"
                        fill="none"
                        stroke="#E3B65B"
                        strokeOpacity="0.55"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        data-craft-heat-waves
                        d="M180 96 Q198 68 180 42 T184 2"
                        fill="none"
                        stroke="#E3B65B"
                        strokeOpacity="0.7"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <path
                        data-craft-heat-waves
                        d="M290 90 Q274 65 288 40 T284 5"
                        fill="none"
                        stroke="#E3B65B"
                        strokeOpacity="0.55"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Inverted Terracotta Earthen Kunda Dome */}
                    <svg
                      data-craft-kunda-dome
                      viewBox="0 0 400 280"
                      className="relative z-10 w-[76%]"
                      aria-hidden="true"
                    >
                      <defs>
                        <radialGradient
                          id={`kunda-clay-${uid}`}
                          cx="50%"
                          cy="36%"
                          r="62%"
                        >
                          <stop offset="0%" stopColor="#9C5738" />
                          <stop offset="58%" stopColor="#5D2E1C" />
                          <stop offset="100%" stopColor="#2A150E" />
                        </radialGradient>
                      </defs>
                      <ellipse
                        cx="200"
                        cy="228"
                        rx="156"
                        ry="24"
                        fill="#120C09"
                        fillOpacity="0.78"
                      />
                      <path
                        d="M 54 218 C 58 100 120 48 200 48 C 280 48 342 100 346 218 Z"
                        fill={`url(#kunda-clay-${uid})`}
                        stroke="rgba(227,182,91,0.35)"
                        strokeWidth="1.5"
                      />
                      <ellipse
                        cx="200"
                        cy="218"
                        rx="148"
                        ry="22"
                        fill="#3B1D13"
                        stroke="#C8922E"
                        strokeOpacity="0.4"
                        strokeWidth="1.2"
                      />
                    </svg>

                    {/* Translucent Jaya Rice Batter Film over Kunda Dome */}
                    <div
                      data-craft-batter-film
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[21%] z-20 aspect-square w-[43%] rounded-full border border-[#FAF6EE]/50 shadow-[0_0_24px_rgba(250,246,238,0.18)]"
                      style={{
                        background:
                          "radial-gradient(circle at 42% 38%, rgba(255,252,246,0.74) 0%, rgba(243,235,220,0.52) 62%, rgba(234,224,206,0.22) 100%)",
                      }}
                    />

                    {/* Folded Cotton Cloth Wiper */}
                    <div
                      data-craft-cloth-wiper
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[28%] z-30 h-[15%] w-[24%] rounded-[4px] border border-[#FAF6EE]/70 bg-gradient-to-br from-[#FAF6EE] to-[#D8CBB8] shadow-lg"
                    />
                  </div>

                  {/* ACT 2–5: Dark Marble & Antique Brass Rolling Surface */}
                  <div
                    data-craft-work-surface
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[8%] z-0 rounded-[4px] border border-[rgba(200,146,46,0.32)] shadow-[0_24px_56px_rgba(0,0,0,0.65)]"
                    style={{
                      background:
                        "radial-gradient(90% 80% at 50% 45%, #2D2119 0%, #1C140F 74%, #140E0B 100%)",
                    }}
                  />

                  {/* ACT 6: Open REKUYA 9/10 Luxury Keepsake Gift Box (z-10 so Roll #10 at z-30 settles visibly into Slot #10) */}
                  <div
                    data-craft-gift-box
                    className="pointer-events-none absolute inset-0 z-10 aspect-[4/3] h-full w-full overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.34)] bg-[#EAE0CE] shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
                  >
                    <Image
                      src="/images/box-nine-of-ten-open.png"
                      alt="REKUYA keepsake rigid box with nine cushioned Pootharekulu rolls and final empty tenth slot"
                      fill
                      sizes="(max-width: 1024px) 92vw, 590px"
                      className="object-contain"
                    />

                    {/* Exact Measured Empty Glowing Cream Cavity Slot #10 */}
                    <div
                      ref={slot10Ref}
                      data-craft-box-slot-10
                      style={{
                        left: "70.3%",
                        top: "51.2%",
                        width: "8.5%",
                        height: "26.8%",
                      }}
                      className="absolute"
                    >
                      <div
                        data-craft-slot-pulse
                        className="h-full w-full rounded-[2px] border border-[#E3B65B] shadow-[0_0_18px_rgba(227,182,91,0.65)]"
                      />
                    </div>

                    {/* AtreyapuramSeal Stamp Over Left Charcoal Open Lid */}
                    <div
                      data-craft-batch-seal
                      style={{
                        left: "4%",
                        top: "28%",
                        width: "18%",
                        height: "40%",
                      }}
                      className="absolute flex items-center justify-center"
                    >
                      <AtreyapuramSeal
                        tone="gold"
                        topText="REKUYA • BATCH FRESH"
                        bottomText="10 / 10 COMPLETE"
                        className="h-full max-h-24 w-full max-w-24 drop-shadow-[0_6px_14px_rgba(0,0,0,0.6)]"
                      />
                    </div>
                  </div>

                  {/* ACT 2–6: Layered Reku Parcel + Fillings + Fold + Roll #10 (z-30 above box) */}
                  <div
                    data-craft-reku-assembly
                    style={{ transformStyle: "preserve-3d" }}
                    className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                  >
                    {/* Base Flat Parcel Container */}
                    <div
                      data-craft-parcel-flat
                      className="relative h-[58%] w-[58%] will-change-transform"
                    >
                      {/* Reku Sheet 1 (Fibrous Translucent Jaya Rice Paper) */}
                      <div
                        data-craft-reku-1
                        className="absolute inset-0 overflow-hidden rounded-[4px] border border-[#FAF6EE]/65 shadow-[0_12px_30px_rgba(0,0,0,0.45)] will-change-transform"
                        style={{
                          background:
                            "radial-gradient(circle at 46% 42%, rgba(252,248,240,0.96) 0%, rgba(242,232,214,0.9) 68%, rgba(226,210,185,0.82) 100%)",
                        }}
                      >
                        <svg
                          viewBox="0 0 200 150"
                          className="h-full w-full opacity-35"
                          aria-hidden="true"
                        >
                          <path
                            d="M0 24 L200 18 M0 52 L200 48 M0 82 L200 76 M0 112 L200 108 M18 0 L24 150 M62 0 L56 150 M108 0 L114 150 M158 0 L150 150"
                            stroke="#B99C76"
                            strokeWidth="0.7"
                            fill="none"
                          />
                        </svg>
                        <div
                          data-craft-reku-1-curl
                          className="absolute inset-0 rounded-[4px] border-2 border-[#E3B65B]/55"
                        />
                      </div>

                      {/* ACT 3A: Molten Cow Ghee Macro Blend + Drops + Sheen */}
                      <div
                        data-craft-ghee-layer
                        className="absolute inset-0 overflow-hidden rounded-[4px]"
                      >
                        <div
                          data-craft-ghee-photo
                          className="relative h-full w-full"
                        >
                          <Image
                            src="/images/craft-ghee-drizzle.png"
                            alt=""
                            fill
                            sizes="(max-width: 1024px) 75vw, 380px"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-[#FAF6EE]/20 mix-blend-soft-light" />
                        </div>

                        <div
                          data-craft-ghee-sheen
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(115deg, rgba(227,182,91,0.12) 0%, rgba(227,182,91,0.58) 46%, rgba(200,146,46,0.22) 100%)",
                          }}
                        />

                        <svg
                          viewBox="0 0 200 120"
                          className="absolute inset-0 h-full w-full overflow-visible"
                          aria-hidden="true"
                        >
                          <circle
                            data-craft-ghee-drops
                            cx="72"
                            cy="44"
                            r="6"
                            fill="#E3B65B"
                          />
                          <circle
                            data-craft-ghee-drops
                            cx="104"
                            cy="38"
                            r="8"
                            fill="#C8922E"
                          />
                          <circle
                            data-craft-ghee-drops
                            cx="132"
                            cy="48"
                            r="5.5"
                            fill="#F2C96B"
                          />
                        </svg>
                      </div>

                      {/* ACT 3B: Bellam Jaggery Dust + Staggered Nut Cascade */}
                      <div
                        data-craft-fillings-layer
                        className="absolute inset-0"
                      >
                        <div
                          data-craft-jaggery-dust
                          className="absolute inset-[14%] rounded-full"
                          style={{
                            background:
                              "radial-gradient(circle, rgba(140,74,28,0.52) 0%, rgba(168,106,61,0.28) 54%, rgba(140,74,28,0) 78%)",
                          }}
                        />

                        {NUT_PARTICLES.map((nut) => (
                          <span
                            key={nut.id}
                            data-craft-nut
                            style={{
                              left: nut.left,
                              top: nut.top,
                              width: `${nut.size}px`,
                              height: `${Math.round(nut.size * 0.72)}px`,
                              transform: `rotate(${nut.baseRot}deg)`,
                            }}
                            className={`absolute block shadow-sm ${
                              nut.kind === "pista"
                                ? "rounded-[3px] bg-[#5B7A4B]"
                                : nut.kind === "cashew"
                                  ? "rounded-full bg-[#EADBC8]"
                                  : nut.kind === "almond"
                                    ? "rounded-[3px] bg-[#A86A3D]"
                                    : "rounded-[3px] bg-[#8C4A1C]"
                            }`}
                          />
                        ))}
                      </div>

                      {/* ACT 4: Second Translucent Reku Sheet + Second Ghee Kiss */}
                      <div
                        data-craft-reku-2
                        className="absolute inset-0 rounded-[4px] border border-[#FAF6EE]/75 shadow-md"
                        style={{
                          background:
                            "radial-gradient(circle at 54% 48%, rgba(255,250,242,0.88) 0%, rgba(243,234,216,0.78) 72%, rgba(226,209,182,0.72) 100%)",
                        }}
                      />
                      <div
                        data-craft-ghee-kiss-2
                        className="absolute inset-[10%] rounded-full"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(227,182,91,0.45) 0%, rgba(200,146,46,0.16) 60%, transparent 80%)",
                        }}
                      />

                      {/* ACT 5A: Left & Right Hem Tuck Simulation */}
                      <div
                        data-craft-flap-left
                        className="absolute inset-y-0 left-0 w-[22%] rounded-l-[4px] border-r border-[#C8922E]/45 bg-[#EFE2CB]/95 shadow-md"
                      />
                      <div
                        data-craft-flap-right
                        className="absolute inset-y-0 right-0 w-[22%] rounded-r-[4px] border-l border-[#C8922E]/45 bg-[#EFE2CB]/95 shadow-md"
                      />
                    </div>

                    {/* ACT 5B & 6: Finished Hand-Rolled Poothareku #10 (horizontal -> 90deg vertical cavity) */}
                    <div
                      ref={rollRef}
                      data-craft-finished-roll
                      className="absolute z-30 h-[15%] w-[44%] overflow-hidden rounded-[4px] border border-[#C8922E]/70 shadow-[0_14px_32px_rgba(0,0,0,0.55)] will-change-transform"
                      style={{
                        background:
                          "linear-gradient(180deg, #F6ECD8 0%, #EAD7B7 44%, #D9BD8E 82%, #C9A66E 100%)",
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-45"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(90deg, rgba(168,118,31,0.16) 0px, rgba(168,118,31,0.16) 1px, transparent 1px, transparent 7px)",
                        }}
                      />
                      <div
                        data-craft-roll-sheen
                        aria-hidden="true"
                        className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BOTTOM / RIGHT (52% inner height mobile, 5 cols desktop): Editorial Copy + Rail + CTA */}
            <div
              data-craft-editorial-panel
              className="flex h-[52%] flex-col justify-between py-1.5 sm:py-3 lg:col-span-5 lg:h-auto lg:justify-center lg:gap-6 lg:py-4"
            >
              <div>
                {/* Discrete Step Counter & Ingredient Meter (DOM refs: zero React re-render on scroll) */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(250,246,238,0.14)] pb-2.5">
                  <span
                    ref={stepCounterRef}
                    data-craft-step-counter
                    className="font-mono-stamp tabular-nums text-[11px] font-medium tracking-[0.22em] text-[#E3B65B] uppercase"
                  >
                    STEP 01 / 06
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[rgba(200,146,46,0.3)] bg-[#241912] px-2.5 py-1">
                    <Flame
                      className="h-3 w-3 shrink-0 stroke-[1.5] text-[#E3B65B]"
                      aria-hidden="true"
                    />
                    <span
                      ref={ingredientPillRef}
                      data-craft-ingredient-pill
                      className="font-mono-stamp text-[9px] tracking-[0.14em] text-[#FAF6EE] uppercase sm:text-[10px]"
                    >
                      {CRAFT_ACTS[0].ingredientMeter}
                    </span>
                  </span>
                </div>

                {/* Interactive Progress Rail: Horizontal 6-pills (mobile) / Vertical track (desktop) */}
                <div
                  data-craft-rail
                  className="mt-3 flex flex-col gap-2 lg:flex-row lg:items-start lg:gap-5"
                >
                  <div
                    data-craft-rail-track
                    className="relative h-1 w-full overflow-hidden rounded-full bg-[rgba(250,246,238,0.14)] lg:h-40 lg:w-1"
                  >
                    <div
                      data-craft-rail-fill
                      className="h-full w-full bg-[#E3B65B] will-change-transform"
                    />
                  </div>

                  <div className="grid grid-cols-6 gap-1.5 lg:flex lg:flex-1 lg:flex-col lg:gap-1.5">
                    {CRAFT_ACTS.map((act) => (
                      <button
                        key={act.code}
                        type="button"
                        data-craft-step-btn={act.stepNumber}
                        data-act-label={act.label}
                        data-active={act.stepNumber === 1 ? "true" : "false"}
                        onClick={() => handleJumpToAct(act)}
                        className="group flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-[rgba(250,246,238,0.12)] px-1.5 py-1 text-left transition-colors hover:border-[#E3B65B] data-[active=true]:border-[#E3B65B] data-[active=true]:bg-[#241912] lg:justify-start lg:px-2.5 lg:py-1.5"
                      >
                        <span className="font-mono-stamp text-[10px] tracking-[0.16em] text-[#E3B65B]">
                          {act.code}
                        </span>
                        <span className="hidden text-xs font-medium text-[#C9BCAE] group-data-[active=true]:text-[#FAF6EE] lg:inline">
                          {act.shortTitle}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 6 Stacked Editorial Copy Panels (1x1 grid overlay = zero height jump) */}
              <div
                data-craft-copy-stack
                className="relative grid min-h-[118px] items-start lg:min-h-[175px]"
              >
                {CRAFT_ACTS.map((act, idx) => (
                  <article
                    key={act.code}
                    data-craft-copy={act.stepNumber}
                    className={`col-start-1 row-start-1 ${
                      idx > 0 ? "invisible opacity-0" : ""
                    }`}
                  >
                    <p className="font-mono-stamp text-[10px] tracking-[0.2em] text-[#E3B65B] uppercase sm:text-[11px]">
                      {act.eyebrow}
                    </p>
                    <h2 className="font-serif-display mt-1.5 text-2xl leading-[1.08] font-medium tracking-[-0.02em] text-[#FAF6EE] sm:text-3xl lg:text-4xl">
                      {act.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-xs leading-[1.55] text-[#C9BCAE] sm:line-clamp-none sm:text-base sm:leading-[1.65]">
                      {act.description}
                    </p>
                  </article>
                ))}
              </div>

              {/* Act 6 Conversion CTA */}
              <div
                data-craft-final-cta
                className="invisible pt-1 opacity-0"
              >
                <button
                  type="button"
                  onClick={handleClaimBoxClick}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[4px] bg-[#C8922E] px-6 py-3.5 text-sm font-semibold tracking-[0.04em] text-[#18120E] transition-colors hover:bg-[#E3B65B] sm:w-auto"
                >
                  <span>Claim This Fresh Box — From ₹329</span>
                  <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

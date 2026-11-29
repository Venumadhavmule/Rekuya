"use client";

import React, { useCallback, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowRight, Flame } from "lucide-react";
import { CRAFT_ACTS, type CraftActSpec } from "@/data/craft-steps";
import { AtreyapuramSeal } from "@/components/brand/RekuyaIdentity";
import { CraftRoll3DCanvas } from "@/components/sections/CraftRoll3DCanvas";
import { gsap, ScrollTrigger, SILK_EASE, useGSAP } from "@/lib/gsap";
import { assetUrl } from "@/lib/assets";
import { scrollToSectionById } from "@/lib/scroll";

const ACT_PROGRESS_BOUNDS = [0, 0.16, 0.32, 0.5, 0.65, 0.82] as const;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function resolveActIndex(progress: number): number {
  for (let i = ACT_PROGRESS_BOUNDS.length - 1; i >= 0; i--) {
    if (progress >= ACT_PROGRESS_BOUNDS[i] - 0.005) {
      return i;
    }
  }
  return 0;
}

export function CraftSequenceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const rollRef = useRef<HTMLDivElement>(null);
  const slot10Ref = useRef<HTMLDivElement>(null);
  const stepCounterRef = useRef<HTMLSpanElement>(null);
  const ingredientPillRef = useRef<HTMLSpanElement>(null);
  const lastActIdxRef = useRef<number>(0);

  // Imperative Three.js roll scrub refs (zero React re-renders during scroll)
  const roll3DProgressRef = useRef<number>(0);
  const roll3DActiveRef = useRef<boolean>(false);
  const render3DFnRef = useRef<(() => void) | null>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [activeReducedStep, setActiveReducedStep] = useState<number>(1);

  const handleRegisterRender = useCallback((fn: () => void) => {
    render3DFnRef.current = fn;
  }, []);

  const handleWebglFallback = useCallback(() => {
    setWebglFallback(true);
  }, []);

  const syncActReadout = (actIdx: number) => {
    const act = CRAFT_ACTS[actIdx];
    if (!act) return;

    if (stepCounterRef.current) {
      stepCounterRef.current.textContent = `STEP ${act.code} / 06`;
    }
    if (ingredientPillRef.current) {
      ingredientPillRef.current.textContent = act.ingredientMeter;
    }

    const scopeEl = sectionRef.current;
    if (!scopeEl) return;

    const stepButtons = scopeEl.querySelectorAll<HTMLElement>(
      "[data-craft-step-btn]"
    );
    stepButtons.forEach((btn) => {
      const btnStep = Number(btn.dataset.craftStepBtn);
      btn.setAttribute(
        "data-active",
        btnStep === act.stepNumber ? "true" : "false"
      );
    });
  };

  const { contextSafe } = useGSAP(
    () => {
      if (isReducedMotion) {
        return;
      }

      const sectionEl = sectionRef.current;
      const stageEl = stageRef.current;
      const cameraEl = cameraRef.current;
      const rollEl = rollRef.current;
      const slot10El = slot10Ref.current;

      if (!sectionEl || !stageEl || !cameraEl || !rollEl || !slot10El) return;

      // Transform-invariant center delta from Roll #10 center to Slot #10 center
      const computeSlot10Delta = () => {
        const rollCx = rollEl.offsetLeft + rollEl.offsetWidth / 2;
        const rollCy = rollEl.offsetTop + rollEl.offsetHeight / 2;
        const slotCx = slot10El.offsetLeft + slot10El.offsetWidth / 2;
        const slotCy = slot10El.offsetTop + slot10El.offsetHeight / 2;
        return {
          x: slotCx - rollCx,
          y: slotCy - rollCy,
        };
      };

      const mm = gsap.matchMedia();

      const setupPinnedTimeline = (isDesktop: boolean) => {
        lastActIdxRef.current = 0;
        syncActReadout(0);

        // Initial deterministic states before scrub starts (zero FOUC, strictly photorealistic layers)
        gsap.set("[data-craft-bg-warmth]", { autoAlpha: 0 });
        gsap.set('[data-craft-copy="1"]', { autoAlpha: 1, y: 0 });
        gsap.set(
          '[data-craft-copy="2"], [data-craft-copy="3"], [data-craft-copy="4"], [data-craft-copy="5"], [data-craft-copy="6"]',
          { autoAlpha: 0, y: 18 }
        );

        // Act 1: Fire Kunda visible, Batter Wipe starts clipped left
        gsap.set("[data-craft-act1-wrap]", { autoAlpha: 1, scale: 1 });
        gsap.set("[data-craft-fire-photo]", { scale: 1.04 });
        gsap.set("[data-craft-batter-wipe]", {
          autoAlpha: 0,
          xPercent: -2.5,
          scale: 1.03,
        });

        // Act 2: Real Peel Photo
        gsap.set("[data-craft-act2-peel]", {
          autoAlpha: 0,
          scale: 1.06,
          yPercent: 4,
        });

        // Act 3 & 4: Real Molten Ghee + Nuts Bed & Translucent 2nd Reku Veil
        gsap.set("[data-craft-slate-stage]", { autoAlpha: 0, scale: 0.96 });
        gsap.set("[data-craft-ghee-bed]", { autoAlpha: 1, scale: 1.02 });
        gsap.set("[data-craft-ghee-shimmer]", {
          clipPath: "inset(0 100% 0 0)",
          autoAlpha: 0,
        });
        gsap.set("[data-craft-reku-2-veil]", {
          yPercent: -22,
          rotationX: 14,
          scale: 1.04,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-ghee-kiss-2]", {
          clipPath: "circle(0% at 50% 50%)",
          autoAlpha: 0,
        });

        // Act 5: Three.js 3D Folding & Rolling Sheet + Photographic Roll Transition
        gsap.set("[data-craft-3d-stage]", { autoAlpha: 0, scale: 0.96 });
        gsap.set(rollEl, {
          x: 0,
          y: 0,
          scale: 1.85,
          rotation: -90,
          autoAlpha: 0,
        });

        // Act 6: Open 9/10 Keepsake Box + Slot 10 Glow + Seal + Final CTA
        gsap.set(cameraEl, { scale: 1, yPercent: 0 });
        gsap.set("[data-craft-gift-box]", { scale: 0.92, y: 18, autoAlpha: 0 });
        gsap.set("[data-craft-slot-pulse]", { autoAlpha: 0.92, scale: 1 });
        gsap.set("[data-craft-batch-seal]", {
          scale: 1.35,
          rotation: -10,
          autoAlpha: 0,
        });
        gsap.set("[data-craft-final-cta]", { y: 14, autoAlpha: 0 });

        roll3DProgressRef.current = 0;
        roll3DActiveRef.current = false;

        const railFillVarsFrom = isDesktop
          ? { scaleY: 0, scaleX: 1, transformOrigin: "top center" }
          : { scaleX: 0, scaleY: 1, transformOrigin: "left center" };
        const railFillVarsTo = {
          scaleY: 1,
          scaleX: 1,
          duration: 10,
          ease: "none",
        };

        const roll3DState = { progress: 0 };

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

        // Continuous Progress Rail spanning 0 -> 10s
        tl.fromTo(
          "[data-craft-rail-fill]",
          railFillVarsFrom,
          railFillVarsTo,
          0
        );

        // ============================================================
        // ACT 1: "kunda" (0.00 -> 1.60 | 0%–16%)
        // Wood-fired Kunda -> Real artisan cloth wipe leaving wet lacy Reku
        // ============================================================
        tl.addLabel("kunda", 0)
          .to(
            "[data-craft-fire-photo]",
            { scale: 1, duration: 1.4, ease: "sine.out" },
            0
          )
          .to(
            "[data-craft-batter-wipe]",
            {
              autoAlpha: 1,
              xPercent: 0,
              scale: 1,
              duration: 0.92,
              ease: SILK_EASE,
            },
            0.38
          );

        // ============================================================
        // ACT 2: "peel" (1.60 -> 3.20 | 16%–32%)
        // Real hand peeling translucent Reku -> settles on dark slate
        // ============================================================
        tl.addLabel("peel", 1.6)
          .to(
            '[data-craft-copy="1"]',
            { autoAlpha: 0, y: -14, duration: 0.24, ease: "power2.in" },
            1.6
          )
          .to(
            '[data-craft-copy="2"]',
            { autoAlpha: 1, y: 0, duration: 0.3, ease: SILK_EASE },
            1.72
          )
          .to(
            "[data-craft-act1-wrap]",
            { autoAlpha: 0, scale: 0.96, duration: 0.45, ease: "power2.inOut" },
            1.65
          )
          .to(
            "[data-craft-act2-peel]",
            {
              autoAlpha: 1,
              scale: 1,
              yPercent: 0,
              duration: 0.65,
              ease: SILK_EASE,
            },
            1.75
          )
          .to(
            "[data-craft-act2-peel]",
            {
              yPercent: -4,
              scale: 0.97,
              autoAlpha: 0,
              duration: 0.45,
              ease: "power2.in",
            },
            2.75
          )
          .to(
            "[data-craft-slate-stage]",
            { autoAlpha: 1, scale: 1, duration: 0.5, ease: SILK_EASE },
            2.75
          );

        // ============================================================
        // ACT 3: "fill" (3.20 -> 5.00 | 32%–50%)
        // Full-stage macro brass spoon pouring pure cow ghee + bellam & nuts
        // ============================================================
        tl.addLabel("fill", 3.2)
          .to(
            '[data-craft-copy="2"]',
            { autoAlpha: 0, y: -14, duration: 0.24, ease: "power2.in" },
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
            "[data-craft-ghee-bed]",
            { scale: 1, duration: 1.5, ease: "sine.out" },
            3.25
          )
          .to(
            "[data-craft-ghee-shimmer]",
            {
              clipPath: "inset(0 0% 0 0)",
              autoAlpha: 0.55,
              duration: 0.85,
              ease: SILK_EASE,
            },
            3.5
          )
          .to(
            "[data-craft-ghee-shimmer]",
            { autoAlpha: 0.16, duration: 0.45 },
            4.45
          );

        // ============================================================
        // ACT 4: "layer" (5.00 -> 6.50 | 50%–65%)
        // Real translucent lacy 2nd Jaya rice sheet settles over filling
        // ============================================================
        tl.addLabel("layer", 5.0)
          .to(
            '[data-craft-copy="3"]',
            { autoAlpha: 0, y: -14, duration: 0.24, ease: "power2.in" },
            5.0
          )
          .to(
            '[data-craft-copy="4"]',
            { autoAlpha: 1, y: 0, duration: 0.3, ease: SILK_EASE },
            5.12
          )
          .to(
            "[data-craft-ghee-bed]",
            {
              autoAlpha: 0.44,
              scale: 0.985,
              duration: 0.55,
              ease: "power2.out",
            },
            4.92
          )
          .to(
            "[data-craft-reku-2-veil]",
            {
              yPercent: 0,
              rotationX: 0,
              scale: 1,
              autoAlpha: 0.96,
              duration: 0.62,
              ease: SILK_EASE,
            },
            4.92
          )
          .to(
            "[data-craft-ghee-kiss-2]",
            {
              clipPath: "circle(56% at 50% 50%)",
              autoAlpha: 0.72,
              duration: 0.5,
              ease: SILK_EASE,
            },
            5.38
          );

        // ============================================================
        // ACT 5: "roll" (6.50 -> 8.20 | 65%–82%)
        // Three.js WebGL 3D hem tuck + tight spiral roll -> real photo roll
        // ============================================================
        tl.addLabel("roll", 6.5)
          .to(
            '[data-craft-copy="4"]',
            { autoAlpha: 0, y: -14, duration: 0.24, ease: "power2.in" },
            6.5
          )
          .to(
            '[data-craft-copy="5"]',
            { autoAlpha: 1, y: 0, duration: 0.3, ease: SILK_EASE },
            6.62
          )
          .to(
            "[data-craft-slate-stage]",
            { autoAlpha: 0, duration: 0.42, ease: "power2.inOut" },
            6.5
          )
          .to(
            "[data-craft-3d-stage]",
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.36,
              ease: "power2.out",
              onStart: () => {
                roll3DActiveRef.current = true;
                render3DFnRef.current?.();
              },
            },
            6.52
          )
          .to(
            roll3DState,
            {
              progress: 1,
              duration: 1.38,
              ease: "power1.inOut",
              onUpdate: () => {
                roll3DActiveRef.current = true;
                roll3DProgressRef.current = roll3DState.progress;
                render3DFnRef.current?.();
              },
            },
            6.62
          )
          .to(
            rollEl,
            {
              autoAlpha: 1,
              scale: 1.95,
              rotation: -90,
              duration: 0.28,
              ease: "power2.out",
            },
            7.88
          )
          .to(
            "[data-craft-3d-stage]",
            { autoAlpha: 0, duration: 0.26, ease: "power2.in" },
            7.94
          );

        // ============================================================
        // ACT 6: "box" (8.20 -> 10.00 | 82%–100%)
        // Real Poothareku rotates into vertical cavity & locks into Slot #10
        // ============================================================
        tl.addLabel("box", 8.2)
          .to(
            '[data-craft-copy="5"]',
            { autoAlpha: 0, y: -14, duration: 0.24, ease: "power2.in" },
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
            cameraEl,
            { scale: 0.9, yPercent: -1.5, duration: 0.6, ease: SILK_EASE },
            8.25
          )
          .to(
            "[data-craft-gift-box]",
            { scale: 1, y: 0, autoAlpha: 1, duration: 0.56, ease: SILK_EASE },
            8.28
          )
          .to(
            rollEl,
            {
              x: () => computeSlot10Delta().x,
              y: () => computeSlot10Delta().y,
              scale: 1,
              rotation: 0,
              duration: 0.68,
              ease: SILK_EASE,
            },
            8.48
          )
          .to(
            "[data-craft-slot-pulse]",
            { autoAlpha: 0.14, scale: 0.96, duration: 0.3 },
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
    scrollToSectionById("flavor-showcase", 80);
  });

  const reducedAct = CRAFT_ACTS[activeReducedStep - 1] ?? CRAFT_ACTS[0];

  // ============================================================================
  // REDUCED-MOTION FALLBACK: Interactive 6-Step Photorealistic Storyboard
  // ============================================================================
  if (isReducedMotion) {
    return (
      <section
        ref={sectionRef}
        id="craft-sequence"
        data-craft-section
        aria-label="How Atreyapuram Pootharekulu Is Handcrafted"
        className="rekuya-grain-dark scroll-mt-20 relative bg-[#18120E] pt-28 pb-20 text-[#FAF6EE] sm:pt-32 sm:pb-24"
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[rgba(250,246,238,0.14)] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-stamp text-[11px] font-medium tracking-[0.22em] text-[#E3B65B] uppercase">
                SIX-ACT ARTISANAL STORYBOARD
              </p>
              <h2 className="mt-2 font-serif-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.015em]">
                From Heated Kunda to Final Box Slot.
              </h2>
            </div>

            <button
              type="button"
              onClick={handleClaimBoxClick}
              className="inline-flex cursor-pointer items-center gap-2 self-start rounded-[4px] bg-[#C8922E] px-5 py-3 text-xs font-semibold tracking-[0.04em] text-[#18120E] hover:bg-[#E3B65B]"
            >
              <span>Claim This Fresh Box — From ₹329</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5]" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Pootharekulu Crafting Steps"
            className="grid grid-cols-3 gap-2 sm:grid-cols-6"
          >
            {CRAFT_ACTS.map((act) => {
              const selected = activeReducedStep === act.stepNumber;
              return (
                <button
                  key={act.code}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveReducedStep(act.stepNumber)}
                  className={`cursor-pointer rounded-[4px] border px-3 py-2.5 text-left transition-colors ${
                    selected
                      ? "border-[#E3B65B] bg-[#241912] text-[#FAF6EE]"
                      : "border-[rgba(250,246,238,0.14)] bg-[#18120E] text-[#C9BCAE] hover:border-[rgba(200,146,46,0.4)]"
                  }`}
                >
                  <span className="block font-mono-stamp text-[10px] tracking-[0.2em] text-[#E3B65B]">
                    STEP {act.code}
                  </span>
                  <span className="mt-1 block text-xs font-medium">
                    {act.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="mt-6 grid grid-cols-1 items-center gap-8 rounded-[4px] border border-[rgba(200,146,46,0.28)] bg-[#241912] p-6 lg:grid-cols-12 lg:p-10"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[rgba(250,246,238,0.14)] bg-[#18120E] lg:col-span-6">
              {activeReducedStep === 1 && (
                <Image
                  src={assetUrl("/images/craft/act1-batter-wipe.png")}
                  alt="Artisan wiping wet Jaya rice batter across heated earthen Kunda"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              {activeReducedStep === 2 && (
                <Image
                  src={assetUrl("/images/craft-kunda-hands.png")}
                  alt="Atreyapuram artisan lifting a paper-thin reku sheet off the inverted earthen kunda"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              {activeReducedStep === 3 && (
                <Image
                  src={assetUrl("/images/craft-ghee-drizzle.png")}
                  alt="Molten cow ghee poured from brass spoon onto reku sheet with jaggery and nuts"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              {activeReducedStep === 4 && (
                <div className="relative h-full w-full">
                  <Image
                    src={assetUrl("/images/craft-ghee-drizzle.png")}
                    alt="First ghee and dry fruit layer"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover opacity-55"
                  />
                  <Image
                    src={assetUrl("/images/craft/reku-sheet-texture.png")}
                    alt="Second translucent Jaya rice sheet layered on top"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover opacity-75 mix-blend-screen"
                  />
                </div>
              )}
              {activeReducedStep === 5 && (
                <Image
                  src={assetUrl("/images/flavors/03-dry-fruit.png")}
                  alt="Hand-rolled crisp Atreyapuram Poothareku cylinder packed with dry fruits"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              {activeReducedStep === 6 && (
                <>
                  <Image
                    src={assetUrl("/images/box-nine-of-ten-open.png")}
                    alt="Open REKUYA keepsake gift box with final slot filled"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                  />
                  <div
                    style={{
                      left: "70.3%",
                      top: "51.2%",
                      width: "8.5%",
                      height: "26.8%",
                    }}
                    className="absolute flex items-center justify-center"
                  >
                    <Image
                      src={assetUrl("/images/craft/roll-slot10-real.png")}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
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
                </>
              )}
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono-stamp text-[11px] tracking-[0.22em] text-[#E3B65B] uppercase">
                {reducedAct.eyebrow}
              </p>
              <h3 className="mt-3 font-serif-display text-3xl font-medium sm:text-4xl">
                {reducedAct.title}
              </h3>
              <p className="mt-4 text-base leading-[1.7] text-[#C9BCAE]">
                {reducedAct.description}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-[2px] border border-[rgba(200,146,46,0.34)] bg-[#18120E] px-3 py-1.5 font-mono-stamp text-[10px] tracking-[0.18em] text-[#E3B65B] uppercase">
                <Flame className="h-3.5 w-3.5 stroke-[1.5]" />
                {reducedAct.ingredientMeter}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ============================================================================
  // FULL SCRUBBED SCROLL-CHOREOGRAPHED 6-ACT MASTER STAGE
  // ============================================================================
  return (
    <section
      ref={sectionRef}
      id="craft-sequence"
      data-craft-section
      aria-label="Interactive Pootharekulu Crafting Sequence"
      className="relative bg-[#18120E] text-[#FAF6EE]"
    >
      {/* Pinned 100svh Stage — NEVER animated directly; children only */}
      <div
        ref={stageRef}
        data-craft-stage
        className="rekuya-grain-dark relative flex h-[100svh] min-h-[580px] max-h-[100svh] w-full flex-col overflow-hidden bg-[#18120E] pt-20"
      >
        {/* Warmth Backdrop Transition (#18120E -> #241912) */}
        <div
          data-craft-bg-warmth
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(75% 70% at 52% 48%, rgba(84, 52, 30, 0.44) 0%, rgba(36, 25, 18, 0.92) 56%, rgba(24, 18, 14, 1) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pb-4 sm:px-8 sm:pb-6 lg:justify-center lg:px-12 lg:pb-8">
          <div className="flex h-full flex-col justify-between gap-3 lg:grid lg:h-auto lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* TOP / LEFT (48% inner height mobile, 7 cols desktop): Photorealistic + Three.js 4:3 Stage */}
            <div className="flex h-[48%] items-center justify-center lg:col-span-7 lg:h-auto">
              <div
                data-craft-canvas-wrap
                style={{ perspective: "1200px" }}
                className="relative aspect-[4/3] w-[min(100%,calc(38svh*1.3333))] lg:w-[min(100%,610px,calc(70svh*1.3333))]"
              >
                <div
                  ref={cameraRef}
                  data-craft-camera
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative h-full w-full will-change-transform"
                >
                  {/* ========================================================
                      ACT 1: Authentic Wood-Fired Inverted Kunda + Cloth Batter Wipe
                     ======================================================== */}
                  <div
                    data-craft-act1-wrap
                    className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.34)] bg-[#140E0B] shadow-[0_24px_56px_rgba(0,0,0,0.65)]"
                  >
                    <div
                      data-craft-fire-photo
                      className="relative h-full w-full will-change-transform"
                    >
                      <Image
                        src={assetUrl("/images/craft/act1-kunda-fire.png")}
                        alt="Wood-fired inverted earthen terracotta kunda pot heated over glowing embers with gentle steam"
                        fill
                        sizes="(max-width: 1024px) 92vw, 610px"
                        className="object-cover"
                      />
                    </div>

                    {/* Matching-angle Batter Cloth Wipe Photo Reveal */}
                    <div
                      data-craft-batter-wipe
                      className="absolute inset-0 will-change-transform"
                    >
                      <Image
                        src={assetUrl("/images/craft/act1-batter-wipe.png")}
                        alt="Artisan hand sweeping folded cotton cloth across the heated kunda leaving a translucent Jaya rice reku sheet"
                        fill
                        sizes="(max-width: 1024px) 92vw, 610px"
                        className="object-cover"
                      />
                    </div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18120E]/55 via-transparent to-[#18120E]/20"
                    />
                  </div>

                  {/* ========================================================
                      ACT 2: Real Finger-Peeling of Translucent Reku off Kunda
                     ======================================================== */}
                  <div
                    data-craft-act2-peel
                    className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.34)] bg-[#140E0B] shadow-[0_24px_56px_rgba(0,0,0,0.65)] will-change-transform"
                  >
                    <Image
                      src={assetUrl("/images/craft-kunda-hands.png")}
                      alt="Master woman artisan peeling a wafer-thin translucent rice sheet off the heated earthen kunda"
                      fill
                      sizes="(max-width: 1024px) 92vw, 610px"
                      className="object-cover object-[50%_58%]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18120E]/60 via-transparent to-[#18120E]/25"
                    />
                  </div>

                  {/* ========================================================
                      ACT 3 & 4: Real Molten Ghee + Bellam & Nuts Bed + 2nd Translucent Sheet Veil
                     ======================================================== */}
                  <div
                    data-craft-slate-stage
                    className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.36)] bg-[#140E0B] shadow-[0_24px_56px_rgba(0,0,0,0.65)] will-change-transform"
                  >
                    <div
                      data-craft-ghee-bed
                      className="relative h-full w-full will-change-transform"
                    >
                      <Image
                        src={assetUrl("/images/craft-ghee-drizzle.png")}
                        alt="Antique brass spoon pouring golden molten cow ghee onto fibrous Jaya rice parchment dusted with organic bellam and crushed nuts"
                        fill
                        sizes="(max-width: 1024px) 92vw, 610px"
                        className="object-cover"
                      />
                    </div>

                    {/* Warm Golden Cow Ghee Sheen Sweep */}
                    <div
                      data-craft-ghee-shimmer
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(110deg, rgba(227,182,91,0) 0%, rgba(227,182,91,0.34) 48%, rgba(200,146,46,0.08) 100%)",
                      }}
                    />

                    {/* ACT 4: Second Translucent Jaya Rice Sheet Gliding Over Filling */}
                    <div
                      data-craft-reku-2-veil
                      aria-hidden="true"
                      className="absolute inset-0 will-change-transform drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
                      style={{
                        WebkitMaskImage:
                          "radial-gradient(ellipse 46% 43% at 50% 52%, rgba(0,0,0,0.98) 66%, rgba(0,0,0,0.88) 77%, rgba(0,0,0,0.34) 88%, transparent 94%)",
                        maskImage:
                          "radial-gradient(ellipse 46% 43% at 50% 52%, rgba(0,0,0,0.98) 66%, rgba(0,0,0,0.88) 77%, rgba(0,0,0,0.34) 88%, transparent 94%)",
                      }}
                    >
                      <Image
                        src={assetUrl("/images/craft/reku-sheet-texture.png")}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 92vw, 610px"
                        className="object-cover opacity-95"
                      />
                      <div
                        data-craft-ghee-kiss-2
                        className="absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(circle at 50% 52%, rgba(227,182,91,0.42) 0%, rgba(200,146,46,0.16) 48%, rgba(250,246,238,0.12) 72%, transparent 86%)",
                        }}
                      />
                    </div>
                  </div>

                  {/* ========================================================
                      ACT 5: Three.js Real-Textured 3D Hem Tuck & Cylinder Roll
                     ======================================================== */}
                  <div
                    data-craft-3d-stage
                    className="pointer-events-none absolute inset-0 z-25 overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.28)] shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
                    style={{
                      background:
                        "radial-gradient(85% 75% at 50% 45%, #2B1E16 0%, #1B130E 70%, #140E0B 100%)",
                    }}
                  >
                    {!webglFallback ? (
                      <CraftRoll3DCanvas
                        rollProgressRef={roll3DProgressRef}
                        activeRef={roll3DActiveRef}
                        onRegisterRender={handleRegisterRender}
                        onFallback={handleWebglFallback}
                      />
                    ) : (
                      <Image
                        src={assetUrl("/images/flavors/03-dry-fruit.png")}
                        alt="Finished hand-rolled Poothareku cylinder"
                        fill
                        sizes="(max-width: 1024px) 92vw, 610px"
                        className="object-cover"
                      />
                    )}
                  </div>

                  {/* ========================================================
                      ACT 6: Open REKUYA 9/10 Luxury Keepsake Gift Box (z-10)
                     ======================================================== */}
                  <div
                    data-craft-gift-box
                    className="pointer-events-none absolute inset-0 z-10 aspect-[4/3] h-full w-full overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.34)] bg-[#EAE0CE] shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
                  >
                    <Image
                      src={assetUrl("/images/box-nine-of-ten-open.png")}
                      alt="REKUYA keepsake rigid box with nine cushioned Pootharekulu rolls and final empty tenth slot"
                      fill
                      sizes="(max-width: 1024px) 92vw, 610px"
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

                  {/* ========================================================
                      ACT 5 -> 6 HANDOFF: Real Photographic Poothareku Roll #10 (z-30)
                      Starts horizontal at center (scale 1.95, rotation -90) then locks 1:1 into Slot #10
                     ======================================================== */}
                  <div
                    data-craft-reku-assembly
                    className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                  >
                    <div
                      ref={rollRef}
                      data-craft-finished-roll
                      style={{ width: "7.4%", height: "24.6%" }}
                      className="relative drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)] will-change-transform"
                    >
                      <Image
                        src={assetUrl("/images/craft/roll-slot10-real.png")}
                        alt="Freshly hand-rolled Atreyapuram Poothareku settling into slot ten"
                        fill
                        sizes="180px"
                        className="object-contain"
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
                        className="group flex min-h-[38px] cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-[rgba(250,246,238,0.12)] px-1.5 py-2 text-left transition-colors hover:border-[#E3B65B] data-[active=true]:border-[#E3B65B] data-[active=true]:bg-[#241912] lg:min-h-0 lg:justify-start lg:px-2.5 lg:py-1.5"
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

                {/* Stacked Editorial Step Copy (1x1 grid prevents layout height shift) */}
                <div className="mt-3 grid grid-cols-1 sm:mt-4">
                  {CRAFT_ACTS.map((act) => (
                    <article
                      key={act.code}
                      data-craft-copy={act.stepNumber}
                      className="col-start-1 row-start-1"
                    >
                      <p className="font-mono-stamp text-[10px] tracking-[0.2em] text-[#E3B65B] uppercase sm:text-[11px]">
                        {act.eyebrow}
                      </p>
                      <h3 className="font-serif-display mt-1.5 text-[clamp(1.35rem,2.6vw,2.25rem)] leading-[1.12] font-medium tracking-[-0.015em] text-[#FAF6EE]">
                        {act.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-[13px] leading-[1.55] text-[#C9BCAE] sm:text-[15px] sm:leading-[1.65] lg:line-clamp-none">
                        {act.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Act 6 Peak Desire Conversion CTA */}
              <div data-craft-final-cta className="pt-1">
                <button
                  type="button"
                  onClick={handleClaimBoxClick}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[4px] bg-[#C8922E] px-6 py-3 text-xs font-semibold tracking-[0.04em] text-[#18120E] transition-colors hover:bg-[#E3B65B] sm:w-auto sm:py-3.5 sm:text-sm"
                >
                  <span>Claim This Fresh Box — From ₹329</span>
                  <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

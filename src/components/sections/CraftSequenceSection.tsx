"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { CRAFT_ACTS } from "@/data/craft-steps";
import { gsap, ScrollTrigger, SILK_EASE, useGSAP } from "@/lib/gsap";
import { CraftStage } from "./CraftStage";
import styles from "./CraftSequenceSection.module.css";

const ACT_STARTS = [0, 12, 25, 38, 51, 63, 74, 89] as const;
const ACT_STILLS = [7, 19, 32, 45, 57, 68.5, 84, 100] as const;

const LEFT_ACTS = CRAFT_ACTS.filter((a) => a.side === "left");
const RIGHT_ACTS = CRAFT_ACTS.filter((a) => a.side === "right");

export function CraftSequenceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const stepRef = useRef(0);
  const roll3DProgressRef = useRef(0);
  const roll3DActiveRef = useRef(false);
  const render3DFnRef = useRef<(() => void) | null>(null);
  const [webglFallback, setWebglFallback] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const handleRegister3DRender = useCallback((fn: () => void) => {
    render3DFnRef.current = fn;
  }, []);

  const handleWebglFallback = useCallback(() => {
    setWebglFallback(true);
  }, []);

  const { contextSafe } = useGSAP(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const frame = frameRef.current;
    const stage = stageRef.current;
    if (!section || !pin || !frame || !stage) return;

    const media = gsap.matchMedia();
    media.add(
      {
        always: "all",
        desktop: "(min-width: 960px) and (min-height: 610px)",
        phone: "(max-width: 959px) and (min-height: 700px)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        const desktop = Boolean(conditions?.desktop);
        const pinned = !conditions?.reduced && (desktop || conditions?.phone);
        const selected = stepRef.current;
        const find = gsap.utils.selector(stage);

        const kunda = find("[data-craft-kunda]");
        const firePulse = find("[data-craft-fire-pulse]");
        const spread = find("[data-craft-spread]");
        const wipeTrail = find("[data-craft-wipe-trail]");
        const fibre = find("[data-craft-fibre]");
        const steam = find("[data-craft-steam]");
        const fibreShimmer = find("[data-craft-fibre-shimmer]");
        const peel = find("[data-craft-peel]");
        const peelGlint = find("[data-craft-peel-glint]");
        const gheeBase = find("[data-craft-ghee-base]");
        const baseSheen = find("[data-craft-base-sheen]");
        const filling = find("[data-craft-filling]");
        const gheeSheen = find("[data-craft-ghee-sheen]");
        const humanFold = find("[data-craft-human-fold]");
        const slate = find("[data-craft-slate]");
        const stage3d = find("[data-craft-3d]");
        const box = find("[data-craft-box]");
        const slot = find("[data-craft-slot]");
        const roll = find("[data-craft-roll]");
        const rail = pin.querySelector("[data-craft-progress]");
        const order = pin.querySelector("[data-craft-order]");
        const hint = pin.querySelector("[data-craft-hint]");

        const roll3DState = { progress: 0 };

        // Ensure pot physically rises majestically out of woodfire embers while scrolling into section
        if (!conditions?.reduced) {
          gsap.fromTo(
            frame,
            { yPercent: 24, scale: 0.88, opacity: 0.35 },
            {
              yPercent: 0,
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                id: "craft-stage-entry",
                trigger: section,
                start: "top 94%",
                end: "top 8%",
                scrub: 0.25,
                invalidateOnRefresh: true,
                refreshPriority: 85,
              },
            }
          );
        } else {
          gsap.set(frame, { yPercent: 0, scale: 1, opacity: 1 });
        }

        gsap.set(
          [spread, fibre, peel, gheeBase, filling, humanFold, slate, stage3d, box, roll],
          { autoAlpha: 0 }
        );
        gsap.set(kunda, { autoAlpha: 1, scale: 1.07 });
        gsap.set(firePulse, { autoAlpha: 0.55, scale: 0.92 });
        gsap.set(spread, { scale: 1.05, xPercent: -2.5 });
        gsap.set(wipeTrail, { xPercent: -65, autoAlpha: 0 });
        gsap.set(fibre, { scale: 1.04 });
        gsap.set(steam, { yPercent: 18, scale: 0.92, autoAlpha: 0 });
        gsap.set(fibreShimmer, { xPercent: -55, autoAlpha: 0 });
        gsap.set(peel, { scale: 1.06, yPercent: 3 });
        gsap.set(peelGlint, { yPercent: 45, autoAlpha: 0 });
        gsap.set(gheeBase, { scale: 1.05, xPercent: 3 });
        gsap.set(baseSheen, { xPercent: -55, autoAlpha: 0 });
        gsap.set(filling, { scale: 1.06, yPercent: -2 });
        gsap.set(gheeSheen, { xPercent: -55, yPercent: -15, autoAlpha: 0 });
        gsap.set(humanFold, { scale: 1.05, yPercent: 2.5 });
        gsap.set(stage3d, { scale: 1, yPercent: 0 });
        gsap.set(box, { scale: 1.04 });
        gsap.set(slot, { autoAlpha: 0.85 });
        // Centered horizontally at exact (50%, 47%) coordinate & width of finished 3D cylinder
        gsap.set(roll, { scale: 2.68, rotation: -90, xPercent: 0, yPercent: -35 });
        gsap.set(rail, { scaleX: 0 });
        gsap.set(order, { autoAlpha: 0 });
        gsap.set(hint, { autoAlpha: 1 });

        const timeline = gsap.timeline({
          paused: true,
          defaults: { ease: "none" },
          onUpdate() {
            const time = this.time();
            roll3DActiveRef.current = time >= 77 && time <= 90;
            let index = ACT_STARTS.length - 1;
            while (index > 0 && time < ACT_STARTS[index]) index--;
            if (stepRef.current !== index) {
              stepRef.current = index;
              setActiveStep(index);
            }
            if (roll3DActiveRef.current) {
              roll3DProgressRef.current = roll3DState.progress;
              render3DFnRef.current?.();
            }
          },
        });

        CRAFT_ACTS.forEach((act, index) => timeline.addLabel(act.label, ACT_STARTS[index]));

        timeline
          // 01: Warm inverted kunda pushes forward as embers pulse alive
          .to(kunda, { scale: 1, duration: 12, ease: SILK_EASE }, "kunda")
          .to(firePulse, { autoAlpha: 1, scale: 1.12, duration: 6, ease: "sine.inOut" }, 1)
          .to(firePulse, { autoAlpha: 0.6, scale: 0.96, duration: 6, ease: "sine.inOut" }, 7)

          // 02: Artisan glides cloth sweep across dome with kinetic sheen trail
          .to(spread, { autoAlpha: 1, scale: 1, xPercent: 0, duration: 6.5, ease: SILK_EASE }, "spread")
          .to(wipeTrail, { xPercent: 60, autoAlpha: 0.85, duration: 7.5, ease: "power1.inOut" }, 13)
          .to(wipeTrail, { autoAlpha: 0, duration: 3 }, 20)
          .to(kunda, { autoAlpha: 0, duration: 5 }, 14)

          // 03: Batter flashes into lacy white fibrous reku + steam plume rising cleanly
          .to(fibre, { autoAlpha: 1, scale: 1, duration: 6.5, ease: SILK_EASE }, "fibre")
          .to(steam, { yPercent: -24, scale: 1.1, autoAlpha: 0.85, duration: 10, ease: "power1.out" }, 25.5)
          .to(fibreShimmer, { xPercent: 55, autoAlpha: 0.9, duration: 7, ease: SILK_EASE }, 27.5)
          .to([steam, fibreShimmer], { autoAlpha: 0, duration: 3 }, 35)
          .to(spread, { autoAlpha: 0, duration: 5 }, 27)

          // 04: Buoyant peel lift off the hot terracotta kunda dome
          .to(peel, { autoAlpha: 1, scale: 1, yPercent: 0, duration: 6.5, ease: SILK_EASE }, "peel")
          .to(peelGlint, { yPercent: -45, autoAlpha: 0.8, duration: 7.5, ease: "power1.out" }, 39.5)
          .to(peelGlint, { autoAlpha: 0, duration: 3 }, 47)
          .to(fibre, { autoAlpha: 0, duration: 5 }, 40)

          // 05: Pan cleanly onto teak banana-leaf station as base ghee brushes across sheet
          .to(gheeBase, { autoAlpha: 1, scale: 1, xPercent: 0, duration: 6.5, ease: SILK_EASE }, "ghee-base")
          .to(baseSheen, { xPercent: 55, autoAlpha: 0.85, duration: 7, ease: SILK_EASE }, 52.5)
          .to(baseSheen, { autoAlpha: 0, duration: 3 }, 59.5)
          .to(peel, { autoAlpha: 0, duration: 5 }, 53)

          // 06: Crumbled palm bellam, dry fruits & golden second cow ghee drizzle
          .to(filling, { autoAlpha: 1, scale: 1, yPercent: 0, duration: 6, ease: SILK_EASE }, "filling")
          .to(gheeBase, { autoAlpha: 0, duration: 5 }, 65)
          .to(gheeSheen, { xPercent: 45, yPercent: 15, autoAlpha: 0.85, duration: 7.5, ease: SILK_EASE }, 64.5)
          .to(gheeSheen, { autoAlpha: 0, duration: 3 }, 71.5)

          // 07: Artisan hands layer second reku & tuck -> live continuous 3D spiral coil
          .to(humanFold, { autoAlpha: 1, scale: 1, yPercent: 0, duration: 5, ease: SILK_EASE }, "layer-roll")
          .to(filling, { autoAlpha: 0, duration: 4 }, 75)
          .to(humanFold, { autoAlpha: 0, duration: 2.5 }, 78.2)
          .to(slate, { autoAlpha: 1, duration: 2.5 }, 78)
          .to(stage3d, { autoAlpha: 1, duration: 2 }, 78.4)
          .to(roll3DState, { progress: 1, duration: 10.3, ease: "none" }, 78.5)

          // 08: Coincident 1:1 crossfade from finished 3D cylinder -> studio roll -> Slot #10
          .to(roll, { autoAlpha: 1, duration: 1.2 }, 88.2)
          .to(stage3d, { autoAlpha: 0, duration: 1.2 }, 88.4)
          .to(box, { autoAlpha: 1, scale: 1, duration: 3.5, ease: "power1.out" }, "box")
          .to(slate, { autoAlpha: 0, duration: 3.5 }, "box")
          .to(
            roll,
            {
              // Slot #10 center (74.55%, 64.6%) vs rollAnchor center (50%, 56%), box ratio 1200/896
              xPercent: (24.55 / 7.4) * 100,
              yPercent: (8.6 / 25) * 100,
              rotation: 0,
              scale: 1,
              duration: 8.5,
              ease: "power1.inOut",
            },
            89.2
          )
          .to(slot, { autoAlpha: 0, duration: 2 }, 96.5)
          .set(hint, { autoAlpha: 0 }, 97)
          .to(order, { autoAlpha: 1, duration: 1.2 }, 97)
          .to(rail, { scaleX: 1, duration: 100 }, 0);

        timelineRef.current = timeline;
        pin.dataset.enhanced = "true";
        if (pinned) {
          pin.dataset.pinned = "true";
          triggerRef.current = ScrollTrigger.create({
            id: "craft-sequence-pin",
            animation: timeline,
            trigger: pin,
            start: "top top",
            end: () => "+=" + Math.round(pin.clientHeight * (desktop ? 3.8 : 2.8)),
            pin: true,
            scrub: desktop ? 0.3 : 0.22,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 80,
          });
        } else {
          timeline.time(ACT_STILLS[selected]);
          if (ACT_STILLS[selected] >= 77 && ACT_STILLS[selected] <= 90) {
            roll3DActiveRef.current = true;
            roll3DProgressRef.current = roll3DState.progress;
            render3DFnRef.current?.();
          }
        }

        return () => {
          delete pin.dataset.pinned;
          delete pin.dataset.enhanced;
          timelineRef.current = null;
          triggerRef.current = null;
        };
      }
    );

    return () => media.revert();
  }, { scope: sectionRef });

  const jumpToAct = (index: number) => {
    const trigger = triggerRef.current;
    if (!trigger) {
      timelineRef.current?.time(ACT_STILLS[index]);
      return;
    }

    const progress = Math.min(ACT_STILLS[index] / 100, 0.995);
    const y = trigger.start + (trigger.end - trigger.start) * progress;
    if (!Number.isFinite(y)) return;
    contextSafe(() => {
      gsap.to(window, {
        scrollTo: { y, autoKill: true },
        duration: 0.7,
        ease: SILK_EASE,
        overwrite: "auto",
      });
    })();
  };

  const act = CRAFT_ACTS[activeStep];

  const renderRailItem = (item: (typeof CRAFT_ACTS)[number]) => {
    const index = item.stepNumber - 1;
    const isActive = index === activeStep;
    return (
      <button
        key={item.label}
        type="button"
        className={styles.railItem}
        aria-current={isActive ? "step" : undefined}
        onClick={() => jumpToAct(index)}
      >
        <span className={styles.railTick} aria-hidden="true" />
        <div className={styles.railHead}>
          <span className={styles.railCode}>{item.code}</span>
          <span className={styles.railTitle}>{item.title}</span>
        </div>
        <div className={styles.railDescWrap}>
          <div className={styles.railDescInner}>
            <p className={styles.railDesc}>{item.description}</p>
          </div>
        </div>
      </button>
    );
  };

  return (
    <section
      id="craft-sequence"
      ref={sectionRef}
      aria-labelledby="craft-title"
      className={styles.section}
    >
      <div ref={pinRef} className={styles.pin} data-craft-pin>
        <div className={styles.inner}>
          <header className={styles.topline}>
            <div className={styles.toplineLead}>
              <span className={styles.eyebrow}>Atreyapuram Craft</span>
              <h2 id="craft-title" className={styles.heading}>
                From earthen kunda to keepsake box
              </h2>
            </div>
            <a href="#flavor-showcase" className={styles.skipLink}>
              Skip to flavors <ArrowDown size={15} aria-hidden="true" />
            </a>
          </header>

          <div className={styles.theaterGrid}>
            {/* Left Side: Steps 01 - 04 (Pot, Cloth Sweep, Fibrous Reku, Peeling) */}
            <nav className={styles.railLeft} aria-label="On the kunda steps 1 to 4">
              <div className={styles.railGroupTag}>On the Kunda</div>
              {LEFT_ACTS.map(renderRailItem)}
            </nav>

            {/* Centerpiece Animated Human Craft Stage */}
            <CraftStage
              frameRef={frameRef}
              stageRef={stageRef}
              roll3DProgressRef={roll3DProgressRef}
              roll3DActiveRef={roll3DActiveRef}
              onRegister3DRender={handleRegister3DRender}
              webglFallback={webglFallback}
              onWebglFallback={handleWebglFallback}
            />

            {/* Right Side: Steps 05 - 08 (Base Ghee, Filling, Second Layer & Roll, Box) */}
            <nav className={styles.railRight} aria-label="Filling and boxing steps 5 to 8">
              <div className={styles.railGroupTag}>Layer &amp; Box</div>
              {RIGHT_ACTS.map(renderRailItem)}
            </nav>
          </div>

          {/* Mobile Active Step Readout & Two-Column Flanking Toggles (< 960px) */}
          <div className={styles.mobileReadout}>
            <div className={styles.mobileStepMeta}>
              Step {act.code} / 08 · {act.shortTitle}
            </div>
            <h3 className={styles.mobileTitle}>{act.title}</h3>
            <p className={styles.mobileDesc}>{act.description}</p>
          </div>

          <div className={styles.mobileRails} role="group" aria-label="Craft steps">
            <div className={styles.mobileCol}>
              {LEFT_ACTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={styles.mobileBtn}
                  aria-current={item.stepNumber - 1 === activeStep ? "step" : undefined}
                  onClick={() => jumpToAct(item.stepNumber - 1)}
                >
                  <span className={styles.mobileBtnCode}>{item.code}</span>
                  <span className={styles.mobileBtnTitle}>{item.title}</span>
                </button>
              ))}
            </div>
            <div className={styles.mobileCol}>
              {RIGHT_ACTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={styles.mobileBtn}
                  aria-current={item.stepNumber - 1 === activeStep ? "step" : undefined}
                  onClick={() => jumpToAct(item.stepNumber - 1)}
                >
                  <span className={styles.mobileBtnCode}>{item.code}</span>
                  <span className={styles.mobileBtnTitle}>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Center Hairline Progress Bar & Closing CTA */}
          <div className={styles.stageFooter}>
            <div className={styles.progressTrack} aria-hidden="true">
              <div data-craft-progress />
            </div>
            <div className={styles.footerMeta}>
              <a data-craft-order className={styles.order} href="#flavor-showcase">
                Build Your Box <ArrowRight size={17} aria-hidden="true" />
              </a>
              <p data-craft-hint className={styles.hint}>
                <strong>
                  {act.code} / 08 · {act.title}
                </strong>{" "}
                — Scroll or tap any stage
              </p>
            </div>
          </div>

          <noscript>
            <ol className={styles.staticSteps}>
              {CRAFT_ACTS.map((item) => (
                <li key={item.label}>
                  <strong>{item.title}</strong> — {item.description}
                </li>
              ))}
            </ol>
          </noscript>
        </div>
      </div>
    </section>
  );
}

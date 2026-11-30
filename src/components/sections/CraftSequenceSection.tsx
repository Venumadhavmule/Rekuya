"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { CRAFT_ACTS } from "@/data/craft-steps";
import { gsap, ScrollTrigger, SILK_EASE, useGSAP } from "@/lib/gsap";
import { CraftStage } from "./CraftStage";
import styles from "./CraftSequenceSection.module.css";

const ACT_STARTS = [0, 16, 32, 48, 63, 82] as const;
const ACT_STILLS = [12, 24, 43, 57, 73, 100] as const;

export function CraftSequenceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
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
    const pin = pinRef.current;
    const stage = stageRef.current;
    if (!pin || !stage) return;

    const media = gsap.matchMedia();
    media.add(
      {
        always: "all",
        desktop: "(min-width: 768px) and (min-height: 610px)",
        phone: "(max-width: 767px) and (min-height: 720px)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        const desktop = Boolean(conditions?.desktop);
        const pinned = !conditions?.reduced && (desktop || conditions?.phone);
        const selected = stepRef.current;
        const find = gsap.utils.selector(stage);
        const kunda = find("[data-craft-kunda]");
        const wipe = find("[data-craft-wipe]");
        const peel = find("[data-craft-peel]");
        const fill = find("[data-craft-fill]");
        const gheeSheen = find("[data-craft-ghee-sheen]");
        const veil = find("[data-craft-veil]");
        const veilGlow = find("[data-craft-veil-glow]");
        const slate = find("[data-craft-slate]");
        const stage3d = find("[data-craft-3d]");
        const box = find("[data-craft-box]");
        const slot = find("[data-craft-slot]");
        const roll = find("[data-craft-roll]");
        const rail = pin.querySelector("[data-craft-progress]");
        const order = pin.querySelector("[data-craft-order]");
        const hint = pin.querySelector("[data-craft-hint]");

        const roll3DState = { progress: 0 };

        gsap.set([wipe, peel, fill, veil, slate, stage3d, box, roll], { autoAlpha: 0 });
        gsap.set(kunda, { autoAlpha: 1, scale: 1.04 });
        gsap.set(wipe, { scale: 1.03 });
        gsap.set(peel, { scale: 1.05 });
        gsap.set(fill, { scale: 1.06 });
        gsap.set(gheeSheen, { xPercent: -45, autoAlpha: 0 });
        gsap.set(veil, { yPercent: -6, scale: 1.06 });
        gsap.set(veilGlow, { scale: 0.85, autoAlpha: 0 });
        gsap.set(stage3d, { scale: 1, yPercent: 0 });
        gsap.set(box, { scale: 1.04 });
        gsap.set(slot, { autoAlpha: 0.8 });
        // Centered horizontally at exact (50%, 47%) coordinate & width (~340px) of finished 3D coil
        gsap.set(roll, { scale: 2.68, rotation: -90, xPercent: 0, yPercent: -35 });
        gsap.set(rail, { scaleX: 0 });
        gsap.set(order, { autoAlpha: 0 });
        gsap.set(hint, { autoAlpha: 1 });

        const timeline = gsap.timeline({
          paused: true,
          defaults: { ease: "none" },
          onUpdate() {
            const time = this.time();
            roll3DActiveRef.current = time >= 62 && time <= 84;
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
          // Act 1: Smooth hearth -> wiped earthen kunda crossfade (zero hard wipe chop)
          .to(kunda, { scale: 1, duration: 15, ease: SILK_EASE }, "kunda")
          .to(wipe, { autoAlpha: 1, scale: 1, duration: 9, ease: SILK_EASE }, 4)

          // Act 2: First delicate paper sheet peeled off the dome
          .to(peel, { autoAlpha: 1, scale: 1, duration: 7, ease: SILK_EASE }, "peel")
          .to(kunda, { autoAlpha: 0, duration: 6 }, 17)

          // Act 3: Authentic macro ghee drizzle + jaggery & dry fruits bed
          .to(fill, { autoAlpha: 1, scale: 1, duration: 7, ease: SILK_EASE }, "fill")
          .to(peel, { autoAlpha: 0, duration: 6 }, 33)
          .to(gheeSheen, { xPercent: 40, autoAlpha: 0.85, duration: 8, ease: SILK_EASE }, 37)
          .to(gheeSheen, { autoAlpha: 0, duration: 4 }, 46)

          // Act 4: Translucent second sheet veil settling over the sugared bed
          .to(fill, { opacity: 0.68, scale: 0.985, duration: 6, ease: SILK_EASE }, "layer")
          .to(veil, { autoAlpha: 0.88, yPercent: 0, scale: 0.98, duration: 8, ease: SILK_EASE }, "layer")
          .to(veilGlow, { scale: 1.02, autoAlpha: 0.45, duration: 6, ease: SILK_EASE }, 55)

          // Act 5: Hand-folded hems & Archimedean spiral coil in live Three.js (linear for continuous scrub!)
          .to([fill, veil], { autoAlpha: 0, duration: 3.2 }, 62.5)
          .to(slate, { autoAlpha: 1, duration: 3.2 }, 62.5)
          .to(stage3d, { autoAlpha: 1, duration: 2.5 }, 63)
          .to(roll3DState, { progress: 1, duration: 17.5, ease: "none" }, 63.8)

          // Coincident 1:1 crossfade at exact cylinder position/width from finished 3D roll -> studio roll
          .to(roll, { autoAlpha: 1, duration: 1.4 }, 80.5)
          .to(stage3d, { autoAlpha: 0, duration: 1.4 }, 80.7)

          // Act 6: Open keepsake box reveal + immediate continuous glide & upright rotation into Slot #10
          .to(box, { autoAlpha: 1, scale: 1, duration: 4.5, ease: "power1.out" }, "box")
          .to(slate, { autoAlpha: 0, duration: 4.5 }, "box")
          .to(roll, {
            // Slot #10 center (74.55%, 64.6%) vs rollAnchor center (50%, 56%), box ratio 1200/896
            xPercent: (24.55 / 7.4) * 100,
            yPercent: (8.6 / 25) * 100,
            rotation: 0,
            scale: 1,
            duration: 13,
            ease: "power1.inOut",
          }, 82.5)
          .to(slot, { autoAlpha: 0, duration: 3 }, 94)
          .set(hint, { autoAlpha: 0 }, 96)
          .to(order, { autoAlpha: 1, duration: 1.5 }, 96)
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
            end: () => "+=" + Math.round(pin.clientHeight * (desktop ? 3.25 : 2.35)),
            pin: true,
            scrub: desktop ? 0.33 : 0.23,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 80,
          });
        } else {
          timeline.time(ACT_STILLS[selected]);
          if (ACT_STILLS[selected] >= 65 && ACT_STILLS[selected] <= 82) {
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

  return (
    <section
      id="craft-sequence"
      ref={sectionRef}
      aria-labelledby="craft-title"
      className={styles.section}
    >
      <div ref={pinRef} className={styles.pin} data-craft-pin>
        <div className={styles.inner}>
          <div className={styles.topline}>
            <h2 id="craft-title">From kunda to keepsake box</h2>
            <a href="#flavor-showcase">
              Skip to flavors <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.story}>
            <CraftStage
              stageRef={stageRef}
              roll3DProgressRef={roll3DProgressRef}
              roll3DActiveRef={roll3DActiveRef}
              onRegister3DRender={handleRegister3DRender}
              webglFallback={webglFallback}
              onWebglFallback={handleWebglFallback}
            />

            <div className={styles.reader}>
              <div className={styles.stepMeta}>
                <span>Step {act.code} / 06</span>
                <span>{act.shortTitle}</span>
              </div>
              <div className={styles.copy}>
                {CRAFT_ACTS.map((item, index) => (
                  <div key={item.label} className={styles.stepCopy} aria-hidden={activeStep !== index}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
              <div className={styles.progressTrack} aria-hidden="true">
                <div data-craft-progress />
              </div>
              <div className={styles.controls} role="group" aria-label="Craft steps">
                {CRAFT_ACTS.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-label={"Step " + item.stepNumber + ": " + item.shortTitle}
                    aria-current={index === activeStep ? "step" : undefined}
                    onClick={() => jumpToAct(index)}
                  >
                    {item.code}
                  </button>
                ))}
              </div>
              <div className={styles.closing}>
                <a data-craft-order className={styles.order} href="#flavor-showcase">
                  Build Your Box <ArrowRight size={17} aria-hidden="true" />
                </a>
                <p data-craft-hint className={styles.hint}>
                  <span>Scroll or select a step</span>
                  <span>Choose a step to see how it’s made</span>
                </p>
              </div>
            </div>
          </div>
          <noscript>
            <ol className={styles.staticSteps}>
              {CRAFT_ACTS.slice(1).map((item) => (
                <li key={item.label}><strong>{item.title}</strong> {item.description}</li>
              ))}
            </ol>
          </noscript>
        </div>
      </div>
    </section>
  );
}

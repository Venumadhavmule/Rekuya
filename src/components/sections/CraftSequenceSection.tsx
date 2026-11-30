"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { CRAFT_ACTS } from "@/data/craft-steps";
import { gsap, ScrollTrigger, SILK_EASE, useGSAP } from "@/lib/gsap";
import { CraftStage } from "./CraftStage";
import styles from "./CraftSequenceSection.module.css";

const ACT_STARTS = [0, 16, 32, 50, 65, 82] as const;
const ACT_STILLS = [12, 24, 46, 59, 78, 100] as const;

export function CraftSequenceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const stepRef = useRef(0);
  const [activeStep, setActiveStep] = useState(0);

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
        const slate = find("[data-craft-slate]");
        const workspace = find("[data-craft-workspace]");
        const bed = find("[data-craft-bed]");
        const ghee = find("[data-craft-ghee]");
        const bellam = find("[data-craft-bellam]");
        const nuts = find("[data-craft-nut]");
        const innerSheet = find("[data-craft-inner-sheet]");
        const secondGhee = find("[data-craft-second-ghee]");
        const secondNuts = find("[data-craft-second-nut]");
        const flaps = find("[data-craft-fold]");
        const box = find("[data-craft-box]");
        const slot = find("[data-craft-slot]");
        const roll = find("[data-craft-roll]");
        const rail = pin.querySelector("[data-craft-progress]");
        const order = pin.querySelector("[data-craft-order]");
        const hint = pin.querySelector("[data-craft-hint]");

        gsap.set([wipe, peel, slate, workspace, ghee, bellam, nuts, innerSheet,
          secondGhee, secondNuts, flaps, box, roll], { autoAlpha: 0 });
        gsap.set(kunda, { autoAlpha: 1, scale: 1.035 });
        gsap.set(wipe, { clipPath: "inset(0 100% 0 0)" });
        gsap.set(peel, { scale: 1.06 });
        gsap.set(workspace, { xPercent: -13, yPercent: -22, rotation: -17, scale: 0.66 });
        gsap.set(bed, { clipPath: "inset(0 -2% 0 -2%)" });
        gsap.set([ghee, secondGhee], { scaleX: 0.04, transformOrigin: "left center" });
        gsap.set([bellam, nuts, secondNuts], { y: -12, scale: 0.5 });
        gsap.set(innerSheet, { yPercent: -18, rotationX: 18 });
        gsap.set(flaps, { rotationY: 0 });
        gsap.set(box, { scale: 1.05 });
        gsap.set(slot, { autoAlpha: 0.75 });
        gsap.set(roll, { scaleX: 0.46, scaleY: 2.25, rotation: -98, xPercent: 0, yPercent: 0 });
        gsap.set(rail, { scaleX: 0 });
        gsap.set(order, { autoAlpha: 0 });
        gsap.set(hint, { autoAlpha: 1 });

        const timeline = gsap.timeline({
          paused: true,
          defaults: { ease: "none" },
          onUpdate() {
            const time = this.time();
            let index = ACT_STARTS.length - 1;
            while (index > 0 && time < ACT_STARTS[index]) index--;
            if (stepRef.current !== index) {
              stepRef.current = index;
              setActiveStep(index);
            }
          },
        });

        CRAFT_ACTS.forEach((act, index) => timeline.addLabel(act.label, ACT_STARTS[index]));

        timeline
          .to(kunda, { scale: 1, duration: 15 }, "kunda")
          .to(wipe, { autoAlpha: 1, duration: 1 }, 3)
          .to(wipe, { clipPath: "inset(0 0% 0 0)", duration: 9, ease: SILK_EASE }, 3)
          .to(peel, { autoAlpha: 1, scale: 1, duration: 6, ease: SILK_EASE }, "peel")
          .to(kunda, { autoAlpha: 0, duration: 5 }, 18)
          .to(slate, { autoAlpha: 1, duration: 6 }, 25)
          .to(peel, { autoAlpha: 0, duration: 6 }, 25)
          .to(workspace, { autoAlpha: 1, xPercent: 0, yPercent: 0, rotation: -8,
            scale: 1, duration: 7, ease: SILK_EASE }, 25)
          .to(ghee, { autoAlpha: 0.86, scaleX: 1, duration: 5, ease: SILK_EASE }, "fill")
          .to(bellam, { autoAlpha: 1, y: 0, scale: 1, duration: 3,
            stagger: { amount: 2.5, from: "start" }, ease: "power2.out" }, 37)
          .to(nuts, { autoAlpha: 1, y: 0, scale: 1, duration: 3,
            stagger: { amount: 3.5, from: "start" }, ease: "power2.out" }, 43)
          .to(innerSheet, { autoAlpha: 0.57, yPercent: 0, rotationX: 0,
            duration: 5, ease: SILK_EASE }, "layer")
          .to(secondGhee, { autoAlpha: 0.8, scaleX: 1, duration: 3, ease: SILK_EASE }, 55)
          .to(secondNuts, { autoAlpha: 1, y: 0, scale: 1, duration: 2.5,
            stagger: { amount: 2 }, ease: "power2.out" }, 59)
          .to(flaps, { autoAlpha: 1, duration: 1.6 }, 64)
          .to(flaps, { rotationY: (index: number) => index === 0 ? -173 : 173,
            duration: 5.5, stagger: 0.45, ease: "power2.inOut" }, "roll")
          .to(bed, { clipPath: "inset(0 15% 0 15%)", duration: 5.5 }, "roll")
          .set(roll, { xPercent: 38, yPercent: 82 }, 70)
          .to(roll, { autoAlpha: 1, duration: 2 }, 70)
          .to(bed, { clipPath: "inset(0 15% 100% 15%)", duration: 8, ease: "power2.inOut" }, 71)
          .to(flaps, { autoAlpha: 0, duration: 5 }, 70)
          .to(roll, { xPercent: -38, yPercent: -126, scaleX: 2.1,
            duration: 8, ease: "power2.inOut" }, 71)
          .to(workspace, { autoAlpha: 0, duration: 3 }, 77)
          .to(box, { autoAlpha: 1, scale: 1, duration: 5, ease: SILK_EASE }, "box")
          .to(slate, { autoAlpha: 0, duration: 5 }, "box")
          .to(roll, {
            // The roll is 7.4% × 25% of the image, so percentages stay aligned as it resizes.
            xPercent: 24.6 / 7.4 * 100,
            yPercent: 8.6 / 25 * 100,
            rotation: 0,
            scale: 1,
            duration: 10,
            ease: SILK_EASE,
          }, 86)
          .to(slot, { autoAlpha: 0, duration: 3 }, 94)
          .set(hint, { autoAlpha: 0 }, 96)
          .to(order, { autoAlpha: 1, duration: 1 }, 96)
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
            <CraftStage stageRef={stageRef} />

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

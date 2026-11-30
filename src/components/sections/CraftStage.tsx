import Image from "next/image";
import type { MutableRefObject, Ref } from "react";
import { assetUrl } from "@/lib/assets";
import { CraftRoll3DCanvas } from "./CraftRoll3DCanvas";
import styles from "./CraftSequenceSection.module.css";

interface CraftStageProps {
  frameRef: Ref<HTMLDivElement>;
  stageRef: Ref<HTMLDivElement>;
  roll3DProgressRef: MutableRefObject<number>;
  roll3DActiveRef: MutableRefObject<boolean>;
  onRegister3DRender: (renderFn: () => void) => void;
  webglFallback: boolean;
  onWebglFallback: () => void;
}

const STAGE_IMAGE_SIZES =
  "(max-width: 767px) 96vw, (max-width: 1180px) 62vw, 820px";

/**
 * High-resolution 1600x1195 centerpiece theater across 8 continuous acts sharing
 * one single Konaseema artisan woman, bamboo hearth, terracotta kunda, and teak banana-leaf station.
 */
export function CraftStage({
  frameRef,
  stageRef,
  roll3DProgressRef,
  roll3DActiveRef,
  onRegister3DRender,
  webglFallback,
  onWebglFallback,
}: CraftStageProps) {
  return (
    <div ref={frameRef} className={styles.stageFrame} data-craft-stage-frame>
      <div className={styles.emberHalo} aria-hidden="true" />
      <div ref={stageRef} className={styles.stage} aria-hidden="true">
        {/* 01: Heated clay kunda over woodfire embers + living ember glow */}
        <div className={styles.stageLayer} data-craft-kunda>
          <Image
            src={assetUrl("/images/craft/act1-kunda-fire.webp")}
            alt=""
            fill
            priority
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.firePulse} data-craft-fire-pulse />
        </div>

        {/* 02: Same woman & kunda sweeping soaked cotton cloth + kinetic wipe gleam */}
        <div className={styles.stageLayer} data-craft-spread>
          <Image
            src={assetUrl("/images/craft/act2-cloth-wipe.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.wipeTrail} data-craft-wipe-trail />
        </div>

        {/* 03: Same kunda transforming into gossamer white fibrous reku + rising steam veil */}
        <div className={styles.stageLayer} data-craft-fibre>
          <Image
            src={assetUrl("/images/craft/act3-reku-fibre.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.steamPlume} data-craft-steam />
          <div className={styles.fibreShimmer} data-craft-fibre-shimmer />
        </div>

        {/* 04: Same artisan woman peeling crisp lacy sheet off the terracotta dome */}
        <div className={styles.stageLayer} data-craft-peel>
          <Image
            src={assetUrl("/images/craft/act4-kunda-peel.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.peelGlint} data-craft-peel-glint />
        </div>

        {/* 05: Same teak banana-leaf station coating melted cow ghee onto bare paper sheet */}
        <div className={styles.stageLayer} data-craft-ghee-base>
          <Image
            src={assetUrl("/images/craft/act5-ghee-base.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.baseSheen} data-craft-base-sheen />
        </div>

        {/* 06: Same prep table drizzling warm cow ghee over bellam jaggery & roasted nuts */}
        <div className={styles.stageLayer} data-craft-filling>
          <Image
            src={assetUrl("/images/craft/act6-filling-pour.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.gheeSheen} data-craft-ghee-sheen />
        </div>

        {/* 07A: Same artisan layering second reku & tucking edges by hand */}
        <div className={styles.stageLayer} data-craft-human-fold>
          <Image
            src={assetUrl("/images/craft/act7-human-fold-roll.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
        </div>

        {/* 07B: Smoked teak backdrop + live Three.js Archimedean spiral hand-roll */}
        <div className={styles.slate} data-craft-slate />
        <div className={styles.stage3d} data-craft-3d>
          {!webglFallback ? (
            <CraftRoll3DCanvas
              rollProgressRef={roll3DProgressRef}
              activeRef={roll3DActiveRef}
              onRegisterRender={onRegister3DRender}
              onFallback={onWebglFallback}
            />
          ) : (
            <Image
              src={assetUrl("/images/landing/flavors/03-dry-fruit.webp")}
              alt=""
              fill
              sizes={STAGE_IMAGE_SIZES}
              className={styles.stagePhoto}
            />
          )}
        </div>

        {/* 08: High-res signature 10-roll keepsake box with glowing Slot #10 */}
        <div className={styles.box} data-craft-box>
          <Image
            src={assetUrl("/images/craft/act8-open-box.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.boxPhoto}
          />
          <i className={styles.slot} data-craft-slot />
          <div className={styles.foil}>
            <span>REKUYA</span>
            <span>House of Atreyapuram</span>
          </div>
        </div>

        {/* Uniform roll photo handing off 1:1 from 3D coil directly into Slot #10 */}
        <div className={styles.rollAnchor}>
          <div className={styles.roll} data-craft-roll>
            <Image
              src={assetUrl("/images/craft/roll-slot10-real.png")}
              alt=""
              fill
              sizes="160px"
              className={styles.rollPhoto}
            />
          </div>
        </div>

        {/* Subtle perimeter vignette so cinema stage settles naturally into hearth espresso backdrop */}
        <div className={styles.stageVignette} />
      </div>
    </div>
  );
}

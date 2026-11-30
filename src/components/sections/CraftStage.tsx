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
  "(max-width: 767px) 94vw, (max-width: 1180px) 62vw, 720px";

/**
 * Centerpiece photorealistic + 3D human-craft theater synchronized across 8 steps:
 * Rising kunda -> Cloth batter sweep -> Fibrous lacy reku -> Hand peel ->
 * Base ghee brushed onto paper -> Bellam, dry fruits & ghee ->
 * Human layer/fold + live 3D spiral coil -> 1:1 placement into Slot #10.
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
        {/* 01: Heated clay kunda over crackling woodfire */}
        <div className={styles.stageLayer} data-craft-kunda>
          <Image
            src={assetUrl("/images/landing/kunda-fire.webp")}
            alt=""
            fill
            priority
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
        </div>

        {/* 02: Artisan sweeping cotton batter cloth over the hot dome */}
        <div className={styles.stageLayer} data-craft-spread>
          <Image
            src={assetUrl("/images/landing/kunda-wipe.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.hearthGlow} />
        </div>

        {/* 03: Batter flashing into translucent fibrous gossamer reku lace */}
        <div className={styles.stageLayer} data-craft-fibre>
          <Image
            src={assetUrl("/images/craft/act3-reku-fibre.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.fibreShimmer} />
        </div>

        {/* 04: Artisan peeling the warm gossamer reku gently by hand */}
        <div className={styles.stageLayer} data-craft-peel>
          <Image
            src={assetUrl("/images/landing/sheet-peel.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
        </div>

        {/* 05: Pure cow ghee brushed across the bare base paper sheet */}
        <div className={styles.stageLayer} data-craft-ghee-base>
          <Image
            src={assetUrl("/images/craft/act5-ghee-base.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
        </div>

        {/* 06: Crumbled bellam jaggery, chopped nuts & golden cow ghee drizzle */}
        <div className={styles.stageLayer} data-craft-filling>
          <Image
            src={assetUrl("/images/landing/ghee-macro.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.gheeSheen} data-craft-ghee-sheen />
        </div>

        {/* 07A: Artisan hands placing the second sheet & tucking side hems */}
        <div className={styles.stageLayer} data-craft-human-fold>
          <Image
            src={assetUrl("/images/craft/act7-human-fold-roll.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
        </div>

        {/* 07B: Smoked wood slate + live Three.js continuous Archimedean roll */}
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

        {/* 08: Signature 10-roll keepsake box with glowing Slot #10 */}
        <div className={styles.box} data-craft-box>
          <Image
            src={assetUrl("/images/landing/open-box.webp")}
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

        {/* Uniform roll photo handing off 1:1 from 3D coil straight into Slot #10 */}
        <div className={styles.rollAnchor}>
          <div className={styles.roll} data-craft-roll>
            <Image
              src={assetUrl("/images/craft/roll-slot10-real.png")}
              alt=""
              fill
              sizes="140px"
              className={styles.rollPhoto}
            />
          </div>
        </div>

        {/* Subtle perimeter vignette so theater melts naturally into the espresso background */}
        <div className={styles.stageVignette} />
      </div>
    </div>
  );
}

import Image from "next/image";
import type { MutableRefObject, Ref } from "react";
import { assetUrl } from "@/lib/assets";
import { CraftRoll3DCanvas } from "./CraftRoll3DCanvas";
import styles from "./CraftSequenceSection.module.css";

interface CraftStageProps {
  stageRef: Ref<HTMLDivElement>;
  roll3DProgressRef: MutableRefObject<number>;
  roll3DActiveRef: MutableRefObject<boolean>;
  onRegister3DRender: (renderFn: () => void) => void;
  webglFallback: boolean;
  onWebglFallback: () => void;
}

const STAGE_IMAGE_SIZES = "(max-width: 767px) 94vw, (max-width: 1150px) 58vw, 760px";

/**
 * Photorealistic + WebGL 3D craft stage synchronized across the 6 making acts:
 * Kunda heat -> First peel -> Ghee & bellam macro -> Second rice veil ->
 * Live Three.js spiral hand-roll -> Uniform glide into Slot #10 of the box.
 */
export function CraftStage({
  stageRef,
  roll3DProgressRef,
  roll3DActiveRef,
  onRegister3DRender,
  webglFallback,
  onWebglFallback,
}: CraftStageProps) {
  return (
    <div ref={stageRef} className={styles.stage} aria-hidden="true">
      {/* Act 1: Clay kunda heat & smooth cloth sweep */}
      <div className={styles.stageLayer} data-craft-kunda>
        <Image
          src={assetUrl("/images/landing/kunda-fire.webp")}
          alt=""
          fill
          priority
          sizes={STAGE_IMAGE_SIZES}
          className={styles.stagePhoto}
        />
        <div className={styles.stageLayer} data-craft-wipe>
          <Image
            src={assetUrl("/images/landing/kunda-wipe.webp")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.stagePhoto}
          />
          <div className={styles.hearthGlow} />
        </div>
      </div>

      {/* Act 2: First fragile sheet peel */}
      <div className={styles.stageLayer} data-craft-peel>
        <Image
          src={assetUrl("/images/landing/sheet-peel.webp")}
          alt=""
          fill
          sizes={STAGE_IMAGE_SIZES}
          className={styles.stagePhoto}
        />
      </div>

      {/* Act 3: Real macro ghee pour, organic bellam shavings & roasted nuts */}
      <div className={styles.stageLayer} data-craft-fill>
        <Image
          src={assetUrl("/images/landing/ghee-macro.webp")}
          alt=""
          fill
          sizes={STAGE_IMAGE_SIZES}
          className={styles.stagePhoto}
        />
        <div className={styles.gheeSheen} data-craft-ghee-sheen />
      </div>

      {/* Act 4: Translucent second rice-paper veil laid across the bed */}
      <div className={styles.veilWrap} data-craft-veil>
        <div className={styles.veilSheet}>
          <Image
            src={assetUrl("/images/craft/reku-sheet-texture.png")}
            alt=""
            fill
            sizes={STAGE_IMAGE_SIZES}
            className={styles.veilPhoto}
          />
        </div>
        <div className={styles.veilGlow} data-craft-veil-glow />
      </div>

      {/* Act 5: Warm slate backdrop + Three.js interactive spiral hand-roll */}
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

      {/* Act 6: Open 10-roll keepsake box with illuminated Slot #10 */}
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

      {/* Final roll photo (uniform proportions) gliding cleanly into Slot #10 */}
      <div className={styles.rollAnchor}>
        <div className={styles.roll} data-craft-roll>
          <Image
            src={assetUrl("/images/craft/roll-slot10-real.png")}
            alt=""
            fill
            sizes="120px"
            className={styles.rollPhoto}
          />
        </div>
      </div>
    </div>
  );
}

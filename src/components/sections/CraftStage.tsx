import Image from "next/image";
import type { CSSProperties, Ref } from "react";
import { assetUrl } from "@/lib/assets";
import styles from "./CraftSequenceSection.module.css";

const BELLAM_GRAINS = [
  [19, 37, 1.3], [26, 46, 2.4], [28, 33, 1.2], [32, 53, 1.6],
  [35, 41, 2], [40, 57, 2.3], [40, 32, 1.7], [44, 48, 1.2],
  [46, 37, 3], [48, 42, 1.2], [49, 56, 1.9], [53, 33, 1.7],
  [55, 51, 2.5], [57, 46, 1.4], [59, 40, 1.7], [63, 56, 2],
  [65, 47, 2.7], [68, 36, 1.4], [70, 55, 1.2], [73, 42, 2.1],
  [74, 49, 2.6], [80, 53, 1.5], [81, 44, 2], [36, 51, 1.8],
  [58, 60, 1.4], [44, 61, 1.3], [61, 50, 1.5], [67, 42, 2.3],
] as const;

const NUT_PIECES = [
  [24, 43, 3.6], [32, 49, 3], [38, 36, 3.5], [41, 55, 3.3],
  [49, 49, 4.1], [54, 38, 2.7], [57, 53, 3.4], [62, 45, 4.5],
  [68, 57, 3.1], [72, 38, 3.1], [77, 49, 3.8], [79, 42, 2.8],
] as const;

const STAGE_IMAGE_SIZES = "(max-width: 767px) 94vw, (max-width: 1150px) 58vw, 760px";

export function CraftStage({ stageRef }: { stageRef: Ref<HTMLDivElement> }) {
  const sheetStyle = {
    "--sheet-texture": "url('" + assetUrl("/images/landing/rice-sheet.webp") + "')",
    "--ghee-texture": "url('" + assetUrl("/images/landing/ghee-macro.webp") + "')",
  } as CSSProperties;

  return (
    <div ref={stageRef} className={styles.stage} aria-hidden="true">
      <div className={styles.stageLayer} data-craft-kunda>
        <Image
          src={assetUrl("/images/landing/kunda-fire.webp")}
          alt=""
          fill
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
        </div>
      </div>
      <div className={styles.stageLayer} data-craft-peel>
        <Image
          src={assetUrl("/images/landing/sheet-peel.webp")}
          alt=""
          fill
          sizes={STAGE_IMAGE_SIZES}
          className={styles.stagePhoto}
        />
      </div>

      <div className={styles.slate} data-craft-slate />
      <div className={styles.workspace} data-craft-workspace style={sheetStyle}>
        <div className={styles.sheetBed} data-craft-bed>
          <i className={styles.riceSheet} />
          <i className={styles.ghee} data-craft-ghee />
          <div className={styles.fill}>
            {BELLAM_GRAINS.map(([left, top, size], index) => (
              <i
                key={left + ":" + top}
                className={styles.grain}
                data-craft-bellam
                style={{
                  left: left + "%",
                  top: top + "%",
                  width: size + "%",
                  rotate: (index * 37) % 140 + "deg",
                }}
              />
            ))}
            {NUT_PIECES.map(([left, top, size], index) => (
              <i
                key={left}
                className={styles.nut}
                data-craft-nut
                data-tone={index % 3}
                style={{
                  left: left + "%",
                  top: top + "%",
                  width: size + "%",
                  rotate: (index * 47) % 165 + "deg",
                }}
              />
            ))}
          </div>
          <i className={styles.innerSheet} data-craft-inner-sheet />
          <i className={styles.secondGhee} data-craft-second-ghee />
          <div className={styles.fill}>
            {NUT_PIECES.slice(3, 9).map(([left, top, size], index) => (
              <i
                key={left}
                className={styles.nut}
                data-craft-second-nut
                data-tone={index % 3}
                style={{
                  left: (left - 4) + "%",
                  top: (top - 6) + "%",
                  width: size * 0.75 + "%",
                  rotate: (index * 52) % 165 + "deg",
                }}
              />
            ))}
          </div>
        </div>
        <i className={styles.leftFold} data-craft-fold />
        <i className={styles.rightFold} data-craft-fold />
      </div>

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

      <div className={styles.rollAnchor}>
        <div className={styles.roll} data-craft-roll>
          <Image
            src={assetUrl("/images/craft/roll-slot10-real.png")}
            alt=""
            fill
            sizes="72px"
            className={styles.boxPhoto}
          />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assets";
import { formatInr } from "@/lib/format";
import type { PackSize, ProductVariant, SweetenerChoice } from "@/types/store";

export interface VariantCardProps {
  variant: ProductVariant;
  isVisible: boolean;
  onPreviewVariant: (variant: ProductVariant) => void;
}

const SWEETENERS = ["Bellam", "Sugar"] as const;
const PACKS = [10, 20] as const;

function optionStyle(selected: boolean) {
  return "min-h-11 cursor-pointer border px-2 py-2 text-xs font-semibold transition-colors " +
    (selected
      ? "border-[#123E43] bg-[#123E43] text-[#FFF3DD]"
      : "border-[#231710]/20 bg-[#FAF6EE] text-[#231710] hover:border-[#8B1E24]");
}

export function VariantCard({ variant, isVisible, onPreviewVariant }: VariantCardProps) {
  const { addVariantToCart } = useStore();
  const [sweetener, setSweetener] = useState<SweetenerChoice>(variant.defaultSweetener);
  const [packSize, setPackSize] = useState<PackSize>(10);
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const activePrice = packSize === 20 ? variant.price20 : variant.price10;
  const showFlavor = () => onPreviewVariant(variant);

  const addToBox = () => {
    addVariantToCart(variant, packSize, sweetener);
    setJustAdded(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article
      hidden={!isVisible}
      data-variant-slug={variant.slug}
      onMouseEnter={showFlavor}
      onFocusCapture={showFlavor}
      onPointerDown={showFlavor}
      className="group overflow-hidden border border-[#231710]/14 bg-[#FFFBF4] transition-[border-color] focus-within:border-[#8B1E24] hover:border-[#8B1E24]/55"
    >
      <div className="flex h-full flex-col">
        <div
          className="relative aspect-[16/10] overflow-hidden border-b border-[#231710]/10 lg:aspect-[5/4]"
          style={{ backgroundColor: variant.tintHex }}
        >
          <Image
            src={assetUrl(variant.image)}
            alt={variant.alt}
            fill
            sizes="(max-width: 639px) 94vw, (max-width: 1023px) 47vw, 410px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
          <div className="mb-2 flex w-fit items-center gap-2 px-2 py-1" style={{ backgroundColor: variant.tintHex }}>
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full border border-[#231710]/20"
              style={{ backgroundColor: variant.accentHex }}
            />
            <p className="text-[0.66rem] font-bold tracking-[0.12em] text-[#6B584A] uppercase">
              {variant.tierLabel}
            </p>
          </div>
          <h3 className="font-serif-display text-3xl font-semibold leading-[0.96] tracking-[-0.025em]">
            {variant.name}
          </h3>
          <p className="mt-2 text-sm leading-[1.5] text-[#6B584A]">{variant.ingredientsHook}</p>
          {variant.isShortShelfLife && (
            <p className="mt-2 border-l-2 border-[#8B1E24] pl-2 text-xs font-semibold leading-snug text-[#8B1E24]">
              Contains milk solids. Confirm storage and dispatch when ordering.
            </p>
          )}

          <div className="mt-auto space-y-2.5 pt-4">
            {variant.hasSweetenerToggle && (
              <div className="grid grid-cols-[auto_1fr] items-center gap-2">
                <span className="text-xs font-semibold text-[#6B584A]">Sweetener</span>
                <div className="grid grid-cols-2 gap-1.5" role="group" aria-label={"Sweetener for " + variant.name}>
                  {SWEETENERS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={option === sweetener}
                      onClick={() => setSweetener(option)}
                      className={optionStyle(option === sweetener)}
                    >
                      {option === "Bellam" ? "Bellam (Jaggery)" : "Sugar"}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-1.5" role="group" aria-label={"Pack size for " + variant.name}>
              {PACKS.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={size === packSize}
                  onClick={() => setPackSize(size)}
                  className={optionStyle(size === packSize)}
                >
                  <span>{size} pieces</span>
                  <span className="ml-2 tabular-nums">{formatInr(size === 10 ? variant.price10 : variant.price20)}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={addToBox}
              className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 bg-[#391215] px-3 py-2.5 text-sm font-semibold text-[#FFF3DD] transition-colors hover:bg-[#642528] active:bg-[#123E43]"
            >
              <span>{justAdded ? "Added to Box" : "Add to Box"}</span>
              <span className="inline-flex items-center gap-2 tabular-nums">
                {formatInr(activePrice)}
                {justAdded ? <Check size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
              </span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

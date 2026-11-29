"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AlertTriangle, Check, Clock, Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assets";
import { formatInr } from "@/lib/format";
import { gsap, useGSAP } from "@/lib/gsap";
import type { PackSize, ProductVariant, SweetenerChoice } from "@/types/store";

export interface VariantCardProps {
  variant: ProductVariant;
  isVisible: boolean;
  onPreviewVariant: (variant: ProductVariant) => void;
}

const SWEETENER_OPTIONS: readonly { value: Extract<SweetenerChoice, "Bellam" | "Sugar">; label: string }[] = [
  { value: "Bellam", label: "Bellam (Jaggery)" },
  { value: "Sugar", label: "Sugar" },
];

export function VariantCard({
  variant,
  isVisible,
  onPreviewVariant,
}: VariantCardProps) {
  const { addVariantToCart } = useStore();
  const [sweetener, setSweetener] = useState<SweetenerChoice>(
    variant.defaultSweetener
  );
  const [packSize, setPackSize] = useState<PackSize>(10);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const cardRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);

  const { contextSafe } = useGSAP({ scope: cardRef });

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const activePrice = packSize === 20 ? variant.price20 : variant.price10;
  const compareAtPrice20 = variant.price10 * 2;
  const savingsAmount = compareAtPrice20 - variant.price20;

  const pulseAddButton = contextSafe((btn: HTMLButtonElement) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      btn,
      { scale: 0.96 },
      {
        scale: 1,
        duration: 0.36,
        ease: "back.out(2.3)",
        clearProps: "transform",
      }
    );
  });

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    addVariantToCart(variant, packSize, sweetener);
    setJustAdded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1400);
    pulseAddButton(btn);
  };

  const handlePreview = () => {
    onPreviewVariant(variant);
  };

  return (
    <article
      ref={cardRef}
      data-flip-card=""
      data-flip-id={variant.id}
      data-variant-slug={variant.slug}
      onMouseEnter={handlePreview}
      onFocusCapture={handlePreview}
      className={`group relative flex flex-col overflow-hidden rounded-[4px] border border-[rgba(35,23,16,0.12)] bg-[#FAF6EE] transition-[border-color,box-shadow] duration-300 hover:border-[rgba(35,23,16,0.28)] hover:shadow-[0_14px_34px_-16px_rgba(24,18,14,0.22)] ${
        isVisible ? "" : "hidden"
      }`}
    >
      {/* 2px Variant Accent Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full shrink-0"
        style={{ backgroundColor: variant.accentHex }}
      />

      {/* Top Metadata Strip: Swatch Orb + Number/Tier + Max 1 Micro-Badge */}
      <div className="flex items-center justify-between gap-2 border-b border-[rgba(35,23,16,0.08)] px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#231710]/20"
            style={{ backgroundColor: variant.accentHex }}
          />
          <span className="font-mono-stamp text-[10px] font-medium uppercase tracking-[0.14em] text-[#6B584A] whitespace-nowrap">
            {variant.numberLabel} ·{" "}
            {variant.tier === "heritage"
              ? "HERITAGE"
              : variant.tier === "royal"
                ? "ROYAL RESERVE"
                : "FUSION"}
          </span>
        </div>

        {variant.badge ? (
          <span
            className="shrink-0 rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{
              backgroundColor: variant.tintHex,
              color: "#231710",
              borderColor: variant.accentHex,
            }}
          >
            {variant.badge}
          </span>
        ) : null}
      </div>

      {/* Image Frame — Compact 16:11 on small mobile to prevent 14-screen fatigue, 1:1 on sm+ */}
      <div
        className="relative aspect-[16/11] w-full overflow-hidden border-b border-[rgba(35,23,16,0.08)] sm:aspect-square"
        style={{ backgroundColor: variant.tintHex }}
      >
        <div
          data-card-media=""
          className="h-full w-full transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        >
          <Image
            src={assetUrl(variant.image)}
            alt={variant.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Editorial Body & Sensory Spec */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-4 sm:gap-4 sm:p-5">
        <div className="space-y-2 sm:space-y-3">
          <div>
            <h3 className="font-serif-display text-[1.35rem] font-semibold leading-tight tracking-[-0.015em] text-[#231710] sm:text-[1.45rem]">
              {variant.name}
            </h3>
            <p className="mt-1 text-[13px] leading-snug text-[#6B584A] sm:mt-1.5 sm:text-[13.5px] sm:leading-relaxed">
              {variant.ingredientsHook}
            </p>
          </div>

          {/* Sweetness / Crunch & Shelf-Life Meta */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-[rgba(35,23,16,0.08)] py-1.5 text-[11px] text-[#6B584A] sm:py-2.5">
            <span>
              Sweetness:{" "}
              <strong className="font-semibold text-[#231710]">
                {variant.sweetnessLevel}
              </strong>
            </span>
            <span aria-hidden="true" className="text-[rgba(35,23,16,0.25)]">
              •
            </span>
            <span>
              Crunch:{" "}
              <strong className="font-semibold text-[#231710]">
                {variant.crunchLevel}
              </strong>
            </span>
          </div>

          {/* Shelf-Life Honesty Indicator */}
          {variant.isShortShelfLife ? (
            <div className="flex items-start gap-2 rounded-[4px] border border-[#8B1E24]/30 bg-[#FBF4DC] px-3 py-2 text-[11.5px] leading-snug text-[#231710]">
              <AlertTriangle
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B1E24]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <span className="font-semibold text-[#8B1E24]">
                  7–10 Day Freshness • Express Air Only
                </span>
                <p className="mt-0.5 text-[11px] text-[#6B584A]">
                  Fresh reduced milk khoya (vs 20–25 days ambient for dry
                  variants).
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 font-mono-stamp text-[10.5px] uppercase tracking-[0.14em] text-[#6B584A]">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" />
              <span>{variant.shelfLifeDays} • Never Refrigerate</span>
            </div>
          )}
        </div>

        {/* Interactive Selectors & Conversion Footer */}
        <div className="space-y-3 pt-1">
          {/* Sweetener Toggle (Dry Fruit, Kaju, Badam, Pista) or Static Base */}
          {variant.hasSweetenerToggle ? (
            <div>
              <span className="mb-1.5 block font-mono-stamp text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B584A]">
                Sweetener Base
              </span>
              <div
                role="group"
                aria-label={`Select sweetener base for ${variant.name}`}
                className="grid grid-cols-2 gap-1.5"
              >
                {SWEETENER_OPTIONS.map((opt) => {
                  const isActive = sweetener === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSweetener(opt.value);
                        handlePreview();
                      }}
                      className={`min-h-[42px] rounded-[4px] border px-2.5 py-2 text-xs font-medium transition-colors ${
                        isActive
                          ? "border-[#231710] bg-[#231710] text-[#FAF6EE]"
                          : "border-[rgba(35,23,16,0.16)] bg-[#F3EBDC]/60 text-[#231710] hover:border-[rgba(35,23,16,0.35)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between rounded-[4px] border border-[rgba(35,23,16,0.08)] bg-[#F3EBDC]/45 px-3 py-2 text-xs">
              <span className="font-mono-stamp text-[10px] uppercase tracking-[0.16em] text-[#6B584A]">
                Base
              </span>
              <span className="font-medium text-[#231710]">
                {variant.defaultSweetener === "Bellam"
                  ? "Organic Konaseema Bellam"
                  : variant.defaultSweetener === "Sugar"
                    ? "Fine Cane Sugar"
                    : "Artisan Signature Blend"}
              </span>
            </div>
          )}

          {/* Pack Size Selector: 10 Pcs vs 20 Pcs (Save 10%) */}
          <div>
            <span className="mb-1.5 block font-mono-stamp text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B584A]">
              Pack Size
            </span>
            <div
              role="group"
              aria-label={`Select pack size for ${variant.name}`}
              className="grid grid-cols-2 gap-1.5"
            >
              <button
                type="button"
                aria-pressed={packSize === 10}
                onClick={() => {
                  setPackSize(10);
                  handlePreview();
                }}
                className={`flex flex-col items-start rounded-[4px] border px-3 py-2 text-left transition-colors ${
                  packSize === 10
                    ? "border-[#231710] bg-[#231710] text-[#FAF6EE]"
                    : "border-[rgba(35,23,16,0.16)] bg-[#FAF6EE] text-[#231710] hover:border-[rgba(35,23,16,0.35)]"
                }`}
              >
                <span className="text-[11px] font-medium opacity-85">
                  Pack of 10
                </span>
                <span className="tabular-nums text-sm font-semibold">
                  {formatInr(variant.price10)}
                </span>
              </button>

              <button
                type="button"
                aria-pressed={packSize === 20}
                onClick={() => {
                  setPackSize(20);
                  handlePreview();
                }}
                className={`flex flex-col items-start rounded-[4px] border px-3 py-2 text-left transition-colors ${
                  packSize === 20
                    ? "border-[#231710] bg-[#231710] text-[#FAF6EE]"
                    : "border-[rgba(35,23,16,0.16)] bg-[#FAF6EE] text-[#231710] hover:border-[rgba(35,23,16,0.35)]"
                }`}
              >
                <span className="flex w-full items-center justify-between gap-1 text-[11px] font-medium">
                  <span className="opacity-85">Box of 20</span>
                  <span
                    className={`rounded-[2px] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] ${
                      packSize === 20
                        ? "bg-[#C8922E] text-[#18120E]"
                        : "bg-[#F3EBDC] text-[#8B1E24]"
                    }`}
                  >
                    Save 10%
                  </span>
                </span>
                <span className="flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-sm font-semibold">
                    {formatInr(variant.price20)}
                  </span>
                  <span className="text-[11px] line-through opacity-60">
                    {formatInr(compareAtPrice20)}
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Primary Add to Box CTA */}
          <button
            type="button"
            onClick={handleAdd}
            className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[4px] px-4 py-3 text-sm font-semibold tracking-wide transition-colors ${
              justAdded
                ? "bg-[#0F4C5C] text-[#FAF6EE]"
                : "bg-[#231710] text-[#FAF6EE] hover:bg-[#18120E]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span>Added to Box — {formatInr(activePrice)}</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 shrink-0 text-[#E3B65B]" strokeWidth={1.8} aria-hidden="true" />
                <span className="tabular-nums">
                  Add to Box — {formatInr(activePrice)}
                </span>
              </>
            )}
          </button>

          {/* 1-Line Friction Remover (Desktop & Tablet) */}
          <p className="hidden text-center text-[11px] text-[#6B584A] sm:block">
            {packSize === 20
              ? `Saves ${formatInr(savingsAmount)} • `
              : "Made to order • "}
            {variant.isShortShelfLife
              ? "Express air dispatch • 100% Pure Cow Ghee"
              : "Break-proof 3-layer box • 100% Pure Cow Ghee"}
          </p>
        </div>
      </div>
    </article>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import {
  DEFAULT_ROYAL_CHAMBERS,
  ROYAL_CHAMBER_OPTIONS,
  ROYAL_SLEEVE_OPTIONS,
  getChamberLabel,
} from "@/data/variants";
import { assetUrl } from "@/lib/assets";
import { formatInr } from "@/lib/format";
import type { RoyalChamberOption, SleeveOption } from "@/types/store";

type ChamberTuple = [
  RoyalChamberOption,
  RoyalChamberOption,
  RoyalChamberOption,
  RoyalChamberOption,
];

const BOX_PRESETS: readonly { label: string; chambers: ChamberTuple }[] = [
  { label: "House Signature", chambers: DEFAULT_ROYAL_CHAMBERS },
  { label: "All-Nut Royal", chambers: ["dry-fruit", "kaju", "badam", "pista"] },
  { label: "Fusion Tasting", chambers: ["chocolate", "oreo", "boost-horlicks", "gulkand"] },
];

const STANDARD_SLEEVE: SleeveOption = "Standard Gold-Foil Keepsake";
const inputClass = "min-h-11 w-full border border-[#231710]/24 bg-[#FFFBF4] px-2.5 py-2 text-sm text-[#231710]";

export function RoyalGiftBoxSection() {
  const { addRoyalBoxToCart, openBulkModal } = useStore();
  const [chambers, setChambers] = useState<ChamberTuple>([...DEFAULT_ROYAL_CHAMBERS]);
  const [sleeveOption, setSleeveOption] = useState<SleeveOption>(STANDARD_SLEEVE);
  const [sleeveText, setSleeveText] = useState("");
  const [gstRequired, setGstRequired] = useState(false);

  const customSleeve = sleeveOption !== STANDARD_SLEEVE;
  const price = formatInr(BRAND_CONFIG.royalBoxPriceInr);

  const updateChamber = (index: number, value: RoyalChamberOption) => {
    setChambers((previous) => {
      const next: ChamberTuple = [...previous];
      next[index] = value;
      return next;
    });
  };

  const requestBulkQuote = () => {
    const labels = Array.from(new Set(chambers.map(getChamberLabel)));
    openBulkModal({
      occasion: sleeveOption === "Corporate Logo Sleeve" ? "Corporate Diwali / Event" : "Wedding Return Gifts",
      preferredFlavors: ["Royal Assorted 20-Pc Box", ...labels],
      customSleeve,
      gstInvoice: gstRequired,
      notes: customSleeve && sleeveText.trim() ? "Sleeve imprint: " + sleeveText.trim() : "",
    });
  };

  return (
    <section id="royal-gift-box" aria-labelledby="royal-box-title" className="scroll-mt-20 bg-[#391215] px-5 py-14 text-[#FFF3DD] sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.17em] text-[#EFC77C] uppercase">20 pieces · 4 flavors</p>
          <h2 id="royal-box-title" className="font-serif-display text-[clamp(3rem,5.75vw,6rem)] font-medium leading-[0.86] tracking-[-0.042em]">
            The Royal Assorted<br className="hidden sm:block" /> <em className="font-normal text-[#EFC77C]">Gift Box.</em>
          </h2>
          <p className="mt-3 max-w-[37ch] text-sm leading-relaxed text-[#F2DCC5] sm:mt-4 sm:text-base">
            Choose four flavors, five pieces each, in a gold-trimmed keepsake box.
          </p>
          <figure className="relative mt-5 aspect-[4/3] overflow-hidden border border-[#EFC77C]/45 bg-[#271B17] sm:mt-7 lg:aspect-[5/3]">
            <Image
              src={assetUrl("/images/landing/royal-assortment.webp")}
              alt="Rekuya gift box showing four compartments of assorted Pootharekulu"
              fill
              sizes="(max-width: 1023px) 94vw, 51vw"
              className="object-cover"
            />
          </figure>
        </div>

        <div className="min-w-0 bg-[#F5EADB] p-4 text-[#231710] sm:p-6 lg:p-8">
          <div className="flex items-baseline justify-between gap-2 border-b border-[#231710]/20 pb-3">
            <h3 className="font-serif-display text-[clamp(1.65rem,3vw,2.65rem)] font-semibold leading-none">Build your assortment</h3>
            <span className="shrink-0 text-lg font-bold tabular-nums text-[#8B1E24]">{price}</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Assortment presets">
            {BOX_PRESETS.map(({ label, chambers: preset }) => (
              <button
                key={label}
                type="button"
                aria-pressed={preset.every((option, index) => option === chambers[index])}
                onClick={() => setChambers([...preset])}
                className="min-h-11 cursor-pointer border border-[#231710]/24 px-2.5 text-xs font-bold hover:border-[#123E43] aria-pressed:border-[#123E43] aria-pressed:bg-[#123E43] aria-pressed:text-[#FFF3DD]"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-3.5 grid gap-2.5 min-[400px]:grid-cols-2">
            {chambers.map((current, index) => (
              <label key={index} className="grid min-w-0 gap-1 text-xs font-semibold text-[#6B584A]">
                <span>Chamber {index + 1} · 5 pieces</span>
                <select
                  className={inputClass}
                  value={current}
                  onChange={(event) => updateChamber(index, event.target.value as RoyalChamberOption)}
                >
                  {ROYAL_CHAMBER_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          {chambers.includes("kova") && (
            <p role="status" className="mt-2.5 border-l-2 border-[#8B1E24] pl-2 text-xs font-semibold text-[#8B1E24]">
              Kova contains milk solids. Confirm storage and dispatch when ordering.
            </p>
          )}

          <label className="mt-3.5 grid gap-1 border-t border-[#231710]/15 pt-3.5 text-xs font-semibold text-[#6B584A]">
            Presentation sleeve
            <select className={inputClass} value={sleeveOption} onChange={(event) => setSleeveOption(event.target.value as SleeveOption)}>
              {ROYAL_SLEEVE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.value}</option>
              ))}
            </select>
          </label>
          {customSleeve && (
            <label className="mt-2.5 grid gap-1 text-xs font-semibold text-[#6B584A]">
              Sleeve text (optional)
              <input className={inputClass} value={sleeveText} onChange={(event) => setSleeveText(event.target.value)} />
            </label>
          )}
          <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={gstRequired} onChange={(event) => setGstRequired(event.target.checked)} className="h-4 w-4 accent-[#123E43]" />
            Request a GST invoice
          </label>

          <button
            type="button"
            onClick={() => addRoyalBoxToCart({ chambers, sleeveOption, sleeveText: customSleeve ? sleeveText : "", gstRequired })}
            className="mt-1 flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 bg-[#391215] px-3 py-2.5 text-sm font-bold text-[#FFF3DD] hover:bg-[#642528]"
          >
            <span>Add Gift Box</span>
            <span className="inline-flex items-center gap-2">{price} <ArrowRight size={16} aria-hidden="true" /></span>
          </button>
          <button
            type="button"
            onClick={requestBulkQuote}
            className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-bold text-[#123E43] underline underline-offset-4 hover:text-[#8B1E24]"
          >
            Ask about wedding or corporate boxes <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

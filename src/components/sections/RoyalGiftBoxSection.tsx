"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  Building2,
  Check,
  Gift,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { AtreyapuramSeal } from "@/components/brand/RekuyaIdentity";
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
import { gsap, SILK_EASE, useGSAP } from "@/lib/gsap";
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
  {
    label: "Fusion Tasting",
    chambers: ["chocolate", "oreo", "boost-horlicks", "gulkand"],
  },
];

export function RoyalGiftBoxSection() {
  const { addRoyalBoxToCart, openBulkModal } = useStore();

  const [chambers, setChambers] = useState<ChamberTuple>([
    ...DEFAULT_ROYAL_CHAMBERS,
  ]);
  const [sleeveOption, setSleeveOption] = useState<SleeveOption>(
    "Standard Gold-Foil Keepsake"
  );
  const [sleeveText, setSleeveText] = useState<string>("");
  const [gstRequired, setGstRequired] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-spotlight-frame]",
          { clipPath: "inset(8% 4% 8% 4% round 4px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 4px)",
            duration: 0.85,
            ease: SILK_EASE,
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: "[data-spotlight-frame]",
              start: "top 82%",
              once: true,
              refreshPriority: 50,
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-spotlight-frame]", { clipPath: "none" });
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const hasKovaSelected = chambers.includes("kova");

  const updateChamber = (index: 0 | 1 | 2 | 3, next: RoyalChamberOption) => {
    setChambers((prev) => {
      const copy: ChamberTuple = [...prev] as ChamberTuple;
      copy[index] = next;
      return copy;
    });
  };

  const pulseOrderButton = contextSafe((btn: HTMLButtonElement) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      btn,
      { scale: 0.97 },
      {
        scale: 1,
        duration: 0.36,
        ease: "back.out(2.2)",
        clearProps: "transform",
      }
    );
  });

  const handleOrderRoyalBox = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    addRoyalBoxToCart({
      chambers,
      sleeveOption,
      sleeveText,
      gstRequired,
    });
    setJustAdded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1500);
    pulseOrderButton(btn);
  };

  const handleBulkQuote = () => {
    const uniqueLabels = Array.from(new Set(chambers.map(getChamberLabel)));
    openBulkModal({
      occasion:
        sleeveOption === "Corporate Logo Sleeve"
          ? "Corporate Diwali / Event"
          : "Wedding Return Gifts",
      preferredFlavors: ["Royal Assorted 20-Pc Box", ...uniqueLabels],
      customSleeve: sleeveOption !== "Standard Gold-Foil Keepsake",
      gstInvoice: gstRequired,
      notes: sleeveText.trim()
        ? `Royal Assorted 20-Pc Box sleeve imprint: "${sleeveText.trim()}"`
        : "Interested in bulk Royal Assorted 20-Pc Gift Boxes.",
    });
  };

  return (
    <section
      id="royal-gift-box"
      ref={sectionRef}
      className="rekuya-grain-dark scroll-mt-20 relative overflow-x-clip border-y border-[rgba(250,246,238,0.14)] bg-[#18120E] py-12 text-[#FAF6EE] sm:py-20 md:py-28"
    >
      {/* Subtle Molten Gold Corner Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 22% 35%, rgba(200, 146, 46, 0.12), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Stage: Royal Keepsake Visual + Corporate/Wedding Proof */}
          <div className="space-y-5 sm:space-y-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#E3B65B]"
                />
                <p className="font-mono-stamp text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#E3B65B] sm:text-[11px] sm:tracking-[0.22em]">
                  SIGNATURE GIFTING • 20 PIECES (500G)
                </p>
              </div>
              <h2 className="mt-2.5 font-serif-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.02em] text-[#FAF6EE] sm:mt-3 sm:text-[3.1rem]">
                The Royal Assorted{" "}
                <span className="italic text-[#E3B65B]">Gift Box</span>
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#C9Bcae] sm:mt-3 sm:text-[15px]">
                Four custom 5-piece chambers in a matte-charcoal gold-foil tray—crafted for weddings, Diwali hampers, and home gifting.
              </p>
            </div>

            {/* 4:3 Spotlight Visual Frame */}
            <div
              data-spotlight-frame=""
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.36)] bg-[#241912]"
            >
              <Image
                src={assetUrl("/images/royal-20pc-gift-box.png")}
                alt="REKUYA Royal Assorted 20-Piece Pootharekulu Gift Box showing four distinct golden chambers inside a gold-foil matte charcoal keepsake box"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18120E]/65 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute right-4 bottom-4 hidden sm:block">
                <AtreyapuramSeal tone="gold" className="h-16 w-16 opacity-90" />
              </div>
              <div className="absolute bottom-4 left-4 rounded-[4px] border border-[rgba(200,146,46,0.4)] bg-[#18120E]/90 px-3.5 py-2 backdrop-blur-sm">
                <p className="font-mono-stamp text-[10px] uppercase tracking-[0.18em] text-[#E3B65B]">
                  4 Chambers × 5 Pcs = 20 Pootharekulu
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#FAF6EE] tabular-nums">
                  {formatInr(BRAND_CONFIG.royalBoxPriceInr)} • Free Pan-India
                  Shipping Unlocked
                </p>
              </div>
            </div>

            {/* Live Selected Chamber Preview Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {chambers.map((chamberVal, idx) => (
                <div
                  key={`preview-${idx}`}
                  className="rounded-[4px] border border-[rgba(250,246,238,0.14)] bg-[#241912] px-3 py-2.5"
                >
                  <span className="block font-mono-stamp text-[9.5px] uppercase tracking-[0.18em] text-[#E3B65B]">
                    Chamber 0{idx + 1}
                  </span>
                  <span className="mt-1 block truncate text-xs font-medium text-[#FAF6EE]">
                    {getChamberLabel(chamberVal)}
                  </span>
                </div>
              ))}
            </div>

            {/* B2B / Wedding / Corporate Capabilities Strip */}
            <div className="grid grid-cols-1 gap-2.5 border-t border-[rgba(250,246,238,0.14)] pt-4 sm:grid-cols-3 sm:gap-3 sm:pt-5">
              <div className="flex items-start gap-2.5">
                <Gift
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E3B65B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="text-xs leading-snug text-[#C9Bcae]">
                  <strong className="font-semibold text-[#FAF6EE]">
                    Wedding Sleeves
                  </strong>
                  <span className="sm:block"> — Gold-foil couple bands.</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Building2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E3B65B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="text-xs leading-snug text-[#C9Bcae]">
                  <strong className="font-semibold text-[#FAF6EE]">
                    Corporate GST
                  </strong>
                  <span className="sm:block"> — Branded Diwali hampers.</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E3B65B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="text-xs leading-snug text-[#C9Bcae]">
                  <strong className="font-semibold text-[#FAF6EE]">
                    25+ Tier Pricing
                  </strong>
                  <span className="sm:block"> — Sample box available.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive 4-Flavor Customizer & Sleeve Controls */}
          <div className="rounded-[4px] border border-[rgba(200,146,46,0.3)] bg-[#241912] p-4 sm:p-8 lg:col-span-6">
            <div className="flex items-start justify-between gap-3 border-b border-[rgba(250,246,238,0.12)] pb-4 sm:pb-5">
              <div className="min-w-0">
                <p className="font-mono-stamp text-[10px] uppercase tracking-[0.16em] text-[#E3B65B] sm:text-[10.5px] sm:tracking-[0.2em]">
                  4-CHAMBER CUSTOMIZER
                </p>
                <h3 className="mt-1 font-serif-display text-xl font-semibold text-[#FAF6EE] sm:text-2xl">
                  Customize Your 4 Flavors
                </h3>
              </div>
              <div className="shrink-0 text-right">
                <span className="font-serif-display text-2xl font-semibold text-[#E3B65B] tabular-nums sm:text-3xl">
                  {formatInr(BRAND_CONFIG.royalBoxPriceInr)}
                </span>
                <span className="block font-mono-stamp text-[9.5px] uppercase tracking-[0.14em] text-[#C9Bcae] sm:text-[10px]">
                  20 Pcs • Free Ship
                </span>
              </div>
            </div>

            {/* 1-Click Tasting Presets */}
            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
              <span className="w-full font-mono-stamp text-[10px] uppercase tracking-[0.16em] text-[#C9Bcae] sm:w-auto">
                Quick Mixes:
              </span>
              {BOX_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setChambers([...preset.chambers])}
                  className="min-h-[38px] rounded-[2px] border border-[rgba(250,246,238,0.18)] bg-[#18120E] px-3 py-1.5 text-[11px] font-medium text-[#FAF6EE] transition-colors hover:border-[#C8922E] hover:text-[#E3B65B]"
                >
                  {preset.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setChambers([...DEFAULT_ROYAL_CHAMBERS])}
                className="ml-auto inline-flex min-h-[38px] items-center gap-1 px-2 text-[11px] text-[#C9Bcae] hover:text-[#FAF6EE]"
                aria-label="Reset chambers to house defaults"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* 4 Chamber Selectors */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {([0, 1, 2, 3] as const).map((slotIndex) => {
                const selectId = `royal-chamber-${slotIndex + 1}`;
                return (
                  <div key={selectId} className="space-y-1.5">
                    <label
                      htmlFor={selectId}
                      className="flex items-center justify-between font-mono-stamp text-[10.5px] uppercase tracking-[0.16em] text-[#C9Bcae]"
                    >
                      <span>Chamber 0{slotIndex + 1}</span>
                      <span className="text-[#E3B65B]">5 Pcs</span>
                    </label>
                    <select
                      id={selectId}
                      value={chambers[slotIndex]}
                      onChange={(e) =>
                        updateChamber(
                          slotIndex,
                          e.target.value as RoyalChamberOption
                        )
                      }
                      className="w-full rounded-[4px] border border-[rgba(250,246,238,0.2)] bg-[#18120E] px-3 py-2.5 text-sm text-[#FAF6EE] transition-colors focus:border-[#C8922E] focus:outline-none"
                    >
                      {ROYAL_CHAMBER_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>

            {/* Automatic Kova Freshness Warning Propagation */}
            {hasKovaSelected ? (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-[4px] border border-[#E3B65B]/55 bg-[#18120E] px-3.5 py-3 text-xs leading-relaxed text-[#FAF6EE]"
              >
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E3B65B]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <strong className="font-semibold text-[#E3B65B]">
                    Kova / Khoya Freshness Notice (7–10 Days):
                  </strong>{" "}
                  Including fresh milk khoya shortens optimal box shelf life from
                  20–25 days to 7–10 days. Dispatched via Express Air only.
                </div>
              </div>
            ) : null}

            {/* Keepsake / Wedding / Corporate Sleeve Selector */}
            <div className="mt-6 space-y-2.5 border-t border-[rgba(250,246,238,0.12)] pt-5">
              <span className="block font-mono-stamp text-[10.5px] uppercase tracking-[0.18em] text-[#C9Bcae]">
                Presentation Sleeve
              </span>
              <div
                role="group"
                aria-label="Select gift box presentation sleeve"
                className="space-y-2"
              >
                {ROYAL_SLEEVE_OPTIONS.map((opt) => {
                  const isActive = sleeveOption === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSleeveOption(opt.value)}
                      className={`flex w-full items-start justify-between gap-3 rounded-[4px] border px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? "border-[#C8922E] bg-[#18120E]"
                          : "border-[rgba(250,246,238,0.14)] bg-[#18120E]/55 hover:border-[rgba(250,246,238,0.3)]"
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-medium text-[#FAF6EE]">
                          {opt.value}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#C9Bcae]">
                          {opt.hint}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          isActive
                            ? "border-[#E3B65B] bg-[#E3B65B] text-[#18120E]"
                            : "border-[rgba(250,246,238,0.35)]"
                        }`}
                      >
                        {isActive ? (
                          <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>

              {sleeveOption !== "Standard Gold-Foil Keepsake" ? (
                <div className="pt-2">
                  <label
                    htmlFor="royal-sleeve-imprint"
                    className="mb-1.5 block font-mono-stamp text-[10px] uppercase tracking-[0.16em] text-[#E3B65B]"
                  >
                    Custom Sleeve Imprint / Name / Company (Optional)
                  </label>
                  <input
                    id="royal-sleeve-imprint"
                    type="text"
                    value={sleeveText}
                    onChange={(e) => setSleeveText(e.target.value)}
                    placeholder={
                      sleeveOption === "Corporate Logo Sleeve"
                        ? "e.g., Company Name & Diwali Wishes"
                        : "e.g., Karthik & Meera • Dec 2026"
                    }
                    className="w-full rounded-[4px] border border-[rgba(250,246,238,0.2)] bg-[#18120E] px-3 py-2 text-sm text-[#FAF6EE] placeholder:text-[#C9Bcae]/55 focus:border-[#C8922E] focus:outline-none"
                  />
                </div>
              ) : null}
            </div>

            {/* GST Tax Invoice Note Toggle */}
            <label
              htmlFor="royal-gst-invoice"
              className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-[4px] border border-[rgba(250,246,238,0.12)] bg-[#18120E]/60 px-3.5 py-2.5 text-xs text-[#C9Bcae]"
            >
              <input
                id="royal-gst-invoice"
                type="checkbox"
                checked={gstRequired}
                onChange={(e) => setGstRequired(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded-[2px] border-[rgba(250,246,238,0.35)] accent-[#C8922E]"
              />
              <span>
                <strong className="font-medium text-[#FAF6EE]">
                  Request GST Tax Invoice
                </strong>{" "}
                — Ideal for corporate Diwali gifting &amp; HR procurement
                reimbursements.
              </span>
            </label>

            {/* Dual CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleOrderRoyalBox}
                className="flex flex-1 items-center justify-center gap-2 rounded-[4px] bg-[#C8922E] px-5 py-3.5 text-sm font-semibold tracking-wide text-[#18120E] transition-colors hover:bg-[#A8761F]"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Added to Sweet Box — {formatInr(BRAND_CONFIG.royalBoxPriceInr)}</span>
                  </>
                ) : (
                  <span>
                    Order Gift Box — {formatInr(BRAND_CONFIG.royalBoxPriceInr)}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={handleBulkQuote}
                className="flex flex-1 items-center justify-center gap-2 rounded-[4px] border border-[rgba(200,146,46,0.5)] bg-transparent px-5 py-3.5 text-sm font-semibold text-[#FAF6EE] transition-colors hover:bg-[#18120E]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#E3B65B]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>Request Bulk / Wedding Quote</span>
              </button>
            </div>

            <p className="mt-3 text-center text-[11px] text-[#C9Bcae]">
              Made to order in Atreyapuram • Break-proof 3-layer box • Free
              Pan-India shipping included
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

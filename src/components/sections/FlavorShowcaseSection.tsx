"use client";

import React, { useRef, useState } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import { COLLECTION_TABS, VARIANTS } from "@/data/variants";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToSectionById } from "@/lib/scroll";
import type { CollectionTier, ProductVariant } from "@/types/store";
import { VariantCard } from "./VariantCard";

const DEFAULT_PREVIEW_VARIANT =
  VARIANTS.find((v) => v.slug === "dry-fruit") ?? VARIANTS[0];

export function FlavorShowcaseSection() {
  const [activeCategory, setActiveCategory] = useState<CollectionTier>("all");

  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const previewLabelRef = useRef<HTMLSpanElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const hasMountedRef = useRef<boolean>(false);

  const { contextSafe } = useGSAP(
    () => {
      const state = flipStateRef.current;

      if (!hasMountedRef.current) {
        hasMountedRef.current = true;
        return;
      }

      if (!state) {
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
        return;
      }

      // Defer ref clearing past React 19 StrictMode synchronous double-invoke
      requestAnimationFrame(() => {
        if (flipStateRef.current === state) {
          flipStateRef.current = null;
        }
      });

      Flip.from(state, {
        targets: "[data-flip-card], [data-flip-tab-pill]",
        duration: 0.5,
        ease: "power2.inOut",
        stagger: 0.025,
        scale: true,
        simple: true,
        absoluteOnLeave: true,
        fade: true,
        prune: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.94 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.42,
              ease: "power2.out",
            }
          ),
        onLeave: (elements) =>
          gsap.to(elements, {
            opacity: 0,
            scale: 0.94,
            duration: 0.44,
            ease: "power2.in",
          }),
        onComplete: () => {
          gsap.set("[data-flip-card]", {
            clearProps: "opacity,visibility,transform",
          });
          ScrollTrigger.refresh();
        },
      });
    },
    { scope: sectionRef, dependencies: [activeCategory] }
  );

  const tweenVariantTheme = contextSafe(
    (
      el: HTMLElement,
      glowEl: HTMLDivElement | null,
      labelEl: HTMLSpanElement | null,
      variant: ProductVariant
    ) => {
      if (labelEl) {
        labelEl.textContent = `${variant.numberLabel} · ${variant.name}`;
      }

      // Apply CSS tokens in one paint instead of JS rAF-tweening huge gradient + noise layers
      el.style.setProperty("--variant-accent", variant.accentHex);
      el.style.setProperty("--variant-tint", variant.tintHex);
      el.style.setProperty("--variant-glow", variant.glowRgba);

      if (
        glowEl &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        gsap.fromTo(
          glowEl,
          { opacity: 0.45 },
          {
            opacity: 1,
            duration: 0.42,
            ease: "power2.out",
            overwrite: "auto",
          }
        );
      }
    }
  );

  const handlePreviewVariant = (variant: ProductVariant) => {
    const el = sectionRef.current;
    if (!el) return;
    tweenVariantTheme(el, glowRef.current, previewLabelRef.current, variant);
  };

  const handleCategoryChange = (nextCategory: CollectionTier) => {
    if (nextCategory === activeCategory) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && sectionRef.current) {
      const q = gsap.utils.selector(sectionRef.current);
      const flipTargets = q("[data-flip-card], [data-flip-tab-pill]");
      Flip.killFlipsOf(flipTargets);
      gsap.set(flipTargets, {
        clearProps: "position,left,top,width,height,transform,opacity,visibility",
      });
      flipStateRef.current = Flip.getState(flipTargets, { simple: true });
    } else {
      flipStateRef.current = null;
    }

    setActiveCategory(nextCategory);
  };

  return (
    <section
      id="flavor-showcase"
      ref={sectionRef}
      data-flavor-showcase=""
      className="rekuya-grain-light scroll-mt-20 relative overflow-x-clip border-b border-[rgba(35,23,16,0.12)] bg-[#FAF6EE] py-12 sm:py-20 md:py-28"
    >
      {/* Bounded Top Ambient Aura (GPU opacity fade + native CSS transitions) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 80% 78% at 50% 24%, var(--variant-glow), transparent 76%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Live Variant Aura Readout */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full transition-colors duration-300 ease-out"
                style={{ backgroundColor: "var(--variant-accent)" }}
              />
              <p className="font-mono-stamp text-[11px] font-medium uppercase tracking-[0.22em] text-[#6B584A]">
                CURATED ATREYAPURAM CATALOG • 12 VARIANTS
              </p>
            </div>
            <h2 className="mt-3 font-serif-display text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.02em] text-[#231710] sm:text-[3rem]">
              Our 12 Artisanal Creations
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#6B584A] sm:text-base">
              From heirloom Konaseema palm-jaggery folds to royal Palasa
              cashew, Iranian pistachio, Kashmiri kesar, and modern craft
              fusions—folded fresh to order with 100% pure cow ghee.
            </p>
          </div>

          {/* Subtle Live Flavor Sensory Readout (Zero Re-Render DOM Ref Update) */}
          <div
            className="inline-flex w-fit items-center gap-2.5 rounded-[4px] border px-3.5 py-2 text-xs text-[#231710] transition-colors duration-300 ease-out"
            style={{
              backgroundColor: "var(--variant-tint)",
              borderColor: "var(--variant-accent)",
            }}
          >
            <Sparkles
              className="h-3.5 w-3.5 shrink-0 transition-colors duration-300 ease-out"
              style={{ color: "var(--variant-accent)" }}
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span className="font-mono-stamp text-[10px] uppercase tracking-[0.16em] text-[#6B584A]">
              Sensory Aura:
            </span>
            <span ref={previewLabelRef} className="font-semibold text-[#231710]">
              {DEFAULT_PREVIEW_VARIANT.numberLabel} ·{" "}
              {DEFAULT_PREVIEW_VARIANT.name}
            </span>
          </div>
        </div>

        {/* Category Filter Tabs (GSAP Flip Active Pill) */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter Pootharekulu varieties by collection"
            className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {COLLECTION_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-[4px] border px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? "border-[#231710] text-[#FAF6EE]"
                      : "border-[rgba(35,23,16,0.16)] bg-[#F3EBDC]/60 text-[#231710] hover:border-[rgba(35,23,16,0.35)] hover:bg-[#F3EBDC]"
                  }`}
                >
                  {isActive ? (
                    <span
                      data-flip-tab-pill=""
                      data-flip-id="active-tab-pill"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 rounded-[4px] bg-[#231710]"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 rounded-[2px] px-1.5 py-0.5 font-mono-stamp text-[10px] ${
                      isActive
                        ? "bg-[#C8922E] text-[#18120E]"
                        : "bg-[#FAF6EE] text-[#6B584A]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-mono-stamp text-[10.5px] uppercase tracking-[0.16em] text-[#6B584A]">
            Save 10% automatically on Box of 20
          </p>
        </div>

        {/* 12-Variant Flip Grid (All 12 Always Mounted; position: relative for absoluteOnLeave) */}
        <div
          data-flip-grid=""
          className="relative mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          {VARIANTS.map((variant) => {
            const isVisible =
              activeCategory === "all" || variant.tier === activeCategory;
            return (
              <VariantCard
                key={variant.id}
                variant={variant}
                isVisible={isVisible}
                onPreviewVariant={handlePreviewVariant}
              />
            );
          })}
        </div>

        {/* Tasting Box Cross-Sell Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#F3EBDC]/85 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono-stamp text-[10.5px] uppercase tracking-[0.2em] text-[#8B1E24]">
              CAN&apos;T DECIDE ON ONE FLAVOR?
            </p>
            <p className="mt-1 font-serif-display text-xl font-semibold text-[#231710]">
              Curate any 4 flavors inside The Royal Assorted 20-Pc Keepsake Box
              (₹899)
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToSectionById("royal-gift-box", 80)}
            className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#231710] bg-[#FAF6EE] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#231710] transition-colors hover:bg-[#231710] hover:text-[#FAF6EE] sm:w-auto"
          >
            <span>Customize 4-Flavor Box</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { COLLECTION_TABS, VARIANTS } from "@/data/variants";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { CollectionTier, ProductVariant } from "@/types/store";
import { VariantCard } from "./VariantCard";

const FIRST_TASTE = ["bellam", "dry-fruit", "sugar"];
const DISPLAY_VARIANTS = [
  ...FIRST_TASTE.flatMap((slug) => VARIANTS.filter((variant) => variant.slug === slug)),
  ...VARIANTS.filter((variant) => !FIRST_TASTE.includes(variant.slug)),
];

export function FlavorShowcaseSection() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<CollectionTier>("all");
  const [preview, setPreview] = useState<ProductVariant>(DISPLAY_VARIANTS[0]);
  const visibleVariants = DISPLAY_VARIANTS.filter(
    (variant) => category === "all" || variant.tier === category
  );

  useGSAP(() => {
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-variant-slug]", cardsRef.current);
      const visible = cards.filter((card) => !card.hasAttribute("hidden"));
      gsap.fromTo(visible.slice(0, 6), { y: 5 }, {
        y: 0,
        duration: 0.22,
        ease: "power2.out",
        stagger: 0.035,
        clearProps: "transform",
      });
    });
    return () => {
      cancelAnimationFrame(refresh);
      media.revert();
    };
  }, { scope: cardsRef, dependencies: [category], revertOnUpdate: true });

  const changeCategory = (next: CollectionTier) => {
    if (next === category) return;
    const first = DISPLAY_VARIANTS.find((variant) => next === "all" || variant.tier === next);
    if (first) setPreview(first);
    setCategory(next);
  };

  return (
    <section
      id="flavor-showcase"
      aria-labelledby="flavor-title"
      className="scroll-mt-20 border-y border-[#231710]/12 bg-[#FAF6EE] px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
      style={{ "--flavor-accent": preview.accentHex, "--flavor-tint": preview.tintHex } as CSSProperties}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 border-b border-[#231710]/20 pb-6 sm:gap-9 sm:pb-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.19em] text-[#8B1E24] uppercase">
              The flavor collection
            </p>
            <h2 id="flavor-title" className="font-serif-display text-[clamp(3.2rem,7vw,6.6rem)] font-medium leading-[0.88] tracking-[-0.046em]">
              Twelve ways<br className="hidden sm:block" /> to taste it.
            </h2>
          </div>
          <p className="max-w-[37ch] text-sm leading-relaxed text-[#6B584A] sm:text-base">
            Start with warm bellam jaggery or roasted nuts, then try a modern filling.
            Pick your pack size and, where available, your sweetener.
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:mt-7 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter flavors by collection" className="flex flex-wrap gap-2">
            {COLLECTION_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={category === tab.id}
                onClick={() => changeCategory(tab.id)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-[#231710]/24 px-3 text-xs font-bold text-[#231710] hover:border-[#8B1E24] aria-pressed:border-[#123E43] aria-pressed:bg-[#123E43] aria-pressed:text-[#FFF3DD] sm:px-4"
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="tabular-nums opacity-80">{tab.count}</span>
              </button>
            ))}
          </div>
          <p
            aria-live="polite"
            className="w-fit border-l-2 px-3 py-1.5 text-xs font-semibold text-[#231710] transition-colors motion-reduce:transition-none"
            style={{ borderColor: "var(--flavor-accent)", backgroundColor: "var(--flavor-tint)" }}
          >
            {visibleVariants.length} {visibleVariants.length === 1 ? "flavor" : "flavors"}
          </p>
        </div>

        <div ref={cardsRef} className="mt-5 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {DISPLAY_VARIANTS.map((variant) => (
            <VariantCard
              key={variant.id}
              variant={variant}
              isVisible={category === "all" || variant.tier === category}
              onPreviewVariant={setPreview}
            />
          ))}
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-4 border-y border-[#231710]/17 py-5 sm:mt-12 sm:flex-row sm:items-center sm:py-6">
          <p className="font-serif-display text-2xl font-semibold leading-tight sm:text-3xl">
            Four flavors, one 20-piece gift box.
          </p>
          <a
            href="#royal-gift-box"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 border-b border-current text-sm font-bold text-[#123E43] hover:text-[#8B1E24]"
          >
            Customize the Royal Box <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

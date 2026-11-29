"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Clock, Globe2, PackageCheck, ThermometerSnowflake } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { PACKAGING_TIERS } from "@/data/trust-and-packaging";
import { assetUrl } from "@/lib/assets";
import { gsap, useGSAP } from "@/lib/gsap";

export function BreakProofPackagingSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>(
            "[data-pack-layer]",
            sectionRef.current
          );
          if (cards.length < 3) return;

          // Subtle exploded separation scrubbed smoothly on scroll (transforms & autoAlpha only)
          gsap.set(cards[0], { y: 18 });
          gsap.set(cards[1], { y: 0 });
          gsap.set(cards[2], { y: -18 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: "[data-pack-stack]",
              start: "top 80%",
              end: "center 40%",
              scrub: 0.6,
              refreshPriority: 40,
            },
          });

          tl.to(cards[0], { y: -6, ease: "none" }, 0)
            .to(cards[1], { y: 0, ease: "none" }, 0)
            .to(cards[2], { y: 6, ease: "none" }, 0);

          const callouts = gsap.utils.toArray<HTMLElement>(
            "[data-pack-callout]",
            sectionRef.current
          );
          gsap.set(callouts, { x: 20, autoAlpha: 0 });
          gsap.to(callouts, {
            x: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: "silkEase",
            clearProps: "transform",
            scrollTrigger: {
              trigger: "[data-pack-stack]",
              start: "top 78%",
              once: true,
              refreshPriority: 40,
            },
          });
        }
      );

      mm.add("(max-width: 767px), (prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-pack-layer], [data-pack-callout]", {
          autoAlpha: 1,
          y: 0,
          x: 0,
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="break-proof-packaging"
      className="rekuya-grain-light scroll-mt-20 border-y border-[rgba(35,23,16,0.12)] bg-[#F3EBDC] py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono-stamp text-[11px] font-medium tracking-[0.22em] text-[#8B1E24] uppercase">
            TRANSIT ENGINEERING • ZERO-CRUMBLE SHIELD
          </p>
          <h2 className="mt-3 font-serif-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#231710]">
            Paper-Thin Inside. Engineered Like Porcelain Transit Outside.
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#6B584A]">
            The single biggest hesitation with ordering Pootharekulu online is
            receiving powdered crumbs. Every REKUYA box is triple-armored so the
            flaky rice layers shatter in your hands—never in a courier van.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Proof + Architectural Cutaway Frame */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#FAF6EE] p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#EAE0CE]">
                <Image
                  src={assetUrl("/images/packaging-3layer-shield.png")}
                  alt="Individually butter-paper-collared REKUYA Pootharekulu rolls seated tightly inside precision-molded cavities and rigid gold-trimmed gift box"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pb-1 text-xs text-[#6B584A]">
                <span className="font-mono-stamp text-[10px] tracking-[0.18em] text-[#231710] uppercase">
                  MOLDED 10-CAVITY CRADLE + PARCHMENT COLLAR
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0F4C5C]">
                  <PackageCheck className="h-3.5 w-3.5 stroke-[1.5]" />
                  Free Replacement Guarantee
                </span>
              </div>
            </div>
          </div>

          {/* Right 3-Layer Exploded Architecture Stack */}
          <div
            data-pack-stack
            className="flex flex-col gap-4 lg:col-span-6"
          >
            {PACKAGING_TIERS.map((tier, idx) => (
              <div
                key={tier.step}
                data-pack-layer={idx + 1}
                className="rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#FAF6EE] p-5 transition-colors hover:border-[#C8922E]"
              >
                <div
                  data-pack-callout
                  className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-[2px] border border-[#C8922E]/50 bg-[#F3EBDC] px-2 py-0.5 font-mono-stamp text-[10px] font-medium tracking-[0.2em] text-[#231710] uppercase">
                        {tier.step}
                      </span>
                      <span className="text-xs font-medium text-[#8B1E24]">
                        {tier.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif-display text-2xl font-medium text-[#231710]">
                      {tier.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.6] text-[#6B584A]">
                      {tier.description}
                    </p>
                  </div>
                </div>
                <div className="mt-3 border-t border-[rgba(35,23,16,0.08)] pt-2.5 font-mono-stamp text-[10px] tracking-[0.18em] text-[#6B584A] uppercase">
                  {tier.specTag}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Freshness, Care & Worldwide Dispatch Assurance Strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#FAF6EE] p-5 md:grid-cols-3 md:divide-x md:divide-[rgba(35,23,16,0.12)]">
          <div className="flex items-start gap-3 md:pr-5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#0F4C5C]" />
            <div>
              <p className="text-sm font-semibold text-[#231710]">
                20–25 Days Ambient Freshness
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B584A]">
                All 11 dry variants stay crisp for 3+ weeks (Kova / Khoya: 7–10
                days Express Air).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 md:px-5">
            <ThermometerSnowflake className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#8B1E24]" />
            <div>
              <p className="text-sm font-semibold text-[#231710]">
                Store Airtight — Never Refrigerate
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B584A]">
                Keep sealed at cool room temperature; refrigerator humidity
                softens thin rice sheets.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 md:pl-5">
            <Globe2 className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#C8922E]" />
            <div>
              <p className="text-sm font-semibold text-[#231710]">
                Pan-India ({BRAND_CONFIG.panIndiaEta}) & Export (
                {BRAND_CONFIG.worldwideEta})
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B584A]">
                Moisture-sealed export liners for USA, UK, UAE & Singapore (2kg+
                recommended).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

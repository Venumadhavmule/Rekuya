"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ARTISAN_STATS } from "@/data/trust-and-packaging";
import { assetUrl } from "@/lib/assets";
import { gsap, useGSAP } from "@/lib/gsap";
import { AtreyapuramSeal } from "@/components/brand/RekuyaIdentity";

export function ArtisanStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const parallaxImg = sectionRef.current?.querySelector<HTMLElement>(
          "[data-story-parallax-img]"
        );
        if (parallaxImg) {
          gsap.fromTo(
            parallaxImg,
            { yPercent: -8, scale: 1.16 },
            {
              yPercent: 8,
              scale: 1.16,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-story-frame]",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                refreshPriority: 30,
              },
            }
          );
        }

        const counterNodes = gsap.utils.toArray<HTMLElement>(
          "[data-stat-counter]",
          sectionRef.current
        );

        counterNodes.forEach((node) => {
          const targetAttr = node.dataset.target;
          const suffix = node.dataset.suffix ?? "";
          if (!targetAttr) return; // "0%" stays strictly static!
          const targetVal = Number(targetAttr);
          if (!Number.isFinite(targetVal)) return;

          const proxy = { val: 0 };
          gsap.to(proxy, {
            val: targetVal,
            duration: 1.4,
            ease: "power2.out",
            snap: { val: 1 },
            scrollTrigger: {
              trigger: node,
              start: "top 86%",
              once: true,
              refreshPriority: 30,
            },
            onUpdate: () => {
              node.textContent = `${Math.round(proxy.val)}${suffix}`;
            },
          });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-story-parallax-img]", { yPercent: 0, scale: 1 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="artisan-story"
      className="rekuya-grain-light scroll-mt-20 bg-[#FAF6EE] py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Portrait Frame with GPU Parallax */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                data-story-frame
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#241912]"
              >
                <div
                  data-story-parallax-img
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src={assetUrl("/images/craft-kunda-hands.png")}
                    alt="Master woman artisan in Atreyapuram delicately peeling a translucent paper-thin Jaya rice reku sheet from a wood-heated earthen kunda"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[rgba(35,23,16,0.12)] pt-3">
                <div>
                  <p className="font-mono-stamp text-[10px] tracking-[0.2em] text-[#8B1E24] uppercase">
                    16.8358° N, 81.7878° E • KONASEEMA DELTA
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B584A]">
                    Direct household partnership • Zero middlemen
                  </p>
                </div>
                <AtreyapuramSeal tone="dark" className="h-14 w-14 shrink-0" />
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative + Animated Counters */}
          <div className="lg:col-span-7">
            <p className="font-mono-stamp text-[11px] font-medium tracking-[0.22em] text-[#8B1E24] uppercase">
              ATREYAPURAM & RAJAHMUNDRY DIRECT
            </p>
            <h2 className="mt-3 font-serif-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#231710]">
              Centuries of Patience in Every Fold.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-[1.7] text-[#6B584A]">
              <p>
                Before dawn in the Godavari delta, women artisans stoke gentle
                wood fires beneath inverted earthen clay pots called{" "}
                <em className="font-serif-display text-lg text-[#231710] italic">
                  kundas
                </em>
                . Soaked{" "}
                <strong className="font-semibold text-[#231710]">
                  MTU-3626 Jaya rice
                </strong>
                —a uniquely starchy heirloom grain that no regular rice can
                replace—is stroked across the hot clay in a single breath-held
                sweep using folded cotton cloth.
              </p>
              <p>
                Five seconds later, the sheet turns glassy and translucent.
                Lifted unbroken by hand, brushed with warm clarified cow ghee,
                dusted with organic Konaseema bellam and roasted nuts, and
                folded tight—every roll carries an unbroken lineage of rural
                craftsmanship. REKUYA partners directly with veteran artisans in
                Atreyapuram &amp; Rajahmundry so batches fold fresh to order and
                leave within 24 hours.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[rgba(35,23,16,0.12)] pt-8 sm:gap-6">
              {ARTISAN_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-[4px] border border-[rgba(35,23,16,0.12)] bg-[#F3EBDC] p-5"
                >
                  <div className="grid font-serif-display text-[clamp(2.1rem,3.2vw,2.85rem)] font-semibold leading-none tracking-[-0.02em] text-[#231710] tabular-nums">
                    {/* Invisible width-reserving shadow ensures zero jitter during counter tween */}
                    <span
                      aria-hidden="true"
                      className="invisible col-start-1 row-start-1"
                    >
                      {stat.displayFinal}
                    </span>
                    <span
                      data-stat-counter={stat.numericTarget !== null ? "true" : undefined}
                      data-target={stat.numericTarget ?? undefined}
                      data-suffix={stat.suffix}
                      className="col-start-1 row-start-1"
                    >
                      {stat.displayFinal}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#231710]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B584A]">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

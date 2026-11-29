"use client";

import React, { useRef, useState } from "react";
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatInr } from "@/lib/format";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToSectionById } from "@/lib/scroll";

export function MobileStickyBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const { totalBoxesCount, subtotal, openCart } = useStore();
  const [shouldShow, setShouldShow] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(max-width: 767px)", () => {
        const heroEl = document.getElementById("hero");
        const craftEl = document.getElementById("craft-sequence");
        if (!heroEl) return;

        let pastHero = false;
        let inCraft = false;

        const syncVisibility = () => {
          setShouldShow(pastHero && !inCraft);
        };

        const heroTrig = ScrollTrigger.create({
          trigger: heroEl,
          start: "bottom 85%",
          end: "max",
          refreshPriority: 5,
          onEnter: () => {
            pastHero = true;
            syncVisibility();
          },
          onLeaveBack: () => {
            pastHero = false;
            syncVisibility();
          },
        });

        let craftTrig: ScrollTrigger | undefined;
        if (craftEl) {
          craftTrig = ScrollTrigger.create({
            trigger: craftEl,
            start: "top 65%",
            end: "bottom 25%",
            refreshPriority: 5,
            onEnter: () => {
              inCraft = true;
              syncVisibility();
            },
            onLeave: () => {
              inCraft = false;
              syncVisibility();
            },
            onEnterBack: () => {
              inCraft = true;
              syncVisibility();
            },
            onLeaveBack: () => {
              inCraft = false;
              syncVisibility();
            },
          });
        }

        return () => {
          heroTrig.kill();
          craftTrig?.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: barRef }
  );

  const jumpToFlavors = () => {
    scrollToSectionById("flavor-showcase", 76);
  };

  return (
    <div
      ref={barRef}
      data-mobile-sticky-bar
      aria-hidden={!shouldShow}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-[rgba(200,146,46,0.34)] bg-[#18120E]/96 px-4 py-3 text-[#FAF6EE] backdrop-blur-md transition-transform duration-300 md:hidden ${
        shouldShow ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono-stamp text-[10px] tracking-[0.18em] text-[#E3B65B] uppercase">
            {totalBoxesCount > 0 ? "YOUR SWEET BOX" : "ATREYAPURAM DIRECT"}
          </p>
          <p className="tabular-nums text-sm font-semibold text-[#FAF6EE]">
            {totalBoxesCount > 0
              ? `${totalBoxesCount} Box${totalBoxesCount > 1 ? "es" : ""} • ${formatInr(subtotal)}`
              : "Fresh from ₹329"}
          </p>
        </div>

        {totalBoxesCount > 0 ? (
          <button
            type="button"
            tabIndex={shouldShow ? 0 : -1}
            onClick={openCart}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#C8922E] px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#18120E]"
          >
            <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>View Box ({totalBoxesCount})</span>
          </button>
        ) : (
          <button
            type="button"
            tabIndex={shouldShow ? 0 : -1}
            onClick={jumpToFlavors}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] bg-[#C8922E] px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#18120E]"
          >
            <span>Shop Flavors</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" />
          </button>
        )}
      </div>
    </div>
  );
}

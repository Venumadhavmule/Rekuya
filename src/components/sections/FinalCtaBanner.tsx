"use client";

import React, { useRef } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToSectionById } from "@/lib/scroll";

export function FinalCtaBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const { openBulkModal } = useStore();

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const card = sectionRef.current?.querySelector<HTMLElement>(
          "[data-final-cta-card]"
        );
        if (!card) return;

        gsap.set(card, { scale: 0.96, y: 24, autoAlpha: 0 });
        gsap.to(card, {
          scale: 1,
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          ease: "silkEase",
          clearProps: "transform",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
            refreshPriority: 10,
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-final-cta-card]", { autoAlpha: 1, scale: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const scrollToFlavors = contextSafe(() => {
    scrollToSectionById("flavor-showcase", 80);
  });

  return (
    <section
      ref={sectionRef}
      className="rekuya-grain-dark border-t border-[rgba(250,246,238,0.12)] bg-[#18120E] pt-12 pb-8 text-[#FAF6EE] sm:pt-24 sm:pb-16"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div
          data-final-cta-card
          className="gsap-reveal-init rounded-[4px] border border-[rgba(200,146,46,0.36)] bg-[#241912] px-5 py-8 text-center sm:px-12 sm:py-16"
        >
          <p className="font-mono-stamp text-[10.5px] font-medium tracking-[0.2em] text-[#E3B65B] uppercase sm:text-[11px] sm:tracking-[0.24em]">
            SMALL-BATCH DISPATCH • ZERO PRESERVATIVES
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl font-serif-display text-[clamp(1.9rem,4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#FAF6EE] sm:mt-4">
            Craving the True Taste of Andhra?{" "}
            <em className="text-[#E3B65B] italic">Folded Today.</em>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-[1.6] text-[#C9BCAE] sm:mt-4 sm:text-base sm:leading-[1.7]">
            Hand-folded in Atreyapuram for family evenings, weddings, corporate
            Diwali hampers, and express worldwide dispatch.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={scrollToFlavors}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#C8922E] px-7 py-3.5 text-sm font-semibold tracking-[0.04em] text-[#18120E] transition-colors hover:bg-[#E3B65B] sm:w-auto"
            >
              <span>Order Your Fresh Box Now</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={() =>
                openBulkModal({ occasion: "Corporate Diwali / Event" })
              }
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[rgba(250,246,238,0.24)] bg-transparent px-7 py-3.5 text-sm font-medium tracking-[0.04em] text-[#FAF6EE] transition-colors hover:border-[#E3B65B] hover:text-[#E3B65B] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 stroke-[1.5]" />
              <span>Chat on WhatsApp for Bulk Orders</span>
            </button>
          </div>

          <p className="mt-5 font-mono-stamp text-[10px] tracking-[0.18em] text-[#C9BCAE]/80 uppercase">
            Made to order in Atreyapuram • Break-proof 3-layer box • 100% Pure
            Cow Ghee
          </p>
        </div>
      </div>
    </section>
  );
}

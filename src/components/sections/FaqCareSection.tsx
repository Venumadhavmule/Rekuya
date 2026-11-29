"use client";

import React, { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/reviews-and-faq";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function FaqCareSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const { contextSafe } = useGSAP({ scope: sectionRef });

  const animateFaqState = contextSafe(
    (nextId: string | null, root: HTMLElement | null) => {
      if (!root) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const itemNodes = gsap.utils.toArray<HTMLElement>("[data-faq-item]", root);

      itemNodes.forEach((node) => {
        const nodeId = node.dataset.faqId;
        const content = node.querySelector<HTMLElement>("[data-faq-content]");
        const chevron = node.querySelector<HTMLElement>("[data-faq-chevron]");
        if (!content || !chevron) return;

        const isOpening = nodeId === nextId;
        if (reduceMotion) {
          gsap.set(content, { autoAlpha: isOpening ? 1 : 0, y: 0 });
          gsap.set(chevron, { rotation: isOpening ? 180 : 0 });
        } else if (isOpening) {
          gsap.fromTo(
            content,
            { autoAlpha: 0, y: -6 },
            { autoAlpha: 1, y: 0, duration: 0.34, ease: "silkEase", overwrite: "auto" }
          );
          gsap.to(chevron, {
            rotation: 180,
            duration: 0.3,
            ease: "power2.inOut",
            overwrite: "auto",
          });
        } else {
          gsap.to(content, {
            autoAlpha: 0,
            y: -4,
            duration: 0.2,
            ease: "power2.in",
            overwrite: "auto",
          });
          gsap.to(chevron, {
            rotation: 0,
            duration: 0.28,
            ease: "power2.inOut",
            overwrite: "auto",
          });
        }
      });

      if (reduceMotion) {
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    }
  );

  const toggleItem = (id: string) => {
    const nextId = openId === id ? null : id;
    animateFaqState(nextId, sectionRef.current);
    setOpenId(nextId);
  };

  return (
    <section
      ref={sectionRef}
      id="faq-care"
      className="rekuya-grain-light scroll-mt-20 bg-[#FAF6EE] py-12 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1040px] px-4 sm:px-8 lg:px-12">
        <div className="mb-6 max-w-2xl sm:mb-10">
          <p className="font-mono-stamp text-[10.5px] font-medium tracking-[0.2em] text-[#8B1E24] uppercase sm:text-[11px] sm:tracking-[0.22em]">
            CARE, PURITY &amp; DISPATCH
          </p>
          <h2 className="mt-2 font-serif-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#231710]">
            Questions Answered Before You Unbox.
          </h2>
        </div>

        <div className="divide-y divide-[rgba(35,23,16,0.14)] border-y border-[rgba(35,23,16,0.14)]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                data-faq-item
                data-faq-id={item.id}
                className="py-0.5 sm:py-1"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors hover:text-[#8B1E24] sm:py-5"
                  >
                    <div className="flex flex-col gap-0.5 sm:gap-1">
                      <span className="font-mono-stamp text-[9.5px] tracking-[0.18em] text-[#6B584A] uppercase sm:text-[10px] sm:tracking-[0.2em]">
                        {item.tag}
                      </span>
                      <span className="font-serif-display text-[1.12rem] leading-snug font-medium text-[#231710] sm:text-2xl">
                        {item.question}
                      </span>
                    </div>
                    <span
                      data-faq-chevron
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#F3EBDC] text-[#231710]"
                    >
                      <ChevronDown className="h-4 w-4 stroke-[1.5]" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  data-faq-panel
                  data-open={isOpen ? "true" : "false"}
                  className="faq-grid-panel"
                  onTransitionEnd={(e) => {
                    if (
                      e.target === e.currentTarget &&
                      e.propertyName === "grid-template-rows"
                    ) {
                      ScrollTrigger.refresh();
                    }
                  }}
                >
                  <div className="overflow-hidden">
                    <div
                      data-faq-content
                      className="pb-4 pr-4 text-xs leading-[1.65] text-[#6B584A] sm:pb-5 sm:pr-10 sm:text-[15px] sm:leading-[1.7]"
                      style={{
                        opacity: isOpen ? 1 : 0,
                        visibility: isOpen ? "visible" : "hidden",
                      }}
                    >
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

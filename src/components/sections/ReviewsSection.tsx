"use client";

import React, { useRef } from "react";
import { Star, CheckCircle2 } from "lucide-react";
import { REVIEWS } from "@/data/reviews-and-faq";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-review-card]",
          sectionRef.current
        );
        if (cards.length === 0) return;

        gsap.set(cards, { y: 24, autoAlpha: 0 });

        const triggers = ScrollTrigger.batch(cards, {
          start: "top 86%",
          once: true,
          interval: 0.08,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
            });
          },
        });

        triggers.forEach((t) => {
          t.vars.refreshPriority = 20;
        });

        return () => {
          triggers.forEach((t) => t.kill());
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-review-card]", { autoAlpha: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="verified-reviews"
      className="rekuya-grain-light scroll-mt-20 border-y border-[rgba(35,23,16,0.12)] bg-[#F3EBDC] py-12 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[rgba(35,23,16,0.12)] pb-6 sm:mb-10 sm:gap-6 sm:pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-stamp text-[10.5px] font-medium tracking-[0.2em] text-[#8B1E24] uppercase sm:text-[11px] sm:tracking-[0.22em]">
              VERIFIED TASTING LEDGER
            </p>
            <h2 className="mt-2 font-serif-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#231710]">
              Delivered Intact Across India &amp; Beyond.
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 self-start rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#FAF6EE] px-3.5 py-2.5 sm:gap-4 sm:px-4 sm:py-3 md:self-auto">
            <div className="flex items-center gap-0.5 text-[#C8922E]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-[#C8922E] text-[#C8922E] sm:h-4 sm:w-4"
                />
              ))}
            </div>
            <div>
              <p className="tabular-nums text-xs font-bold text-[#231710] sm:text-sm">
                4.9 / 5.0 Verified Rating
              </p>
              <p className="font-mono-stamp text-[9.5px] tracking-[0.14em] text-[#6B584A] uppercase sm:text-[10px] sm:tracking-[0.16em]">
                Bengaluru • Hyderabad • Mumbai • Dallas
              </p>
            </div>
          </div>
        </div>

        <p className="mb-3 font-mono-stamp text-[10px] tracking-[0.18em] text-[#6B584A] uppercase md:hidden">
          Swipe to read reviews →
        </p>

        {/* 3-Column Editorial Ledger on Desktop, Smooth Snap Carousel on Mobile */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:gap-5 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              data-review-card
              className="gsap-reveal-init flex min-w-[85vw] snap-center flex-col justify-between rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#FAF6EE] p-4 sm:min-w-[60vw] sm:p-6 md:min-w-0"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[rgba(35,23,16,0.08)] pb-3 sm:pb-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[rgba(35,23,16,0.16)] bg-[#F3EBDC] font-serif-display text-sm font-semibold text-[#231710] sm:h-10 sm:w-10 sm:text-base">
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#231710]">
                        {review.author}{" "}
                        <span className="font-normal text-[#6B584A]">
                          • {review.city}
                        </span>
                      </p>
                      <p className="font-mono-stamp text-[9.5px] tracking-[0.14em] text-[#6B584A] uppercase sm:text-[10px] sm:tracking-[0.16em]">
                        {review.personaTag}
                      </p>
                    </div>
                  </div>
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 stroke-[1.5] text-[#0F4C5C]"
                    aria-label="Verified Buyer"
                  />
                </div>

                <blockquote className="mt-3.5 font-serif-display text-[1.12rem] leading-[1.45] text-[#231710] sm:mt-5 sm:text-[1.28rem] sm:leading-[1.5]">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[rgba(35,23,16,0.08)] pt-3 sm:mt-6 sm:pt-3.5">
                <span className="text-xs font-medium text-[#8B1E24]">
                  {review.orderedItem}
                </span>
                <span className="tabular-nums font-mono-stamp text-[10px] text-[#6B584A]">
                  5.0 ★
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

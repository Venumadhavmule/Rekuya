"use client";

import React, { useRef } from "react";
import { Award, Droplets, Leaf, ShieldCheck } from "lucide-react";
import { TRUST_PILLARS, type TrustPillar } from "@/data/trust-and-packaging";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

function PillarIcon({ name }: { name: TrustPillar["iconName"] }) {
  const cls = "h-5 w-5 stroke-[1.5] text-[#8B1E24]";
  switch (name) {
    case "award":
      return <Award className={cls} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={cls} aria-hidden="true" />;
    case "leaf":
      return <Leaf className={cls} aria-hidden="true" />;
    case "shieldCheck":
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function TrustBarSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(
          "[data-trust-item]",
          sectionRef.current
        );
        if (items.length === 0) return;

        gsap.set(items, { y: 24, autoAlpha: 0 });

        const triggers = ScrollTrigger.batch(items, {
          start: "top 86%",
          once: true,
          interval: 0.08,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
            });
          },
        });

        triggers.forEach((t) => {
          t.vars.refreshPriority = 70;
        });

        return () => {
          triggers.forEach((t) => t.kill());
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-trust-item]", { autoAlpha: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Purity and Origin Guarantees"
      className="rekuya-grain-light border-y border-[rgba(35,23,16,0.12)] bg-[#FAF6EE] py-8 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[rgba(35,23,16,0.12)]">
          {TRUST_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.id}
              data-trust-item
              className={`gsap-reveal-init flex flex-col gap-2 p-3.5 sm:gap-3 sm:p-5 lg:px-6 lg:py-2 ${
                idx === 0 ? "lg:pl-0" : ""
              } ${idx === TRUST_PILLARS.length - 1 ? "lg:pr-0" : ""} ${
                idx >= 2 ? "border-t border-[rgba(35,23,16,0.12)] lg:border-t-0" : ""
              } ${idx % 2 === 1 ? "border-l border-[rgba(35,23,16,0.12)] lg:border-l" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[rgba(35,23,16,0.12)] bg-[#F3EBDC] sm:h-9 sm:w-9">
                  <PillarIcon name={pillar.iconName} />
                </span>
                <span className="font-mono-stamp text-[10px] tracking-[0.2em] text-[#6B584A]">
                  0{idx + 1}
                </span>
              </div>
              <p className="font-mono-stamp text-[9px] font-medium tracking-[0.16em] text-[#8B1E24] uppercase sm:text-[10px] sm:tracking-[0.22em]">
                {pillar.eyebrow}
              </p>
              <h2 className="font-serif-display text-lg font-medium leading-tight tracking-[-0.015em] text-[#231710] sm:text-2xl">
                {pillar.title}
              </h2>
              <p className="text-xs leading-[1.5] text-[#6B584A] sm:text-sm sm:leading-[1.6]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

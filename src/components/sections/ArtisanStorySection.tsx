"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { assetUrl } from "@/lib/assets";
import { gsap, useGSAP } from "@/lib/gsap";

export function ArtisanStorySection() {
  const frameRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(photoRef.current, { yPercent: -4, scale: 1.12 }, {
        yPercent: 4,
        scale: 1.12,
        ease: "none",
        scrollTrigger: { trigger: frameRef.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    return () => media.revert();
  }, { scope: frameRef });

  return (
    <section id="artisan-story" className="scroll-mt-20 border-y border-[#231710]/14 bg-[#FAF6EE] px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[0.85fr_1fr] lg:items-center lg:gap-24">
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.17em] text-[#8B1E24] uppercase">The Rekuya story</p>
          <h2 className="font-serif-display text-[clamp(2.8rem,5.25vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.04em]">
            From the kitchens<br className="hidden sm:block" /> of the Godavari.
          </h2>
          <p className="mt-4 max-w-[45ch] leading-relaxed text-[#6B584A]">
            In Atreyapuram, a cloth, a clay pot and a practiced hand turn rice batter into sheets thin enough to see through.
            The flavor comes from what’s folded inside.
          </p>
          <p className="mt-3 max-w-[45ch] leading-relaxed text-[#6B584A]">
            Rekuya is a home-grown business in the making. We’re starting with conversations with pootharekulu makers around
            Atreyapuram and Rajahmundry, with the goal of bringing their craft to more tables.
          </p>
          <a href="#craft-sequence" className="mt-4 inline-flex min-h-11 items-center gap-1.5 border-b border-current text-sm font-bold text-[#123E43] hover:text-[#8B1E24]">
            See how a reku is lifted <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <figure ref={frameRef} className="relative aspect-[4/3] overflow-hidden border border-[#231710]/20 bg-[#392721] lg:aspect-[5/4]">
          <div ref={photoRef} className="relative h-full w-full">
            <Image
              src={assetUrl("/images/landing/sheet-peel.webp")}
              alt="Hands peeling a translucent rice sheet from a warm earthen kunda"
              fill
              sizes="(max-width: 1023px) 94vw, 48vw"
              className="object-cover object-[center_58%]"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}

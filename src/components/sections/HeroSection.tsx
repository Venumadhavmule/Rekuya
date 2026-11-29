"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { assetUrl } from "@/lib/assets";
import { AtreyapuramSeal } from "@/components/brand/RekuyaIdentity";
import {
  gsap,
  refreshScrollTriggerOnFontsReady,
  ScrollTrigger,
  SILK_EASE,
  SplitText,
  useGSAP,
} from "@/lib/gsap";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const magneticBtnRef = useRef<HTMLButtonElement>(null);
  const magneticSurfaceRef = useRef<HTMLSpanElement>(null);
  const magneticLabelRef = useRef<HTMLSpanElement>(null);

  const { contextSafe } = useGSAP(
    (_ctx, safe) => {
      const cancelFontsRefresh = refreshScrollTriggerOnFontsReady();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [
            "[data-hero-split]",
            "[data-hero-eyebrow]",
            "[data-hero-sub]",
            "[data-hero-cta-group]",
            "[data-hero-trust]",
            "[data-hero-platter]",
            "[data-hero-float-tag]",
          ],
          { autoAlpha: 1, clearProps: "transform" }
        );
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let splitInstance: SplitText | undefined;
        if (headlineRef.current) {
          splitInstance = SplitText.create(headlineRef.current, {
            type: "lines",
            mask: "lines",
            linesClass: "hero-line",
            autoSplit: true,
            aria: "auto",
            onSplit(self) {
              gsap.set(headlineRef.current, { autoAlpha: 1 });
              return gsap.from(self.lines, {
                yPercent: 110,
                autoAlpha: 0,
                duration: 0.95,
                stagger: 0.08,
                ease: "power4.out",
              });
            },
          });
        }

        const heroTl = gsap.timeline({
          defaults: { ease: SILK_EASE },
        });

        heroTl
          .fromTo(
            "[data-hero-eyebrow]",
            { y: 16, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.6, clearProps: "transform" },
            0.05
          )
          .fromTo(
            "[data-hero-platter]",
            { scale: 0.94, y: 24, autoAlpha: 0 },
            {
              scale: 1,
              y: 0,
              autoAlpha: 1,
              duration: 1.0,
              clearProps: "transform",
            },
            0.15
          )
          .fromTo(
            "[data-hero-sub]",
            { y: 22, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7, clearProps: "transform" },
            0.32
          )
          .fromTo(
            "[data-hero-cta-group]",
            { y: 20, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.65, clearProps: "transform" },
            0.45
          )
          .fromTo(
            "[data-hero-float-tag]",
            { y: 16, scale: 0.96, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.12,
              clearProps: "transform",
            },
            0.52
          )
          .fromTo(
            "[data-hero-trust]",
            { y: 14, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.55, clearProps: "transform" },
            0.58
          );

        gsap.to("[data-hero-platter-parallax]", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            refreshPriority: 90,
          },
        });

        gsap.to("[data-hero-float-parallax]", {
          y: -32,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            refreshPriority: 90,
          },
        });

        return () => {
          splitInstance?.revert();
        };
      });

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const btn = magneticBtnRef.current;
          const surface = magneticSurfaceRef.current;
          const label = magneticLabelRef.current;
          if (!btn || !surface || !label) return;

          const surfaceXTo = gsap.quickTo(surface, "x", {
            duration: 0.45,
            ease: "power3.out",
          });
          const surfaceYTo = gsap.quickTo(surface, "y", {
            duration: 0.45,
            ease: "power3.out",
          });
          const labelXTo = gsap.quickTo(label, "x", {
            duration: 0.45,
            ease: "power3.out",
          });
          const labelYTo = gsap.quickTo(label, "y", {
            duration: 0.45,
            ease: "power3.out",
          });

          const clampOuter = gsap.utils.clamp(-10, 10);
          const clampInner = gsap.utils.clamp(-4, 4);
          let cachedRect: DOMRect | null = null;

          const onPointerEnter = safe
            ? safe(() => {
                cachedRect = btn.getBoundingClientRect();
              })
            : () => {
                cachedRect = btn.getBoundingClientRect();
              };

          const onPointerMove = safe
            ? safe((e: PointerEvent) => {
                const rect = cachedRect ?? btn.getBoundingClientRect();
                const dx = e.clientX - (rect.left + rect.width / 2);
                const dy = e.clientY - (rect.top + rect.height / 2);
                surfaceXTo(clampOuter(dx * 0.28));
                surfaceYTo(clampOuter(dy * 0.28));
                labelXTo(clampInner(dx * 0.12));
                labelYTo(clampInner(dy * 0.12));
              })
            : (e: PointerEvent) => {
                const rect = cachedRect ?? btn.getBoundingClientRect();
                const dx = e.clientX - (rect.left + rect.width / 2);
                const dy = e.clientY - (rect.top + rect.height / 2);
                surfaceXTo(clampOuter(dx * 0.28));
                surfaceYTo(clampOuter(dy * 0.28));
                labelXTo(clampInner(dx * 0.12));
                labelYTo(clampInner(dy * 0.12));
              };

          const onPointerLeave = safe
            ? safe(() => {
                cachedRect = null;
                surfaceXTo(0);
                surfaceYTo(0);
                labelXTo(0);
                labelYTo(0);
              })
            : () => {
                cachedRect = null;
                surfaceXTo(0);
                surfaceYTo(0);
                labelXTo(0);
                labelYTo(0);
              };

          btn.addEventListener("pointerenter", onPointerEnter);
          btn.addEventListener("pointermove", onPointerMove);
          btn.addEventListener("pointerleave", onPointerLeave);

          return () => {
            btn.removeEventListener("pointerenter", onPointerEnter);
            btn.removeEventListener("pointermove", onPointerMove);
            btn.removeEventListener("pointerleave", onPointerLeave);
            gsap.set([surface, label], { clearProps: "transform" });
          };
        }
      );

      return () => {
        cancelFontsRefresh();
        mm.revert();
      };
    },
    { scope: heroRef }
  );

  const handleScrollToSection = contextSafe(
    (sectionId: string, offsetY: number) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        const top =
          target.getBoundingClientRect().top + window.scrollY - offsetY;
        window.scrollTo({ top, behavior: "auto" });
        return;
      }

      gsap.to(window, {
        duration: 1.0,
        ease: SILK_EASE,
        scrollTo: { y: target, offsetY, autoKill: true },
      });
    }
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      data-hero-section
      aria-label="REKUYA — House of Atreyapuram Heritage Showcase"
      className="rekuya-grain-dark relative min-h-[100svh] overflow-hidden bg-[#18120E] pt-20 pb-8 text-[#FAF6EE] sm:pt-24 sm:pb-16 lg:flex lg:items-center lg:pb-20"
    >
      {/* Ambient heated-kunda warm radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 56% at 76% 42%, rgba(200, 146, 46, 0.14) 0%, rgba(139, 30, 36, 0.08) 42%, rgba(24, 18, 14, 0) 78%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (~55%): Editorial Typography & Conversion Stack */}
          <div className="lg:col-span-7">
            <div
              data-hero-eyebrow
              className="gsap-reveal-init inline-flex items-center gap-2 rounded-[4px] border border-[rgba(200,146,46,0.34)] bg-[#241912]/80 px-3 py-1 sm:gap-2.5 sm:px-3.5 sm:py-1.5"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#E3B65B] motion-safe:animate-pulse sm:h-2 sm:w-2"
              />
              <span className="font-mono-stamp text-[9.5px] font-medium tracking-[0.14em] text-[#E3B65B] uppercase sm:text-[11px] sm:tracking-[0.2em]">
                GI-TAGGED CRAFT • ATREYAPURAM, AP
              </span>
            </div>

            <h1
              ref={headlineRef}
              data-hero-split
              className="gsap-reveal-init font-serif-display mt-3.5 pb-[0.12em] text-[clamp(2.15rem,5.2vw,5.15rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#FAF6EE] sm:mt-5 sm:leading-[1.09]"
            >
              The Melt-in-Your-Mouth Heritage of Atreyapuram,{" "}
              <span className="font-normal italic text-[#E3B65B]">
                Delivered Fresh.
              </span>
            </h1>

            <p
              data-hero-sub
              className="gsap-reveal-init mt-2.5 max-w-[54ch] text-[14px] leading-[1.55] text-[#C9BCAE] sm:mt-5 sm:text-[17px] sm:leading-[1.65]"
            >
              Handcrafted paper-thin Jaya rice sheets folded by hand with 100%
              pure cow ghee, organic jaggery, and roasted dry fruits. Zero
              preservatives.
            </p>

            {/* Primary & Secondary Conversion CTAs (Side-by-side compact above fold on mobile) */}
            <div
              data-hero-cta-group
              className="gsap-reveal-init mt-4 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
            >
              <button
                ref={magneticBtnRef}
                data-magnetic-cta
                type="button"
                onClick={() => handleScrollToSection("flavor-showcase", 80)}
                className="group relative inline-flex cursor-pointer items-center justify-center rounded-[4px] p-0.5 focus-visible:outline-offset-4"
              >
                <span
                  ref={magneticSurfaceRef}
                  data-magnetic-surface
                  className="relative inline-flex min-h-[44px] w-full items-center justify-center overflow-hidden rounded-[4px] bg-[#C8922E] px-3 py-2.5 text-[13px] font-semibold tracking-[0.02em] text-[#18120E] transition-colors duration-200 group-hover:bg-[#E3B65B] sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm sm:tracking-[0.04em]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]"
                  />
                  <span
                    ref={magneticLabelRef}
                    data-magnetic-label
                    className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2.5"
                  >
                    <span>Shop Fresh Boxes</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleScrollToSection("craft-sequence", 0)}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[4px] border border-[rgba(250,246,238,0.24)] bg-[#FAF6EE]/[0.04] px-3 py-2.5 text-[13px] font-medium tracking-[0.02em] text-[#FAF6EE] transition-colors hover:border-[#E3B65B] hover:bg-[#FAF6EE]/[0.08] hover:text-[#E3B65B] sm:gap-2.5 sm:px-5 sm:py-3.5 sm:text-sm sm:tracking-[0.03em]"
              >
                <span>How It&apos;s Folded</span>
                <ArrowDown className="h-3.5 w-3.5 shrink-0 stroke-[1.5] sm:h-4 sm:w-4" />
              </button>
            </div>

            <div
              data-hero-trust
              className="gsap-reveal-init mt-3.5 hidden flex-wrap items-center gap-x-4 gap-y-2 border-t border-[rgba(250,246,238,0.12)] pt-3.5 text-xs text-[#C9BCAE] sm:mt-6 sm:flex sm:pt-4"
            >
              <span>
                Dispatched within 24 hrs • Break-proof 3-layer box • Pan-India
                &amp; Worldwide Shipping
              </span>
              <span className="font-mono-stamp text-[10px] tracking-[0.18em] text-[#E3B65B]/85 uppercase">
                {BRAND_CONFIG.originCoordinates}
              </span>
            </div>
          </div>

          {/* Right Column (~45%): Brass Platter Hero Stage */}
          <div className="lg:col-span-5">
            <div data-hero-platter-parallax className="relative">
              <div
                data-hero-platter
                className="gsap-reveal-init relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.34)] bg-[#241912] sm:aspect-[4/3]"
              >
                <Image
                  src={assetUrl("/images/hero-platter.png")}
                  alt="Artisanal golden Atreyapuram Pootharekulu folded with roasted pistachios and pure cow ghee served on an heirloom antique brass platter"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover"
                  onLoad={() => ScrollTrigger.refresh()}
                />

                {/* Soft atmospheric vignette integrating platter into #18120E canvas */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#18120E]/80 via-[#18120E]/10 to-[#18120E]/45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[rgba(250,246,238,0.08)]"
                />

                {/* Corner Heritage Seal Stamp */}
                <div className="pointer-events-none absolute top-3.5 right-3.5 rounded-full bg-[#18120E]/65 p-1 backdrop-blur-sm sm:top-4 sm:right-4">
                  <AtreyapuramSeal
                    tone="gold"
                    className="h-14 w-14 sm:h-16 sm:w-16"
                  />
                </div>

                {/* Subtle Bottom Platter Caption */}
                <div className="pointer-events-none absolute bottom-3 left-3.5 sm:bottom-4 sm:left-4">
                  <p className="font-mono-stamp text-[10px] tracking-[0.2em] text-[#E3B65B] uppercase">
                    FRESH FROM ₹329 • 12 FLAVORS
                  </p>
                </div>
              </div>

              {/* Dual Glassmorphic Micro-Tags (side-by-side compact on 390px, floating parallax on sm+) */}
              <div
                data-hero-float-parallax
                className="mt-2.5 grid grid-cols-2 gap-2 sm:pointer-events-none sm:absolute sm:inset-x-4 sm:-bottom-5 sm:mt-0 sm:gap-3"
              >
                <div
                  data-hero-float-tag
                  className="gsap-reveal-init pointer-events-auto flex items-center gap-2 rounded-[4px] border border-[rgba(200,146,46,0.34)] bg-[#18120E]/88 px-2.5 py-2 backdrop-blur-md sm:gap-2.5 sm:px-3.5 sm:py-2.5"
                >
                  <Sparkles
                    className="h-3.5 w-3.5 shrink-0 stroke-[1.5] text-[#E3B65B] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-[#FAF6EE] sm:text-xs">
                      100% Pure Cow Ghee
                    </p>
                    <p className="font-mono-stamp truncate text-[8.5px] tracking-[0.08em] text-[#C9BCAE] uppercase sm:text-[9px] sm:tracking-[0.12em]">
                      0% Vanaspati • 0% Palm
                    </p>
                  </div>
                </div>

                <div
                  data-hero-float-tag
                  className="gsap-reveal-init pointer-events-auto flex items-center gap-2 rounded-[4px] border border-[rgba(250,246,238,0.16)] bg-[#18120E]/88 px-2.5 py-2 backdrop-blur-md sm:gap-2.5 sm:px-3.5 sm:py-2.5"
                >
                  <ShieldCheck
                    className="h-3.5 w-3.5 shrink-0 stroke-[1.5] text-[#E3B65B] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-[#FAF6EE] sm:text-xs">
                      Zero Breakage
                    </p>
                    <p className="font-mono-stamp truncate text-[8.5px] tracking-[0.08em] text-[#C9BCAE] uppercase sm:text-[9px] sm:tracking-[0.14em]">
                      3-Layer Cavity Shield
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { HEADER_NAV_ITEMS } from "@/config/navigation";
import { useStore } from "@/context/StoreContext";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { RekuyaWordmark } from "@/components/brand/RekuyaIdentity";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalBoxesCount, openCart } = useStore();
  const previousCount = useRef(totalBoxesCount);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 40,
      end: "max",
      onEnter: () => setIsScrolled(true),
      onLeaveBack: () => setIsScrolled(false),
      onRefresh: (trigger) => setIsScrolled(trigger.scroll() > 40),
    });
  }, { scope: headerRef });

  useEffect(() => {
    const added = totalBoxesCount > previousCount.current;
    previousCount.current = totalBoxesCount;
    if (!added || !badgeRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(badgeRef.current, { scale: 1.15 }, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out",
      clearProps: "transform",
    });
    return () => { tween.revert(); };
  }, [totalBoxesCount]);

  const cartClass = isScrolled
    ? "bg-[#391215] text-[#FFF3DD] hover:bg-[#642528]"
    : "bg-[#EFC77C] text-[#29110E] hover:bg-[#FFE1A1]";

  return (
    <header
      ref={headerRef}
      className={"fixed inset-x-0 top-0 z-40 h-16 border-b transition-colors motion-reduce:transition-none sm:h-20 " + (
        isScrolled
          ? "border-[#231710]/15 bg-[#FAF6EE]/95 text-[#231710] backdrop-blur-md"
          : "border-[#FFF3DD]/17 bg-[#21100F]/62 text-[#FFF3DD]"
      )}
    >
      <div className="mx-auto flex h-full w-[calc(100%-2.5rem)] max-w-7xl items-center justify-between gap-2 sm:w-[calc(100%-4rem)]">
        <a href="#hero" className="flex min-h-11 items-center" aria-label="Rekuya home">
          <RekuyaWordmark compact tone={isScrolled ? "dark" : "light"} />
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {HEADER_NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={openCart}
          aria-label={"Open box, " + totalBoxesCount + (totalBoxesCount === 1 ? " item" : " items")}
          className={"inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 px-3.5 text-xs font-bold transition-colors " + cartClass}
        >
          <ShoppingBag size={16} strokeWidth={1.6} aria-hidden="true" />
          <span>Box</span>
          <span ref={badgeRef} aria-hidden="true" className="min-w-5 border border-current px-0.5 text-center text-[0.66rem] tabular-nums">
            {totalBoxesCount}
          </span>
        </button>
      </div>
    </header>
  );
}

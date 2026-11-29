"use client";

import React, { useEffect, useRef, useState } from "react";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { HEADER_NAV_ITEMS } from "@/config/navigation";
import { useStore } from "@/context/StoreContext";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToSectionById } from "@/lib/scroll";
import { RekuyaWordmark } from "@/components/brand/RekuyaIdentity";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalBoxesCount, openCart, openBulkModal } = useStore();
  const prevCountRef = useRef<number>(totalBoxesCount);

  useGSAP(
    () => {
      const st = ScrollTrigger.create({
        start: 40,
        end: "max",
        refreshPriority: 100,
        onEnter: () => setIsScrolled(true),
        onLeaveBack: () => setIsScrolled(false),
      });

      return () => {
        st.kill();
      };
    },
    { scope: headerRef }
  );

  // Subtle badge pop when item count changes
  useEffect(() => {
    if (totalBoxesCount > prevCountRef.current && badgeRef.current) {
      gsap.fromTo(
        badgeRef.current,
        { scale: 1 },
        {
          scale: 1.24,
          duration: 0.16,
          ease: "power2.out",
          yoyo: true,
          repeat: 1,
          clearProps: "transform",
        }
      );
    }
    prevCountRef.current = totalBoxesCount;
  }, [totalBoxesCount]);

  const scrollToSection = (sectionId: string) => {
    scrollToSectionById(sectionId, sectionId === "craft-sequence" ? 0 : 80);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 h-16 sm:h-20 transition-colors duration-300 ${
        isScrolled
          ? "border-b border-[rgba(35,23,16,0.12)] bg-[#FAF6EE]/92 text-[#231710] backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#18120E]/85 to-transparent text-[#FAF6EE]"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
          className="rounded-[4px] py-1 transition-opacity hover:opacity-85"
          aria-label="REKUYA — House of Atreyapuram Home"
        >
          <RekuyaWordmark
            compact
            tone={isScrolled ? "dark" : "light"}
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {HEADER_NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollToSection(item.sectionId)}
              className={`cursor-pointer text-[13px] font-medium tracking-[0.06em] transition-colors ${
                isScrolled
                  ? "text-[#231710]/85 hover:text-[#8B1E24]"
                  : "text-[#FAF6EE]/85 hover:text-[#E3B65B]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() =>
              openBulkModal({ occasion: "Wedding Return Gifts" })
            }
            className={`hidden cursor-pointer items-center gap-2 rounded-[4px] border px-3.5 py-2 text-xs font-medium tracking-[0.04em] transition-colors sm:inline-flex ${
              isScrolled
                ? "border-[rgba(35,23,16,0.2)] bg-[#F3EBDC] text-[#231710] hover:border-[#C8922E] hover:bg-[#EAE0CE]"
                : "border-[rgba(250,246,238,0.24)] bg-[#FAF6EE]/8 text-[#FAF6EE] hover:border-[#E3B65B] hover:bg-[#FAF6EE]/14"
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>WhatsApp Bulk</span>
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open Sweet Box Cart (${totalBoxesCount} items)`}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-[4px] px-3.5 py-2 text-xs font-semibold tracking-[0.04em] transition-colors ${
              isScrolled
                ? "bg-[#231710] text-[#FAF6EE] hover:bg-[#8B1E24]"
                : "bg-[#C8922E] text-[#18120E] hover:bg-[#E3B65B]"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Box</span>
            <span
              ref={badgeRef}
              className={`tabular-nums inline-flex min-w-5 items-center justify-center rounded-[2px] px-1 py-0.5 font-mono-stamp text-[11px] font-medium ${
                isScrolled
                  ? "bg-[#C8922E] text-[#18120E]"
                  : "bg-[#18120E] text-[#FAF6EE]"
              }`}
            >
              {totalBoxesCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

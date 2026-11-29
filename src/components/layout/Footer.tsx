"use client";

import React from "react";
import { Globe2, ShieldCheck, Mail, AtSign, MapPin } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { HEADER_NAV_ITEMS } from "@/config/navigation";
import { useStore } from "@/context/StoreContext";
import { scrollToSectionById } from "@/lib/scroll";
import { AtreyapuramSeal, RekuyaWordmark } from "@/components/brand/RekuyaIdentity";

export function Footer() {
  const { openBulkModal, openCart } = useStore();

  const handleNav = (sectionId: string) => {
    scrollToSectionById(sectionId, sectionId === "craft-sequence" ? 0 : 80);
  };

  return (
    <footer className="rekuya-grain-dark border-t border-[rgba(250,246,238,0.1)] bg-[#18120E] pb-24 text-[#FAF6EE] md:pb-12">
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pt-10 sm:px-8 sm:pt-12 lg:px-12">
        <div className="grid grid-cols-1 gap-8 border-b border-[rgba(250,246,238,0.12)] pb-8 sm:gap-10 sm:pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <RekuyaWordmark tone="gold" className="h-11 w-auto sm:h-12" />
            <p className="mt-3 max-w-sm text-sm leading-[1.6] text-[#C9BCAE] sm:mt-4 sm:leading-[1.65]">
              {BRAND_CONFIG.tagline}. GI-tagged Atreyapuram Pootharekulu folded fresh with Jaya rice, pure cow ghee, and organic bellam.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5 text-xs text-[#C9BCAE] sm:mt-5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[rgba(250,246,238,0.14)] px-2.5 py-1">
                <ShieldCheck className="h-3.5 w-3.5 stroke-[1.5] text-[#E3B65B]" />
                Zero-Crumble Shield
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[rgba(250,246,238,0.14)] px-2.5 py-1">
                <Globe2 className="h-3.5 w-3.5 stroke-[1.5] text-[#E3B65B]" />
                Pan-India &amp; 2kg+ Global Export
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-stamp text-[10px] tracking-[0.22em] text-[#E3B65B] uppercase">
              NAVIGATE
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-[#C9BCAE] sm:mt-4 md:grid-cols-1 md:gap-y-1.5">
              {HEADER_NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.sectionId)}
                    className="inline-flex min-h-[38px] cursor-pointer items-center py-1 transition-colors hover:text-[#FAF6EE]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openCart}
                  className="inline-flex min-h-[38px] cursor-pointer items-center py-1 transition-colors hover:text-[#FAF6EE]"
                >
                  Your Sweet Box Cart
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-stamp text-[10px] tracking-[0.22em] text-[#E3B65B] uppercase">
              DISPATCH ORIGIN &amp; CONCIERGE
            </p>
            <div className="mt-3 space-y-2.5 text-sm text-[#C9BCAE] sm:mt-4 sm:space-y-3">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#E3B65B]" />
                <span>
                  {BRAND_CONFIG.dispatchOrigin}
                  <br />
                  <span className="font-mono-stamp text-[11px] text-[#C9BCAE]/75">
                    {BRAND_CONFIG.originCoordinates}
                  </span>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 stroke-[1.5] text-[#E3B65B]" />
                <a
                  href={`mailto:${BRAND_CONFIG.supportEmail}`}
                  className="inline-flex min-h-[36px] items-center hover:text-[#FAF6EE]"
                >
                  {BRAND_CONFIG.supportEmail}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <AtSign className="h-4 w-4 shrink-0 stroke-[1.5] text-[#E3B65B]" />
                <span>{BRAND_CONFIG.instagramHandle}</span>
              </p>
              <button
                type="button"
                onClick={() =>
                  openBulkModal({ occasion: "International Export" })
                }
                className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center rounded-[4px] border border-[rgba(200,146,46,0.4)] px-4 py-2 text-xs font-medium text-[#E3B65B] transition-colors hover:bg-[#C8922E] hover:text-[#18120E]"
              >
                Open Bulk / Export Concierge ({BRAND_CONFIG.whatsappDisplay})
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-[#C9BCAE]/75 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2026 REKUYA — House of Atreyapuram</span>
            <span className="font-mono-stamp text-[10px] tracking-[0.16em] uppercase">
              FSSAI Lic. No.: [{BRAND_CONFIG.fssaiNotice}]
            </span>
          </div>
          <AtreyapuramSeal tone="gold" className="h-12 w-12" />
        </div>
      </div>
    </footer>
  );
}

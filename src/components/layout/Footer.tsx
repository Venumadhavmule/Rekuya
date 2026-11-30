"use client";

import { ArrowUpRight } from "lucide-react";
import { HEADER_NAV_ITEMS } from "@/config/navigation";
import { useStore } from "@/context/StoreContext";
import { RekuyaWordmark } from "@/components/brand/RekuyaIdentity";

export function Footer() {
  const { openBulkModal } = useStore();

  return (
    <footer className="border-t border-[#FFF3DD]/15 bg-[#221713] px-5 pb-24 pt-8 text-[#FFF3DD] sm:px-8 md:pb-10 lg:pt-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 border-b border-[#FFF3DD]/20 pb-6 sm:grid-cols-2 lg:grid-cols-[1fr_1.2fr_auto] lg:items-start">
          <a href="#hero" aria-label="Rekuya home" className="inline-flex w-fit items-center self-start">
            <RekuyaWordmark compact tone="light" />
          </a>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#F2DCC5]">
              {HEADER_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-flex min-h-11 items-center hover:underline">{item.label}</a>
                </li>
              ))}
              <li><a href="#faq-care" className="inline-flex min-h-11 items-center hover:underline">FAQ</a></li>
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => openBulkModal({ occasion: "International Export" })}
            className="inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#EFC77C] underline underline-offset-4"
          >
            Ask about international orders <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
        <p className="pt-4 text-xs text-[#DBBDAA]">© 2026 Rekuya · House of Atreyapuram</p>
      </div>
    </footer>
  );
}

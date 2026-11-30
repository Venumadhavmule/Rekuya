"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function FinalCtaBanner() {
  const { openBulkModal } = useStore();

  return (
    <section id="bulk-export" className="scroll-mt-20 border-t border-[#FFF3DD]/15 bg-[#123E43] px-5 py-14 text-[#FFF3DD] sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 className="font-serif-display text-[clamp(3rem,6.7vw,6.8rem)] font-medium leading-[0.88] tracking-[-0.045em]">
            A taste of Andhra,<br /> <em className="font-normal text-[#EFC77C]">ready to share.</em>
          </h2>
          <p className="mt-4 max-w-[43ch] text-sm leading-relaxed text-[#F1E2CC] sm:text-base">
            Pick a box for home, or tell us what you have in mind for a wedding, corporate gift or international order.
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-3 lg:justify-end">
          <a href="#flavor-showcase" className="inline-flex min-h-11 items-center gap-2 bg-[#EFC77C] px-4 text-sm font-bold text-[#29110E] hover:bg-[#FFE1A1]">
            Shop Pootharekulu <ArrowRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => openBulkModal()}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-[#FFF3DD]/60 px-4 text-sm font-bold hover:bg-[#FFF3DD] hover:text-[#123E43]"
          >
            Bulk or export inquiry <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

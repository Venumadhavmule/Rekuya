"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Building2,
  Check,
  Globe,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { useStore, type BulkModalPrefill } from "@/context/StoreContext";
import { VARIANTS } from "@/data/variants";
import { buildBulkWhatsAppMessage, buildWhatsAppUrl } from "@/lib/format";
import { gsap, SILK_EASE, useGSAP } from "@/lib/gsap";
import type {
  BulkOccasion,
  BulkQuantityTier,
  BulkQuotePayload,
} from "@/types/store";

const OCCASIONS: readonly BulkOccasion[] = [
  "Wedding Return Gifts",
  "Corporate Diwali / Event",
  "International Export",
  "Family Celebration",
];

const QUANTITY_TIERS: readonly BulkQuantityTier[] = [
  "25 Boxes",
  "50 Boxes",
  "100 Boxes",
  "250+ Boxes",
];

const FLAVOR_CHOICES: readonly string[] = [
  "Royal Assorted 20-Pc Box",
  ...VARIANTS.map((v) => v.shortName),
];

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

function BulkConciergeForm({
  prefill,
}: {
  prefill: BulkModalPrefill | null;
}) {
  const [occasion, setOccasion] = useState<BulkOccasion>(
    prefill?.occasion ?? "Wedding Return Gifts"
  );
  const [quantity, setQuantity] = useState<BulkQuantityTier>("50 Boxes");
  const [preferredFlavors, setPreferredFlavors] = useState<string[]>(
    prefill?.preferredFlavors && prefill.preferredFlavors.length > 0
      ? prefill.preferredFlavors
      : ["Royal Assorted 20-Pc Box", "Classic Bellam", "Royal Dry Fruit"]
  );
  const [cityOrCountry, setCityOrCountry] = useState<string>("");
  const [customSleeve, setCustomSleeve] = useState<boolean>(
    prefill?.customSleeve ?? prefill?.occasion === "Wedding Return Gifts"
  );
  const [gstInvoice, setGstInvoice] = useState<boolean>(
    prefill?.gstInvoice ?? prefill?.occasion === "Corporate Diwali / Event"
  );
  const [sampleBox, setSampleBox] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>(prefill?.notes ?? "");

  const toggleFlavor = (flavor: string) => {
    setPreferredFlavors((prev) =>
      prev.includes(flavor)
        ? prev.filter((item) => item !== flavor)
        : [...prev, flavor]
    );
  };

  const hasKovaSelected = preferredFlavors.some((f) =>
    f.toLowerCase().includes("kova")
  );

  const payload: BulkQuotePayload = useMemo(
    () => ({
      occasion,
      quantity,
      preferredFlavors,
      cityOrCountry,
      customSleeve,
      gstInvoice,
      sampleBox,
      notes,
    }),
    [
      occasion,
      quantity,
      preferredFlavors,
      cityOrCountry,
      customSleeve,
      gstInvoice,
      sampleBox,
      notes,
    ]
  );

  const previewMessage = useMemo(
    () => buildBulkWhatsAppMessage(payload),
    [payload]
  );
  const whatsAppHref = useMemo(
    () => buildWhatsAppUrl(previewMessage),
    [previewMessage]
  );

  return (
    <div className="space-y-5">
      {/* Occasion Selector */}
      <div>
        <span className="mb-2 block font-mono-stamp text-[10.5px] uppercase tracking-[0.18em] text-[#6B584A]">
          1. Occasion / Purpose
        </span>
        <div
          role="group"
          aria-label="Select bulk order occasion"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2"
        >
          {OCCASIONS.map((item) => {
            const active = occasion === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setOccasion(item);
                  if (item === "Corporate Diwali / Event") {
                    setGstInvoice(true);
                  }
                  if (item === "Wedding Return Gifts") {
                    setCustomSleeve(true);
                  }
                }}
                className={`rounded-[4px] border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#231710] bg-[#231710] text-[#FAF6EE]"
                    : "border-[rgba(35,23,16,0.16)] bg-[#F3EBDC]/60 text-[#231710] hover:border-[rgba(35,23,16,0.35)]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Export Guidance Note */}
      {occasion === "International Export" ? (
        <div className="flex items-start gap-2.5 rounded-[4px] border border-[#0F4C5C]/30 bg-[#0F4C5C]/[0.07] px-3.5 py-3 text-xs leading-relaxed text-[#231710]">
          <Globe
            className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C5C]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <div>
            <strong className="font-semibold text-[#0F4C5C]">
              International Export Desk (2kg+ Air Dispatch):
            </strong>{" "}
            Export orders ship via DHL/FedEx air (5–7 days) using double
            moisture-sealed liners with 20–25 days ambient shelf life.
          </div>
        </div>
      ) : null}

      {/* Quantity Tier */}
      <div>
        <span className="mb-2 block font-mono-stamp text-[10.5px] uppercase tracking-[0.18em] text-[#6B584A]">
          2. Estimated Box Volume
        </span>
        <div
          role="group"
          aria-label="Select estimated box volume"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {QUANTITY_TIERS.map((tier) => {
            const active = quantity === tier;
            return (
              <button
                key={tier}
                type="button"
                aria-pressed={active}
                onClick={() => setQuantity(tier)}
                className={`rounded-[4px] border px-3 py-2 text-center text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#231710] bg-[#231710] text-[#FAF6EE]"
                    : "border-[rgba(35,23,16,0.16)] bg-[#FAF6EE] text-[#231710] hover:border-[rgba(35,23,16,0.35)]"
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>
      </div>

      {/* Preferred Flavors */}
      <div>
        <span className="mb-2 block font-mono-stamp text-[10.5px] uppercase tracking-[0.18em] text-[#6B584A]">
          3. Preferred Flavors ({preferredFlavors.length} selected)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {FLAVOR_CHOICES.map((flavor) => {
            const selected = preferredFlavors.includes(flavor);
            return (
              <button
                key={flavor}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleFlavor(flavor)}
                className={`inline-flex items-center gap-1 rounded-[2px] border px-2.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                  selected
                    ? "border-[#231710] bg-[#231710] text-[#FAF6EE]"
                    : "border-[rgba(35,23,16,0.16)] bg-[#F3EBDC]/50 text-[#231710] hover:border-[rgba(35,23,16,0.35)]"
                }`}
              >
                {selected ? (
                  <Check className="h-3 w-3 text-[#E3B65B]" strokeWidth={2.2} aria-hidden="true" />
                ) : null}
                <span>{flavor}</span>
              </button>
            );
          })}
        </div>

        {hasKovaSelected ? (
          <p className="mt-2 flex items-start gap-1.5 text-[11px] font-medium text-[#8B1E24]">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <span>
              Kova / Khoya requires Express Air delivery (7–10 day freshness;
              dry varieties recommended for long international transit).
            </span>
          </p>
        ) : null}
      </div>

      {/* City / Country + Checkboxes */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="bulk-city-country"
            className="mb-1.5 block font-mono-stamp text-[10.5px] uppercase tracking-[0.18em] text-[#6B584A]"
          >
            4. Delivery City / Country
          </label>
          <input
            id="bulk-city-country"
            type="text"
            value={cityOrCountry}
            onChange={(e) => setCityOrCountry(e.target.value)}
            placeholder="e.g., Hyderabad, Mumbai, or Dallas USA"
            className="w-full rounded-[4px] border border-[rgba(35,23,16,0.2)] bg-[#FFFFFF]/75 px-3 py-2.5 text-sm text-[#231710] placeholder:text-[#6B584A]/65 focus:border-[#C8922E] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="bulk-notes"
            className="mb-1.5 block font-mono-stamp text-[10.5px] uppercase tracking-[0.18em] text-[#6B584A]"
          >
            Event Date / Budget Notes
          </label>
          <input
            id="bulk-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Dec 18 wedding, ~₹800/box"
            className="w-full rounded-[4px] border border-[rgba(35,23,16,0.2)] bg-[#FFFFFF]/75 px-3 py-2.5 text-sm text-[#231710] placeholder:text-[#6B584A]/65 focus:border-[#C8922E] focus:outline-none"
          />
        </div>
      </div>

      {/* Concierge Add-On Checkboxes */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <label
          htmlFor="bulk-custom-sleeve"
          className="flex cursor-pointer items-center gap-2 rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#F3EBDC]/60 px-3 py-2 text-xs font-medium text-[#231710]"
        >
          <input
            id="bulk-custom-sleeve"
            type="checkbox"
            checked={customSleeve}
            onChange={(e) => setCustomSleeve(e.target.checked)}
            className="h-4 w-4 rounded-[2px] accent-[#C8922E]"
          />
          <span>Custom Sleeve</span>
        </label>

        <label
          htmlFor="bulk-gst-invoice"
          className="flex cursor-pointer items-center gap-2 rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#F3EBDC]/60 px-3 py-2 text-xs font-medium text-[#231710]"
        >
          <input
            id="bulk-gst-invoice"
            type="checkbox"
            checked={gstInvoice}
            onChange={(e) => setGstInvoice(e.target.checked)}
            className="h-4 w-4 rounded-[2px] accent-[#C8922E]"
          />
          <span className="inline-flex items-center gap-1">
            <Building2 className="h-3.5 w-3.5 text-[#6B584A]" strokeWidth={1.5} aria-hidden="true" />
            GST Invoice
          </span>
        </label>

        <label
          htmlFor="bulk-sample-box"
          className="flex cursor-pointer items-center gap-2 rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#F3EBDC]/60 px-3 py-2 text-xs font-medium text-[#231710]"
        >
          <input
            id="bulk-sample-box"
            type="checkbox"
            checked={sampleBox}
            onChange={(e) => setSampleBox(e.target.checked)}
            className="h-4 w-4 rounded-[2px] accent-[#C8922E]"
          />
          <span className="inline-flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-[#C8922E]" strokeWidth={1.5} aria-hidden="true" />
            Sample Box First
          </span>
        </label>
      </div>

      {/* Live Structured WhatsApp Message Preview */}
      <div className="rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#18120E] p-3.5 text-[11.5px] leading-relaxed text-[#C9Bcae]">
        <p className="mb-1.5 font-mono-stamp text-[9.5px] uppercase tracking-[0.2em] text-[#E3B65B]">
          STRUCTURED WHATSAPP INQUIRY PREVIEW
        </p>
        <pre className="whitespace-pre-wrap font-mono-stamp text-[11px] text-[#FAF6EE]/90">
          {previewMessage}
        </pre>
      </div>

      {/* Primary WhatsApp Deep-Link CTA */}
      <a
        href={whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#C8922E] px-5 py-3.5 text-sm font-semibold text-[#18120E] transition-colors hover:bg-[#A8761F]"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        <span>Chat &amp; Request Quote on WhatsApp</span>
      </a>
    </div>
  );
}

export function BulkConciergeModal() {
  const { isBulkModalOpen, closeBulkModal, bulkPrefill } = useStore();

  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef<boolean>(false);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const dialog = dialogRef.current;
      if (!overlay || !dialog) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!isBulkModalOpen && !wasOpenRef.current) {
        gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
        return;
      }

      if (isBulkModalOpen) {
        wasOpenRef.current = true;

        if (reducedMotion) {
          gsap.set(overlay, { autoAlpha: 1, pointerEvents: "auto" });
          gsap.set(dialog, { autoAlpha: 1, y: 0, scale: 1 });
        } else {
          gsap.set(overlay, { pointerEvents: "auto" });
          gsap.to(overlay, {
            autoAlpha: 1,
            duration: 0.24,
            ease: "power2.out",
            overwrite: "auto",
          });
          gsap.fromTo(
            dialog,
            { autoAlpha: 0, y: 14, scale: 0.97 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.34,
              ease: SILK_EASE,
              clearProps: "transform",
              overwrite: "auto",
            }
          );
        }

        requestAnimationFrame(() => {
          closeBtnRef.current?.focus();
        });
      } else if (wasOpenRef.current) {
        wasOpenRef.current = false;

        if (reducedMotion) {
          gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
        } else {
          gsap.to(dialog, {
            autoAlpha: 0,
            y: 10,
            scale: 0.98,
            duration: 0.2,
            ease: "power2.in",
            overwrite: "auto",
          });
          gsap.to(overlay, {
            autoAlpha: 0,
            pointerEvents: "none",
            duration: 0.22,
            delay: 0.03,
            ease: "power2.in",
            overwrite: "auto",
          });
        }
      }
    },
    { scope: overlayRef, dependencies: [isBulkModalOpen] }
  );

  useEffect(() => {
    if (!isBulkModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeBulkModal();
        return;
      }

      if (e.key === "Tab") {
        const focusables = getFocusableElements(dialogRef.current);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (
          e.shiftKey &&
          (active === first || !dialogRef.current?.contains(active))
        ) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isBulkModalOpen, closeBulkModal]);

  const formKey = `${isBulkModalOpen ? "open" : "closed"}-${JSON.stringify(
    bulkPrefill ?? {}
  )}`;

  return (
    <div
      ref={overlayRef}
      aria-hidden={!isBulkModalOpen}
      inert={!isBulkModalOpen ? true : undefined}
      onClick={(e) => {
        if (e.target === overlayRef.current) {
          closeBulkModal();
        }
      }}
      className="invisible fixed inset-0 z-50 flex items-center justify-center bg-[#18120E]/75 p-4 opacity-0 backdrop-blur-[2px]"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bulk-concierge-title"
        className="flex max-h-[90svh] w-full max-w-2xl flex-col overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.38)] bg-[#FAF6EE] text-[#231710] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[rgba(35,23,16,0.12)] bg-[#F3EBDC]/75 px-5 py-4">
          <div>
            <p className="font-mono-stamp text-[10px] uppercase tracking-[0.2em] text-[#8B1E24]">
              ATREYAPURAM DIRECT CONCIERGE • 25 TO 250+ BOXES
            </p>
            <h2
              id="bulk-concierge-title"
              className="mt-0.5 font-serif-display text-2xl font-semibold text-[#231710]"
            >
              Bulk, Wedding &amp; Export Desk
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeBulkModal}
            aria-label="Close Bulk & Export Concierge Modal"
            className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[rgba(35,23,16,0.16)] bg-[#FAF6EE] text-[#231710] transition-colors hover:bg-[#231710] hover:text-[#FAF6EE]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Form */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          <BulkConciergeForm key={formKey} prefill={bulkPrefill} />
        </div>
      </div>
    </div>
  );
}

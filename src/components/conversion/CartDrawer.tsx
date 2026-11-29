"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  Gift,
  Globe,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { assetUrl } from "@/lib/assets";
import { useStore } from "@/context/StoreContext";
import { getChamberLabel } from "@/data/variants";
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  formatInr,
  formatWeightKg,
} from "@/lib/format";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToSectionById } from "@/lib/scroll";

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

export function CartDrawer() {
  const {
    items,
    giftNote,
    setGiftNote,
    isCartOpen,
    closeCart,
    totalBoxesCount,
    totalPiecesCount,
    subtotal,
    shippingFee,
    totalAmount,
    amountToFreeShipping,
    freeShippingProgressPct,
    totalWeightGrams,
    exportReady,
    hasKovaInCart,
    updateItemQuantity,
    removeItem,
    openOrderPreview,
    openBulkModal,
  } = useStore();

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef<boolean>(false);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const panel = panelRef.current;
      if (!overlay || !panel) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!isCartOpen && !wasOpenRef.current) {
        gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
        gsap.set(panel, { xPercent: 100 });
        return;
      }

      if (isCartOpen) {
        wasOpenRef.current = true;

        if (reducedMotion) {
          gsap.set(overlay, { autoAlpha: 1, pointerEvents: "auto" });
          gsap.set(panel, { xPercent: 0 });
        } else {
          gsap.set(overlay, { pointerEvents: "auto" });
          gsap.to(overlay, {
            autoAlpha: 1,
            duration: 0.24,
            ease: "power2.out",
            overwrite: "auto",
          });
          gsap.to(panel, {
            xPercent: 0,
            duration: 0.28,
            ease: "power2.out",
            overwrite: "auto",
          });
        }

        requestAnimationFrame(() => {
          closeBtnRef.current?.focus();
        });
      } else if (wasOpenRef.current) {
        wasOpenRef.current = false;

        if (reducedMotion) {
          gsap.set(panel, { xPercent: 100 });
          gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
        } else {
          gsap.to(panel, {
            xPercent: 100,
            duration: 0.28,
            ease: "power2.in",
            overwrite: "auto",
          });
          gsap.to(overlay, {
            autoAlpha: 0,
            pointerEvents: "none",
            duration: 0.24,
            delay: 0.04,
            ease: "power2.in",
            overwrite: "auto",
          });
        }
      }
    },
    { scope: overlayRef, dependencies: [isCartOpen] }
  );

  useEffect(() => {
    if (!isCartOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeCart();
        return;
      }

      if (e.key === "Tab") {
        const focusables = getFocusableElements(panelRef.current);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (e.shiftKey && (active === first || !panelRef.current?.contains(active))) {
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
  }, [isCartOpen, closeCart]);

  const whatsAppHref = buildWhatsAppUrl(
    buildCartWhatsAppMessage({
      items,
      subtotal,
      shippingFee,
      total: totalAmount,
      giftNote,
    })
  );

  const handleExploreFlavors = () => {
    closeCart();
    requestAnimationFrame(() => {
      scrollToSectionById("flavor-showcase", 80);
    });
  };

  return (
    <div
      ref={overlayRef}
      aria-hidden={!isCartOpen}
      inert={!isCartOpen ? true : undefined}
      onClick={(e) => {
        if (e.target === overlayRef.current) {
          closeCart();
        }
      }}
      className="invisible fixed inset-0 z-50 flex justify-end bg-[#18120E]/74 opacity-0"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="flex h-full w-full max-w-md flex-col border-l border-[rgba(35,23,16,0.16)] bg-[#FAF6EE] text-[#231710] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[rgba(35,23,16,0.12)] bg-[#F3EBDC]/60 px-5 py-4">
          <div>
            <p className="font-mono-stamp text-[10px] uppercase tracking-[0.2em] text-[#6B584A]">
              REKUYA • SWEET BOX
            </p>
            <h2
              id="cart-drawer-title"
              className="mt-0.5 font-serif-display text-2xl font-semibold text-[#231710]"
            >
              Your Fresh Box{" "}
              {totalBoxesCount > 0 ? (
                <span className="text-base font-normal text-[#6B584A] tabular-nums">
                  ({totalBoxesCount} {totalBoxesCount === 1 ? "box" : "boxes"} •{" "}
                  {totalPiecesCount} pcs)
                </span>
              ) : null}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeCart}
            aria-label="Close Sweet Box Cart"
            className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[rgba(35,23,16,0.16)] bg-[#FAF6EE] text-[#231710] transition-colors hover:bg-[#231710] hover:text-[#FAF6EE]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Free Pan-India Shipping Progress Bar */}
        <div className="border-b border-[rgba(35,23,16,0.1)] bg-[#FAF6EE] px-5 py-3.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-1.5 font-medium text-[#231710]">
              <Truck
                className="h-3.5 w-3.5 shrink-0 text-[#0F4C5C]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              {subtotal === 0 ? (
                <span>
                  Free Pan-India Shipping above{" "}
                  {formatInr(BRAND_CONFIG.freeShippingThresholdInr)} (Flat{" "}
                  {formatInr(BRAND_CONFIG.flatShippingInr)} below)
                </span>
              ) : amountToFreeShipping > 0 ? (
                <span>
                  Add{" "}
                  <strong className="font-semibold text-[#8B1E24] tabular-nums">
                    {formatInr(amountToFreeShipping)}
                  </strong>{" "}
                  for Free Pan-India Shipping
                </span>
              ) : (
                <strong className="font-semibold text-[#0F4C5C]">
                  Free Pan-India Shipping Unlocked!
                </strong>
              )}
            </span>
            <span className="font-mono-stamp text-[10px] text-[#6B584A] tabular-nums">
              {freeShippingProgressPct}%
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-2 h-1.5 w-full overflow-hidden rounded-[2px] bg-[#E5DAC8]"
          >
            <div
              className="h-full w-full origin-left rounded-[2px] bg-[#0F4C5C] transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{
                transform: `scaleX(${freeShippingProgressPct / 100})`,
              }}
            />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {/* Kova 7-10 Day Freshness Banner */}
          {hasKovaInCart ? (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-[4px] border border-[#8B1E24]/30 bg-[#FBF4DC] px-3.5 py-3 text-xs leading-relaxed text-[#231710]"
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E24]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <strong className="font-semibold text-[#8B1E24]">
                  Kova / Khoya Freshness Notice (7–10 Days):
                </strong>{" "}
                Your box includes fresh milk solids. Dispatched via Express Air
                only—enjoy within 7–10 days of delivery.
              </div>
            </div>
          ) : null}

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[4px] border border-dashed border-[rgba(35,23,16,0.2)] bg-[#F3EBDC]/45 px-6 py-12 text-center">
              <ShoppingBag
                className="h-9 w-9 text-[#6B584A]"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif-display text-2xl font-semibold text-[#231710]">
                Your Sweet Box is Empty
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B584A]">
                Pick from 12 handcrafted Atreyapuram varieties or customize our
                Royal Assorted 20-Pc Keepsake Box.
              </p>
              <div className="mt-6 flex w-full flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleExploreFlavors}
                  className="w-full rounded-[4px] bg-[#231710] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#18120E]"
                >
                  Explore 12 Flavors
                </button>
                <button
                  type="button"
                  onClick={() => openBulkModal()}
                  className="w-full rounded-[4px] border border-[rgba(35,23,16,0.22)] bg-[#FAF6EE] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#231710] transition-colors hover:bg-[#F3EBDC]"
                >
                  Bulk, Wedding &amp; Export Quote
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Line Items */}
              <ul className="space-y-3.5" aria-label="Sweet Box Line Items">
                {items.map((item) => (
                  <li
                    key={item.lineKey}
                    className="rounded-[4px] border border-[rgba(35,23,16,0.12)] bg-[#FFFFFF]/45 p-3.5"
                  >
                    <div className="flex gap-3.5">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[4px] border border-[rgba(35,23,16,0.12)] bg-[#F3EBDC]">
                        <Image
                          src={assetUrl(item.image)}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif-display text-lg font-semibold leading-tight text-[#231710]">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeItem(item.lineKey)}
                            aria-label={`Remove ${item.name} from cart`}
                            className="shrink-0 rounded-[2px] p-1 text-[#6B584A] transition-colors hover:bg-[#F7E5E6] hover:text-[#8B1E24]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                          </button>
                        </div>

                        <p className="mt-1 text-xs text-[#6B584A]">
                          {item.packSize} Pcs
                          {item.kind === "variant" &&
                          item.sweetener !== "Signature"
                            ? ` • ${item.sweetener} Base`
                            : ""}
                          {item.kind === "royal-box" ? " • Custom 4 Chambers" : ""}
                        </p>

                        {item.containsKova ? (
                          <span className="mt-1.5 inline-block rounded-[2px] border border-[#8B1E24]/40 bg-[#FBF4DC] px-1.5 py-0.5 font-mono-stamp text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8B1E24]">
                            7–10 Day Express Air
                          </span>
                        ) : null}

                        {item.kind === "royal-box" && item.royalChambers ? (
                          <div className="mt-2 space-y-1 border-t border-[rgba(35,23,16,0.08)] pt-2 text-[11px] text-[#6B584A]">
                            <p>
                              <strong className="font-medium text-[#231710]">
                                Chambers:
                              </strong>{" "}
                              {item.royalChambers
                                .map((c) => getChamberLabel(c))
                                .join(" · ")}
                            </p>
                            {item.sleeveOption ? (
                              <p>
                                <strong className="font-medium text-[#231710]">
                                  Sleeve:
                                </strong>{" "}
                                {item.sleeveOption}
                                {item.sleeveText ? ` ("${item.sleeveText}")` : ""}
                              </p>
                            ) : null}
                            {item.gstRequired ? (
                              <p className="font-medium text-[#0F4C5C]">
                                GST Tax Invoice Requested
                              </p>
                            ) : null}
                          </div>
                        ) : null}

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div
                            className="inline-flex items-center rounded-[4px] border border-[rgba(35,23,16,0.18)] bg-[#FAF6EE]"
                            role="group"
                            aria-label={`Quantity controls for ${item.name}`}
                          >
                            <button
                              type="button"
                              onClick={() => updateItemQuantity(item.lineKey, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[#231710] hover:bg-[#F3EBDC]"
                            >
                              <Minus className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                            </button>
                            <span className="min-w-[2rem] text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateItemQuantity(item.lineKey, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[#231710] hover:bg-[#F3EBDC]"
                            >
                              <Plus className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#231710] tabular-nums">
                            {formatInr(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* 2kg+ International Export Guidance Notice */}
              <div className="rounded-[4px] border border-[#0F4C5C]/25 bg-[#0F4C5C]/[0.06] p-3.5 text-xs">
                <div className="flex items-start gap-2.5">
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C5C]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="font-semibold text-[#231710]">
                        {exportReady
                          ? "2kg+ International Export Weight Met"
                          : "Shipping Outside India? (2kg+ Export Rule)"}
                      </strong>
                      <span className="rounded-[2px] bg-[#FAF6EE] px-1.5 py-0.5 font-mono-stamp text-[10px] font-medium text-[#0F4C5C] tabular-nums">
                        Box Weight: {formatWeightKg(totalWeightGrams)}
                      </span>
                    </div>
                    <p className="leading-relaxed text-[#6B584A]">
                      {exportReady
                        ? "Your box qualifies for economical DHL/FedEx air export (5–7 days) with export-grade moisture liners."
                        : "Economical international DHL/FedEx air dispatch starts at 2.00 kg+ (~4 × 20-Pc boxes or 8 × 10-Pc packs)."}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        openBulkModal({
                          occasion: "International Export",
                          preferredFlavors: Array.from(
                            new Set(items.map((i) => i.name))
                          ),
                          notes: `Cart reference weight: ${formatWeightKg(totalWeightGrams)} (${totalBoxesCount} boxes).`,
                        })
                      }
                      className="inline-flex items-center gap-1 font-semibold text-[#0F4C5C] underline underline-offset-4 hover:text-[#231710]"
                    >
                      <span>Route to Export WhatsApp Desk</span>
                      <ArrowRight className="h-3 w-3" strokeWidth={1.7} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Personalized Gift Note */}
              <div className="rounded-[4px] border border-[rgba(35,23,16,0.12)] bg-[#F3EBDC]/55 p-3.5">
                <label
                  htmlFor="cart-gift-note"
                  className="flex items-center justify-between text-xs font-semibold text-[#231710]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Gift
                      className="h-3.5 w-3.5 text-[#C8922E]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    Add Personalized Gift Note (Complimentary)
                  </span>
                  <span className="font-mono-stamp text-[10px] font-normal text-[#6B584A] tabular-nums">
                    {giftNote.length}/220
                  </span>
                </label>
                <textarea
                  id="cart-gift-note"
                  rows={2}
                  maxLength={220}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write a personal greeting printed on parchment card..."
                  className="mt-2 w-full resize-none rounded-[4px] border border-[rgba(35,23,16,0.16)] bg-[#FAF6EE] px-3 py-2 text-xs text-[#231710] placeholder:text-[#6B584A]/70 focus:border-[#C8922E] focus:outline-none"
                />
              </div>

              {/* Care & Crispness Reminder */}
              <p className="text-[11px] leading-relaxed text-[#6B584A]">
                <strong className="font-semibold text-[#231710]">
                  Care &amp; Crispness Guide:
                </strong>{" "}
                Store airtight at room temperature (20–25 days for dry
                varieties; 7–10 days for Kova). Never refrigerate.
              </p>
            </>
          )}
        </div>

        {/* Sticky Footer Totals & Dual Checkout CTAs */}
        {items.length > 0 ? (
          <div className="border-t border-[rgba(35,23,16,0.14)] bg-[#F3EBDC]/85 px-5 py-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6B584A]">
                <span>Subtotal ({totalPiecesCount} pcs)</span>
                <span className="font-medium text-[#231710] tabular-nums">
                  {formatInr(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#6B584A]">
                <span>Pan-India Break-Proof Shipping</span>
                <span className="font-medium text-[#0F4C5C] tabular-nums">
                  {shippingFee === 0 ? "FREE" : formatInr(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[rgba(35,23,16,0.12)] pt-2 text-sm font-semibold text-[#231710]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatInr(totalAmount)}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={openOrderPreview}
                className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#C8922E] px-4 py-3 text-sm font-semibold text-[#18120E] transition-colors hover:bg-[#A8761F]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>

              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-[4px] border border-[#231710] bg-[#FAF6EE] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#231710] transition-colors hover:bg-[#231710] hover:text-[#FAF6EE]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#0F4C5C]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>Order Instantly via WhatsApp</span>
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

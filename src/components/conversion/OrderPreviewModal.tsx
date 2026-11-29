"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import { getChamberLabel } from "@/data/variants";
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  formatInr,
  formatWeightKg,
} from "@/lib/format";
import { gsap, SILK_EASE, useGSAP } from "@/lib/gsap";

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

export function OrderPreviewModal() {
  const {
    items,
    giftNote,
    isOrderPreviewOpen,
    closeOrderPreview,
    openCart,
    subtotal,
    shippingFee,
    totalAmount,
    totalWeightGrams,
    exportReady,
    hasKovaInCart,
    clearCart,
  } = useStore();

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [cityOrPin, setCityOrPin] = useState<string>("");
  const [internationalIntent, setInternationalIntent] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>("");
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [receiptRef, setReceiptRef] = useState<string>("");

  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleClose = () => {
    setValidationError("");
    setIsConfirmed(false);
    closeOrderPreview();
  };

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const dialog = dialogRef.current;
      if (!overlay || !dialog) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!isOrderPreviewOpen && !wasOpenRef.current) {
        gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
        return;
      }

      if (isOrderPreviewOpen) {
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
    { scope: overlayRef, dependencies: [isOrderPreviewOpen] }
  );

  useEffect(() => {
    if (!isOrderPreviewOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setValidationError("");
        setIsConfirmed(false);
        closeOrderPreview();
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
  }, [isOrderPreviewOpen, closeOrderPreview]);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.upiIdPreview);
      setCopiedUpi(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedUpi(false);
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleConfirmPreview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setValidationError("Please enter your full name for batch dispatch.");
      return;
    }
    if (!cityOrPin.trim()) {
      setValidationError(
        "Please enter your delivery city & PIN code (or destination country)."
      );
      return;
    }
    setValidationError("");
    const suffix = String(Date.now()).slice(-4);
    setReceiptRef(`RKY-${suffix}`);
    setIsConfirmed(true);
  };

  const whatsAppHref = buildWhatsAppUrl(
    buildCartWhatsAppMessage({
      items,
      subtotal,
      shippingFee,
      total: totalAmount,
      giftNote,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      cityOrPin: cityOrPin.trim(),
      internationalIntent,
    })
  );

  return (
    <div
      ref={overlayRef}
      aria-hidden={!isOrderPreviewOpen}
      inert={!isOrderPreviewOpen ? true : undefined}
      onClick={(e) => {
        if (e.target === overlayRef.current) {
          handleClose();
        }
      }}
      className="invisible fixed inset-0 z-50 flex items-center justify-center bg-[#18120E]/75 p-4 opacity-0 backdrop-blur-[2px]"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-preview-title"
        className="flex max-h-[90svh] w-full max-w-xl flex-col overflow-hidden rounded-[4px] border border-[rgba(200,146,46,0.38)] bg-[#FAF6EE] text-[#231710] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[rgba(35,23,16,0.12)] bg-[#F3EBDC]/75 px-5 py-4">
          <div className="flex items-center gap-3">
            {!isConfirmed ? (
              <button
                type="button"
                onClick={() => {
                  setValidationError("");
                  openCart();
                }}
                aria-label="Back to Sweet Box Cart"
                className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[rgba(35,23,16,0.16)] bg-[#FAF6EE] text-[#231710] hover:bg-[#231710] hover:text-[#FAF6EE]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
            ) : null}
            <div>
              <p className="font-mono-stamp text-[10px] uppercase tracking-[0.2em] text-[#6B584A]">
                DAY-1 ARTISANAL DISPATCH PREVIEW
              </p>
              <h2
                id="order-preview-title"
                className="font-serif-display text-xl font-semibold text-[#231710] sm:text-2xl"
              >
                {isConfirmed
                  ? "Order Receipt Preview Ready"
                  : "Order Summary & UPI Confirmation"}
              </h2>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close Order Summary Modal"
            className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[rgba(35,23,16,0.16)] bg-[#FAF6EE] text-[#231710] transition-colors hover:bg-[#231710] hover:text-[#FAF6EE]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {isConfirmed ? (
            <div className="space-y-5">
              <div className="rounded-[4px] border border-[#0F4C5C]/30 bg-[#0F4C5C]/[0.07] p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C5C]"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono-stamp text-[10.5px] uppercase tracking-[0.18em] text-[#0F4C5C]">
                      REF: {receiptRef} • ATREYAPURAM BATCH LOCK READY
                    </p>
                    <h3 className="mt-1 font-serif-display text-xl font-semibold text-[#231710]">
                      Thank you, {customerName}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B584A]">
                      Send your pre-filled receipt on WhatsApp to confirm your
                      24-hour dispatch slot in Atreyapuram and complete UPI
                      payment.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#F3EBDC]/60 p-4 text-xs space-y-2">
                <p>
                  <strong className="text-[#231710]">Deliver to:</strong>{" "}
                  {customerName} • {cityOrPin}
                  {customerPhone ? ` • ${customerPhone}` : ""}
                </p>
                <p>
                  <strong className="text-[#231710]">Estimated Total:</strong>{" "}
                  <span className="font-semibold tabular-nums">
                    {formatInr(totalAmount)}
                  </span>{" "}
                  ({formatWeightKg(totalWeightGrams)})
                </p>
                <p>
                  <strong className="text-[#231710]">UPI ID:</strong>{" "}
                  <code className="font-mono-stamp text-[#8B1E24]">
                    {BRAND_CONFIG.upiIdPreview}
                  </code>
                </p>
                {giftNote.trim() ? (
                  <p>
                    <strong className="text-[#231710]">Gift Note:</strong>{" "}
                    &ldquo;{giftNote.trim()}&rdquo;
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#C8922E] px-5 py-3.5 text-sm font-semibold text-[#18120E] transition-colors hover:bg-[#A8761F]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>Send Confirmed Order on WhatsApp</span>
                </a>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setIsConfirmed(false)}
                    className="rounded-[4px] border border-[rgba(35,23,16,0.2)] bg-[#FAF6EE] px-4 py-2.5 text-xs font-semibold text-[#231710] hover:bg-[#F3EBDC]"
                  >
                    Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      handleClose();
                    }}
                    className="rounded-[4px] border border-[#231710] bg-[#231710] px-4 py-2.5 text-xs font-semibold text-[#FAF6EE] hover:bg-[#18120E]"
                  >
                    Done &amp; Clear Sweet Box
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmPreview} className="space-y-5" noValidate>
              {/* Delivery Details */}
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="mb-1 block font-mono-stamp text-[10px] uppercase tracking-[0.16em] text-[#6B584A]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g., Karthik Reddy"
                      className="w-full rounded-[4px] border border-[rgba(35,23,16,0.2)] bg-[#FFFFFF]/70 px-3 py-2 text-sm text-[#231710] focus:border-[#C8922E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="order-phone"
                      className="mb-1 block font-mono-stamp text-[10px] uppercase tracking-[0.16em] text-[#6B584A]"
                    >
                      WhatsApp Number
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-[4px] border border-[rgba(35,23,16,0.2)] bg-[#FFFFFF]/70 px-3 py-2 text-sm text-[#231710] focus:border-[#C8922E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-city"
                    className="mb-1 block font-mono-stamp text-[10px] uppercase tracking-[0.16em] text-[#6B584A]"
                  >
                    Delivery City &amp; PIN / Country *
                  </label>
                  <input
                    id="order-city"
                    type="text"
                    required
                    value={cityOrPin}
                    onChange={(e) => setCityOrPin(e.target.value)}
                    placeholder="e.g., Indiranagar, Bengaluru 560038 or Dallas, USA"
                    className="w-full rounded-[4px] border border-[rgba(35,23,16,0.2)] bg-[#FFFFFF]/70 px-3 py-2 text-sm text-[#231710] focus:border-[#C8922E] focus:outline-none"
                  />
                </div>

                <label
                  htmlFor="order-intl"
                  className="flex cursor-pointer items-start gap-2.5 rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#F3EBDC]/65 px-3 py-2.5 text-xs text-[#231710]"
                >
                  <input
                    id="order-intl"
                    type="checkbox"
                    checked={internationalIntent}
                    onChange={(e) => setInternationalIntent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded-[2px] accent-[#0F4C5C]"
                  />
                  <span>
                    <strong className="font-semibold">
                      Delivering Outside India
                    </strong>{" "}
                    — Request DHL/FedEx air export quote (5–7 days; 2kg+
                    recommended; current box {formatWeightKg(totalWeightGrams)}).
                  </span>
                </label>

                {internationalIntent && !exportReady ? (
                  <p className="flex items-center gap-1.5 text-xs font-medium text-[#0F4C5C]">
                    <Globe className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <span>
                      Note: Economical international air shipping starts at
                      2.00 kg+. Our desk will advise optimal box additions on
                      WhatsApp.
                    </span>
                  </p>
                ) : null}
              </div>

              {/* Kova Honesty Warning */}
              {hasKovaInCart ? (
                <div className="flex items-start gap-2 rounded-[4px] border border-[#8B1E24]/30 bg-[#FBF4DC] px-3 py-2.5 text-xs text-[#231710]">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E24]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#8B1E24]">
                      7–10 Day Express Air Batch:
                    </strong>{" "}
                    Your order includes fresh Kova / Khoya. We dispatch via air
                    express only.
                  </span>
                </div>
              ) : null}

              {/* Itemized Summary */}
              <div className="rounded-[4px] border border-[rgba(35,23,16,0.14)] bg-[#FFFFFF]/55 p-4">
                <p className="font-mono-stamp text-[10px] uppercase tracking-[0.18em] text-[#6B584A]">
                  ITEMIZED RECEIPT ({items.length}{" "}
                  {items.length === 1 ? "ITEM" : "ITEMS"})
                </p>
                <ul className="mt-2.5 divide-y divide-[rgba(35,23,16,0.08)] text-xs">
                  {items.map((item) => (
                    <li key={item.lineKey} className="py-2 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-semibold text-[#231710]">
                            {item.name}
                          </span>{" "}
                          <span className="text-[#6B584A]">
                            ({item.packSize} Pcs
                            {item.kind === "variant" &&
                            item.sweetener !== "Signature"
                              ? ` • ${item.sweetener}`
                              : ""}
                            ) × {item.quantity}
                          </span>
                          {item.kind === "royal-box" && item.royalChambers ? (
                            <p className="mt-0.5 text-[11px] text-[#6B584A]">
                              {item.royalChambers
                                .map((c) => getChamberLabel(c))
                                .join(", ")}
                              {item.gstRequired ? " • GST Invoice" : ""}
                            </p>
                          ) : null}
                        </div>
                        <span className="font-semibold text-[#231710] tabular-nums">
                          {formatInr(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                {giftNote.trim() ? (
                  <div className="mt-3 border-t border-[rgba(35,23,16,0.08)] pt-2 text-[11px] text-[#6B584A]">
                    <strong className="text-[#231710]">Gift Note:</strong>{" "}
                    &ldquo;{giftNote.trim()}&rdquo;
                  </div>
                ) : null}

                <div className="mt-3 space-y-1 border-t border-[rgba(35,23,16,0.12)] pt-2.5 text-xs">
                  <div className="flex justify-between text-[#6B584A]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatInr(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#6B584A]">
                    <span>
                      {internationalIntent
                        ? "Pan-India Est. (Air Freight Quoted)"
                        : "Pan-India Shipping"}
                    </span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? "FREE" : formatInr(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 text-sm font-semibold text-[#231710]">
                    <span>Order Total</span>
                    <span className="tabular-nums">{formatInr(totalAmount)}</span>
                  </div>
                </div>
              </div>

              {/* Day-1 UPI Payment Preview */}
              <div className="rounded-[4px] border border-[rgba(200,146,46,0.45)] bg-[#F3EBDC]/80 p-3.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono-stamp text-[10px] uppercase tracking-[0.16em] text-[#8C4A1C]">
                      DAY-1 UPI PAYMENT PREVIEW
                    </p>
                    <p className="mt-0.5 font-mono-stamp text-sm font-semibold text-[#231710]">
                      {BRAND_CONFIG.upiIdPreview}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[rgba(35,23,16,0.2)] bg-[#FAF6EE] px-3 py-1.5 text-[11px] font-semibold text-[#231710] hover:bg-[#231710] hover:text-[#FAF6EE]"
                  >
                    {copiedUpi ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#0F4C5C]" strokeWidth={1.8} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                        <span>Copy UPI ID</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#6B584A]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0F4C5C]" strokeWidth={1.6} aria-hidden="true" />
                  <span>
                    Zero-Crumble Replacement Guarantee • Direct WhatsApp order
                    lock before UPI transfer.
                  </span>
                </p>
              </div>

              {validationError ? (
                <p
                  role="alert"
                  className="rounded-[4px] border border-[#8B1E24]/30 bg-[#F7E5E6] px-3 py-2 text-xs font-medium text-[#8B1E24]"
                >
                  {validationError}
                </p>
              ) : null}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#C8922E] px-5 py-3.5 text-sm font-semibold text-[#18120E] transition-colors hover:bg-[#A8761F]"
              >
                <span>Generate Order Receipt &amp; Confirm</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

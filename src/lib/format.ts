import { BRAND_CONFIG } from "@/config/brand";
import type { BulkQuotePayload, CartLineItem } from "@/types/store";

/**
 * Deterministic INR integer formatting (avoids ICU hydration differences between Node/browsers).
 */
export function formatInr(amount: number): string {
  const rounded = Math.round(amount);
  const str = Math.abs(rounded).toString();
  if (str.length <= 3) {
    return `${rounded < 0 ? "-" : ""}₹${str}`;
  }
  const lastThree = str.slice(-3);
  const rest = str.slice(0, -3);
  const grouped = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${rounded < 0 ? "-" : ""}₹${grouped},${lastThree}`;
}

export function calcBox20Price(price10: number): number {
  return Math.round(price10 * 2 * (1 - BRAND_CONFIG.box20DiscountRate));
}

export function formatWeightKg(grams: number): string {
  return `${(grams / 1000).toFixed(2)} kg`;
}

export function buildWhatsAppUrl(message: string): string | undefined {
  const digits = BRAND_CONFIG.whatsappDigits;
  if (!digits) return undefined;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsAppMessage(params: {
  items: CartLineItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  giftNote: string;
  customerName?: string;
  customerPhone?: string;
  cityOrPin?: string;
  internationalIntent?: boolean;
}): string {
  const lines: string[] = [
    `*${BRAND_CONFIG.name} — Fresh Atreyapuram Order Inquiry*`,
    "",
  ];

  if (params.customerName || params.cityOrPin) {
    lines.push(
      `Customer: ${params.customerName || "Guest"} | Phone: ${params.customerPhone || "Pending"} | Destination: ${params.cityOrPin || "India"}`
    );
    lines.push("");
  }

  lines.push("*Selected Items:*");
  params.items.forEach((item, idx) => {
    const lineTotal = item.unitPrice * item.quantity;
    if (item.kind === "royal-box") {
      lines.push(
        `${idx + 1}. ${item.name} (${item.packSize} Pcs) x ${item.quantity} = ${formatInr(lineTotal)}`
      );
      if (item.royalChambers) {
        lines.push(`   Chambers: ${item.royalChambers.join(", ")}`);
      }
      if (item.sleeveOption) {
        lines.push(
          `   Sleeve: ${item.sleeveOption}${item.sleeveText ? ` ("${item.sleeveText}")` : ""}${item.gstRequired ? " | GST Invoice Requested" : ""}`
        );
      }
    } else {
      const baseNote =
        item.sweetener === "Signature" ? "" : ` • Base: ${item.sweetener}`;
      lines.push(
        `${idx + 1}. ${item.name} (${item.packSize} Pcs${baseNote}) x ${item.quantity} = ${formatInr(lineTotal)}`
      );
    }
  });

  lines.push("");
  lines.push(`Subtotal: ${formatInr(params.subtotal)}`);
  lines.push(
    `Estimated India shipping: ${params.shippingFee === 0 ? "₹0" : formatInr(params.shippingFee)}`
  );
  lines.push(`*Estimated Total: ${formatInr(params.total)}*`);

  if (params.giftNote.trim()) {
    lines.push("");
    lines.push(`Gift Note: "${params.giftNote.trim()}"`);
  }

  if (params.internationalIntent) {
    lines.push("");
    lines.push(
      "International export inquiry: Please confirm destination availability and shipping rates."
    );
  }

  return lines.join("\n");
}

export function buildBulkWhatsAppMessage(payload: BulkQuotePayload): string {
  const lines = [
    `*${BRAND_CONFIG.name} — Bulk, Wedding & Export Concierge*`,
    "",
    `Occasion: ${payload.occasion}`,
    `Estimated Volume: ${payload.quantity}`,
    `City / Country: ${payload.cityOrCountry.trim() || "To be confirmed"}`,
    `Preferred Flavors: ${payload.preferredFlavors.length > 0 ? payload.preferredFlavors.join(", ") : "Assorted House Recommendation"}`,
    `Custom Name/Logo Sleeve: ${payload.customSleeve ? "Yes" : "No"}`,
    `GST Tax Invoice: ${payload.gstInvoice ? "Yes" : "No"}`,
    `Tasting Sample Box First: ${payload.sampleBox ? "Yes" : "No"}`,
  ];

  if (payload.notes.trim()) {
    lines.push(`Notes: ${payload.notes.trim()}`);
  }

  return lines.join("\n");
}

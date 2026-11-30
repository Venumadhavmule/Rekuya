"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { BRAND_CONFIG } from "@/config/brand";
import {
  getClientCartSnapshot,
  getServerCartSnapshot,
  subscribeCartStore,
  updatePersistedCart,
} from "@/lib/storage";
import type {
  BulkOccasion,
  BulkQuotePayload,
  CartLineItem,
  PackSize,
  ProductVariant,
  RoyalChamberOption,
  SleeveOption,
  SweetenerChoice,
} from "@/types/store";

export interface BulkModalPrefill {
  occasion?: BulkOccasion;
  preferredFlavors?: string[];
  notes?: string;
  customSleeve?: boolean;
  gstInvoice?: boolean;
}

interface StoreContextValue {
  items: CartLineItem[];
  giftNote: string;
  isHydrated: boolean;
  isCartOpen: boolean;
  isBulkModalOpen: boolean;
  isOrderPreviewOpen: boolean;
  bulkPrefill: BulkModalPrefill | null;
  totalPiecesCount: number;
  totalBoxesCount: number;
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  amountToFreeShipping: number;
  freeShippingProgressPct: number;
  totalWeightGrams: number;
  exportReady: boolean;
  hasKovaInCart: boolean;
  setGiftNote: (note: string) => void;
  openCart: () => void;
  closeCart: () => void;
  openBulkModal: (prefill?: BulkModalPrefill) => void;
  closeBulkModal: () => void;
  openOrderPreview: () => void;
  closeOrderPreview: () => void;
  addVariantToCart: (
    variant: ProductVariant,
    packSize: PackSize,
    sweetener: SweetenerChoice
  ) => void;
  addRoyalBoxToCart: (params: {
    chambers: [
      RoyalChamberOption,
      RoyalChamberOption,
      RoyalChamberOption,
      RoyalChamberOption,
    ];
    sleeveOption: SleeveOption;
    sleeveText: string;
    gstRequired: boolean;
  }) => void;
  updateItemQuantity: (lineKey: string, delta: number) => void;
  removeItem: (lineKey: string) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const subscribeHydration = () => () => {};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const persisted = useSyncExternalStore(
    subscribeCartStore,
    getClientCartSnapshot,
    getServerCartSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState<boolean>(false);
  const [isOrderPreviewOpen, setIsOrderPreviewOpen] = useState<boolean>(false);
  const [bulkPrefill, setBulkPrefill] = useState<BulkModalPrefill | null>(null);

  // Preserve originating non-dialog trigger across multi-step dialog transitions
  const pageReturnFocusRef = useRef<HTMLElement | null>(null);
  const wasAnyDialogOpenRef = useRef<boolean>(false);
  const isAnyDialogOpen = isCartOpen || isBulkModalOpen || isOrderPreviewOpen;

  const capturePageOpener = useCallback(() => {
    if (typeof document === "undefined") return;
    const active = document.activeElement;
    if (active instanceof HTMLElement && !active.closest('[role="dialog"]')) {
      pageReturnFocusRef.current = active;
    }
  }, []);

  useEffect(() => {
    if (isAnyDialogOpen) {
      wasAnyDialogOpenRef.current = true;
      return;
    }
    if (wasAnyDialogOpenRef.current) {
      wasAnyDialogOpenRef.current = false;
      const returnEl = pageReturnFocusRef.current;
      pageReturnFocusRef.current = null;
      if (returnEl && returnEl.isConnected && !returnEl.closest("[inert]")) {
        requestAnimationFrame(() => {
          returnEl.focus({ preventScroll: true });
        });
      }
    }
  }, [isAnyDialogOpen]);

  const { items, giftNote } = persisted;

  const setGiftNote = useCallback((note: string) => {
    updatePersistedCart((prev) => ({ ...prev, giftNote: note }));
  }, []);

  const openCart = useCallback(() => {
    capturePageOpener();
    setIsBulkModalOpen(false);
    setIsOrderPreviewOpen(false);
    setIsCartOpen(true);
  }, [capturePageOpener]);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const openBulkModal = useCallback(
    (prefill?: BulkModalPrefill) => {
      capturePageOpener();
      setIsCartOpen(false);
      setIsOrderPreviewOpen(false);
      setBulkPrefill(prefill ?? null);
      setIsBulkModalOpen(true);
    },
    [capturePageOpener]
  );

  const closeBulkModal = useCallback(() => {
    setIsBulkModalOpen(false);
  }, []);

  const openOrderPreview = useCallback(() => {
    capturePageOpener();
    setIsCartOpen(false);
    setIsBulkModalOpen(false);
    setIsOrderPreviewOpen(true);
  }, [capturePageOpener]);

  const closeOrderPreview = useCallback(() => {
    setIsOrderPreviewOpen(false);
  }, []);

  const addVariantToCart = useCallback(
    (
      variant: ProductVariant,
      packSize: PackSize,
      sweetener: SweetenerChoice
    ) => {
      capturePageOpener();
      const unitPrice = packSize === 20 ? variant.price20 : variant.price10;
      const weightGrams =
        packSize === 20
          ? BRAND_CONFIG.pack20WeightGrams
          : BRAND_CONFIG.pack10WeightGrams;
      const lineKey = `${variant.id}::${packSize}::${sweetener}`;

      updatePersistedCart((prev) => {
        const existing = prev.items.find((item) => item.lineKey === lineKey);
        const nextItems = existing
          ? prev.items.map((item) =>
              item.lineKey === lineKey
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          : [
              ...prev.items,
              {
                lineKey,
                kind: "variant" as const,
                variantId: variant.id,
                name: variant.name,
                image: variant.image,
                packSize,
                sweetener,
                unitPrice,
                quantity: 1,
                weightGrams,
                containsKova: variant.slug === "kova",
              },
            ];
        return { ...prev, items: nextItems };
      });
      setIsCartOpen(true);
    },
    [capturePageOpener]
  );

  const addRoyalBoxToCart = useCallback(
    (params: {
      chambers: [
        RoyalChamberOption,
        RoyalChamberOption,
        RoyalChamberOption,
        RoyalChamberOption,
      ];
      sleeveOption: SleeveOption;
      sleeveText: string;
      gstRequired: boolean;
    }) => {
      capturePageOpener();
      const trimmedSleeve = params.sleeveText.trim();
      const lineKey = `royal-assorted-20::${params.chambers.join(",")}::${params.sleeveOption}::${params.gstRequired ? "gst" : "std"}::${trimmedSleeve}`;
      const containsKova = params.chambers.includes("kova");

      updatePersistedCart((prev) => {
        const existing = prev.items.find((item) => item.lineKey === lineKey);
        const nextItems = existing
          ? prev.items.map((item) =>
              item.lineKey === lineKey
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          : [
              ...prev.items,
              {
                lineKey,
                kind: "royal-box" as const,
                variantId: "royal-assorted-20",
                name: "The Royal Assorted Gift Box",
                image: "/images/landing/royal-assortment.webp",
                packSize: 20 as const,
                sweetener: "Signature" as const,
                unitPrice: BRAND_CONFIG.royalBoxPriceInr,
                quantity: 1,
                weightGrams: BRAND_CONFIG.royalBoxWeightGrams,
                containsKova,
                royalChambers: params.chambers,
                sleeveOption: params.sleeveOption,
                sleeveText: trimmedSleeve,
                gstRequired: params.gstRequired,
              },
            ];
        return { ...prev, items: nextItems };
      });
      setIsCartOpen(true);
    },
    [capturePageOpener]
  );

  const updateItemQuantity = useCallback((lineKey: string, delta: number) => {
    updatePersistedCart((prev) => ({
      ...prev,
      items: prev.items
        .map((item) =>
          item.lineKey === lineKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0),
    }));
  }, []);

  const removeItem = useCallback((lineKey: string) => {
    updatePersistedCart((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.lineKey !== lineKey),
    }));
  }, []);

  const clearCart = useCallback(() => {
    updatePersistedCart(() => ({ items: [], giftNote: "" }));
  }, []);

  const derived = useMemo(() => {
    let subtotal = 0;
    let totalBoxesCount = 0;
    let totalPiecesCount = 0;
    let totalWeightGrams = 0;
    let hasKovaInCart = false;

    for (const item of items) {
      subtotal += item.unitPrice * item.quantity;
      totalBoxesCount += item.quantity;
      totalPiecesCount += item.packSize * item.quantity;
      totalWeightGrams += item.weightGrams * item.quantity;
      if (item.containsKova) hasKovaInCart = true;
    }

    const shippingFee =
      subtotal === 0
        ? 0
        : subtotal >= BRAND_CONFIG.freeShippingThresholdInr
          ? 0
          : BRAND_CONFIG.flatShippingInr;
    const totalAmount = subtotal + shippingFee;
    const amountToFreeShipping = Math.max(
      0,
      BRAND_CONFIG.freeShippingThresholdInr - subtotal
    );
    const freeShippingProgressPct =
      subtotal === 0
        ? 0
        : Math.min(
            100,
            Math.round((subtotal / BRAND_CONFIG.freeShippingThresholdInr) * 100)
          );
    const exportReady = totalWeightGrams >= BRAND_CONFIG.exportMinWeightGrams;

    return {
      subtotal,
      shippingFee,
      totalAmount,
      totalBoxesCount,
      totalPiecesCount,
      totalWeightGrams,
      amountToFreeShipping,
      freeShippingProgressPct,
      exportReady,
      hasKovaInCart,
    };
  }, [items]);

  const value = useMemo<StoreContextValue>(
    () => ({
      items,
      giftNote,
      isHydrated,
      isCartOpen,
      isBulkModalOpen,
      isOrderPreviewOpen,
      bulkPrefill,
      ...derived,
      setGiftNote,
      openCart,
      closeCart,
      openBulkModal,
      closeBulkModal,
      openOrderPreview,
      closeOrderPreview,
      addVariantToCart,
      addRoyalBoxToCart,
      updateItemQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      giftNote,
      isHydrated,
      isCartOpen,
      isBulkModalOpen,
      isOrderPreviewOpen,
      bulkPrefill,
      derived,
      setGiftNote,
      openCart,
      closeCart,
      openBulkModal,
      closeBulkModal,
      openOrderPreview,
      closeOrderPreview,
      addVariantToCart,
      addRoyalBoxToCart,
      updateItemQuantity,
      removeItem,
      clearCart,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside <StoreProvider>");
  }
  return ctx;
}

export type { BulkQuotePayload };

import type { CartLineItem } from "@/types/store";

const CART_STORAGE_KEY = "rekuya_cart_v1";

export interface PersistedCartState {
  items: CartLineItem[];
  giftNote: string;
}

export const EMPTY_CART_STATE: PersistedCartState = {
  items: [],
  giftNote: "",
};

let cachedRaw: string | null = null;
let cachedState: PersistedCartState = EMPTY_CART_STATE;
const listeners = new Set<() => void>();

export function getServerCartSnapshot(): PersistedCartState {
  return EMPTY_CART_STATE;
}

export function getClientCartSnapshot(): PersistedCartState {
  if (typeof window === "undefined") {
    return EMPTY_CART_STATE;
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedState;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedState = EMPTY_CART_STATE;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedCartState>;
    if (!Array.isArray(parsed.items)) {
      cachedState = EMPTY_CART_STATE;
      return cachedState;
    }
    cachedState = {
      items: parsed.items,
      giftNote: typeof parsed.giftNote === "string" ? parsed.giftNote : "",
    };
    return cachedState;
  } catch {
    return EMPTY_CART_STATE;
  }
}

export function updatePersistedCart(
  updater: (prev: PersistedCartState) => PersistedCartState
): void {
  if (typeof window === "undefined") return;
  const next = updater(getClientCartSnapshot());
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedState = next;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, raw);
  } catch {
    // Ignore quota/private-browsing errors cleanly
  }
  listeners.forEach((listener) => listener());
}

export function subscribeCartStore(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === CART_STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

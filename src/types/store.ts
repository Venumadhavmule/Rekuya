export type CollectionTier =
  | "all"
  | "heritage"
  | "royal"
  | "fusion";

export type VariantSlug =
  | "sugar"
  | "bellam"
  | "dry-fruit"
  | "kaju"
  | "badam"
  | "pista"
  | "elachi-saffron"
  | "chocolate"
  | "oreo"
  | "boost-horlicks"
  | "gulkand"
  | "kova";

export type SweetenerChoice = "Bellam" | "Sugar" | "Signature";

export type PackSize = 10 | 20;

export type RoyalChamberOption = VariantSlug | "badam-pista";

export type SleeveOption =
  | "Standard Gold-Foil Keepsake"
  | "Custom Wedding Name Sleeve"
  | "Corporate Logo Sleeve";

export interface ProductVariant {
  id: string;
  slug: VariantSlug;
  numberLabel: string;
  name: string;
  shortName: string;
  tier: Exclude<CollectionTier, "all">;
  tierLabel: string;
  ingredientsHook: string;
  price10: number;
  price20: number;
  badge?: string;
  hasSweetenerToggle: boolean;
  defaultSweetener: SweetenerChoice;
  sweetnessLevel: string;
  crunchLevel: string;
  shelfLifeDays: string;
  isShortShelfLife?: boolean;
  freshnessNotice?: string;
  accentHex: string;
  secondaryHex: string;
  tintHex: string;
  glowRgba: string;
  image: string;
  alt: string;
}

export type CartItemKind = "variant" | "royal-box";

export interface CartLineItem {
  lineKey: string;
  kind: CartItemKind;
  variantId: string;
  name: string;
  image: string;
  packSize: PackSize;
  sweetener: SweetenerChoice;
  unitPrice: number;
  quantity: number;
  weightGrams: number;
  containsKova: boolean;
  royalChambers?: [
    RoyalChamberOption,
    RoyalChamberOption,
    RoyalChamberOption,
    RoyalChamberOption,
  ];
  sleeveOption?: SleeveOption;
  sleeveText?: string;
  gstRequired?: boolean;
}

export type BulkOccasion =
  | "Wedding Return Gifts"
  | "Corporate Diwali / Event"
  | "International Export"
  | "Family Celebration";

export type BulkQuantityTier =
  | "25 Boxes"
  | "50 Boxes"
  | "100 Boxes"
  | "250+ Boxes";

export interface BulkQuotePayload {
  occasion: BulkOccasion;
  quantity: BulkQuantityTier;
  preferredFlavors: string[];
  cityOrCountry: string;
  customSleeve: boolean;
  gstInvoice: boolean;
  sampleBox: boolean;
  notes: string;
}

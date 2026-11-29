export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const HEADER_NAV_ITEMS: readonly NavItem[] = [
  { label: "The Craft", href: "#craft-sequence", sectionId: "craft-sequence" },
  { label: "12 Flavors", href: "#flavor-showcase", sectionId: "flavor-showcase" },
  { label: "Royal Box", href: "#royal-gift-box", sectionId: "royal-gift-box" },
  { label: "Artisans", href: "#artisan-story", sectionId: "artisan-story" },
  { label: "Bulk & Export", href: "#bulk-export", sectionId: "royal-gift-box" },
] as const;

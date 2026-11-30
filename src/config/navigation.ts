export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const HEADER_NAV_ITEMS: readonly NavItem[] = [
  { label: "The Craft", href: "#craft-sequence", sectionId: "craft-sequence" },
  { label: "Flavors", href: "#flavor-showcase", sectionId: "flavor-showcase" },
  { label: "Gift Boxes", href: "#royal-gift-box", sectionId: "royal-gift-box" },
  { label: "Our Story", href: "#artisan-story", sectionId: "artisan-story" },
  { label: "Bulk & Export", href: "#bulk-export", sectionId: "bulk-export" },
] as const;

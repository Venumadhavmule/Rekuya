export interface TrustPillar {
  id: string;
  iconName: "award" | "droplets" | "leaf" | "shieldCheck";
  eyebrow: string;
  title: string;
  description: string;
}

export const TRUST_PILLARS: readonly TrustPillar[] = [
  {
    id: "gi-tagged",
    iconName: "award",
    eyebrow: "2023 GI-TAGGED HERITAGE",
    title: "Direct From Atreyapuram",
    description:
      "Handcrafted exclusively by veteran women artisans in Atreyapuram & Rajahmundry—never warehouse-aged stock.",
  },
  {
    id: "pure-ghee",
    iconName: "droplets",
    iconNameAlt: undefined,
    eyebrow: "PURITY PROMISE",
    title: "100% Pure Cow Ghee",
    description:
      "Slow-clarified desi cow ghee only. Strictly 0% vanaspati, 0% dalda, and 0% refined palm oil.",
  },
  {
    id: "zero-preservatives",
    iconName: "leaf",
    eyebrow: "MADE TO ORDER",
    title: "Zero Preservatives",
    description:
      "Stone-ground Konaseema Jaya rice, unrefined palm jaggery, and dry fruits folded fresh upon your order.",
  },
  {
    id: "zero-crumble",
    iconName: "shieldCheck",
    eyebrow: "TRANSIT GUARANTEE",
    title: "Zero-Crumble Shield",
    description:
      "3-layer butter-paper, molded cavity tray, and rigid box armor backed by our full breakage replacement guarantee.",
  },
] as readonly (TrustPillar & { iconNameAlt?: never })[];

export interface PackagingTier {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  specTag: string;
}

export const PACKAGING_TIERS: readonly PackagingTier[] = [
  {
    step: "LAYER 01",
    title: "Individual Butter-Paper Collar",
    subtitle: "Aroma-Locked Moisture Barrier",
    description:
      "Each crisp roll is cradled in food-grade unbleached parchment butter paper to lock in warm ghee aroma and lock out coastal humidity.",
    specTag: "Food-Grade Parchment • Anti-Humidity Seal",
  },
  {
    step: "LAYER 02",
    title: "Precision-Molded Cavity Tray",
    subtitle: "Zero Side-to-Side Movement",
    description:
      "Custom form-fitted slots suspend every cylinder independently so zero stacking weight ever presses on delicate paper-thin edges.",
    specTag: "10-Slot Immobilizing Cradle",
  },
  {
    step: "LAYER 03",
    title: "Rigid Heirloom Box + Corrugated Armor",
    subtitle: "Pan-India & Global Air Transit Ready",
    description:
      "Thick keepsake box sealed inside a double-wall corrugated shipper with corner shock absorbers—covered 100% by our Zero-Crumble Guarantee.",
    specTag: "Zero-Crumble Replacement Guarantee",
  },
] as const;

export interface ArtisanStat {
  id: string;
  numericTarget: number | null;
  displayFinal: string;
  suffix: string;
  label: string;
  detail: string;
}

export const ARTISAN_STATS: readonly ArtisanStat[] = [
  {
    id: "heritage-years",
    numericTarget: 400,
    displayFinal: "400+",
    suffix: "+",
    label: "Years of Craft Heritage",
    detail: "Passed down across generations of Konaseema households.",
  },
  {
    id: "women-artisans",
    numericTarget: 100,
    displayFinal: "100%",
    suffix: "%",
    label: "Women-Artisan Handfolded",
    detail: "Direct fair-trade partnerships in Atreyapuram & Rajahmundry.",
  },
  {
    id: "zero-preservatives",
    numericTarget: null,
    displayFinal: "0%",
    suffix: "%",
    label: "Preservatives or Palm Oil",
    detail: "Only Jaya rice, pure cow ghee, organic jaggery, and nuts.",
  },
  {
    id: "dispatch-window",
    numericTarget: 24,
    displayFinal: "24 Hr",
    suffix: " Hr",
    label: "Fold-to-Dispatch Window",
    detail: "Made to order and shipped express across India & worldwide.",
  },
] as const;

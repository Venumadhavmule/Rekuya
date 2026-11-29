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
      "Handfolded in Atreyapuram by women artisans—never warehouse stock.",
  },
  {
    id: "pure-ghee",
    iconName: "droplets",
    iconNameAlt: undefined,
    eyebrow: "PURITY PROMISE",
    title: "100% Pure Cow Ghee",
    description:
      "Clarified desi cow ghee only. Zero vanaspati or palm oil.",
  },
  {
    id: "zero-preservatives",
    iconName: "leaf",
    eyebrow: "MADE TO ORDER",
    title: "Zero Preservatives",
    description:
      "Konaseema Jaya rice, organic bellam & nuts folded fresh per order.",
  },
  {
    id: "zero-crumble",
    iconName: "shieldCheck",
    eyebrow: "TRANSIT GUARANTEE",
    title: "Zero-Crumble Shield",
    description:
      "3-layer cavity armor backed by free breakage replacement.",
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
      "Food-grade parchment wraps each roll to seal warm ghee aroma and block coastal humidity.",
    specTag: "Food-Grade Parchment • Anti-Humidity Seal",
  },
  {
    step: "LAYER 02",
    title: "Precision-Molded Cavity Tray",
    subtitle: "Zero Side-to-Side Movement",
    description:
      "Form-fitted individual slots suspend every cylinder so zero pieces collide or rub.",
    specTag: "10-Slot Immobilizing Cradle",
  },
  {
    step: "LAYER 03",
    title: "Rigid Heirloom Box + Corrugated Armor",
    subtitle: "Pan-India & Global Air Transit Ready",
    description:
      "Keepsake box inside a double-wall corner-cushioned shipper—100% covered against transit damage.",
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
    detail: "Passed across Konaseema artisan families.",
  },
  {
    id: "women-artisans",
    numericTarget: 100,
    displayFinal: "100%",
    suffix: "%",
    label: "Women-Artisan Handfolded",
    detail: "Direct Atreyapuram & Rajahmundry households.",
  },
  {
    id: "zero-preservatives",
    numericTarget: null,
    displayFinal: "0%",
    suffix: "%",
    label: "Preservatives or Palm Oil",
    detail: "Jaya rice, pure cow ghee, bellam & nuts only.",
  },
  {
    id: "dispatch-window",
    numericTarget: 24,
    displayFinal: "24 Hr",
    suffix: " Hr",
    label: "Fold-to-Dispatch Window",
    detail: "Folded fresh to order; express dispatched.",
  },
] as const;

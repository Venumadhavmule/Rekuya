export interface CraftActSpec {
  stepNumber: number;
  code: string;
  side: "left" | "right";
  label:
    | "kunda"
    | "spread"
    | "fibre"
    | "peel"
    | "ghee-base"
    | "filling"
    | "layer-roll"
    | "box";
  shortTitle: string;
  title: string;
  description: string;
}

export const CRAFT_ACTS: readonly CraftActSpec[] = [
  {
    stepNumber: 1,
    code: "01",
    side: "left",
    label: "kunda",
    shortTitle: "Earthen Hearth",
    title: "The Kunda Rises",
    description:
      "An inverted clay pot warms steadily over crackling woodfire embers.",
  },
  {
    stepNumber: 2,
    code: "02",
    side: "left",
    label: "spread",
    shortTitle: "Cotton Cloth",
    title: "Cloth Batter Sweep",
    description:
      "An artisan sweeps a cloth soaked in thin rice batter across the hot dome.",
  },
  {
    stepNumber: 3,
    code: "03",
    side: "left",
    label: "fibre",
    shortTitle: "Starch Lace",
    title: "Fibrous Reku Forms",
    description:
      "Heat flashes away moisture, spinning the batter into lacy white rice fibres.",
  },
  {
    stepNumber: 4,
    code: "04",
    side: "left",
    label: "peel",
    shortTitle: "Hand Lift",
    title: "Peeling by Hand",
    description:
      "Once the rim whispers free, the artisan lifts the warm paper sheet intact.",
  },
  {
    stepNumber: 5,
    code: "05",
    side: "right",
    label: "ghee-base",
    shortTitle: "First Coat",
    title: "Ghee on the Base",
    description:
      "Pure melted cow ghee is brushed lightly across the bare translucent sheet.",
  },
  {
    stepNumber: 6,
    code: "06",
    side: "right",
    label: "filling",
    shortTitle: "Jaggery & Nuts",
    title: "Bellam, Nuts & Ghee",
    description:
      "Finely grated palm bellam and ghee-roasted cashew, almond & pistachio crumble meet a warm ghee drizzle.",
  },
  {
    stepNumber: 7,
    code: "07",
    side: "right",
    label: "layer-roll",
    shortTitle: "Second Reku",
    title: "Layer, Tuck & Roll",
    description:
      "A second delicate sheet seals the bed as skilled fingers fold the hems and coil it tight.",
  },
  {
    stepNumber: 8,
    code: "08",
    side: "right",
    label: "box",
    shortTitle: "Tenth Slot",
    title: "Into the Keepsake Box",
    description:
      "The finished Poothareku takes its place as the tenth roll in our protective tray.",
  },
] as const;

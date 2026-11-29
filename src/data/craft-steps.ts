export interface CraftActSpec {
  stepNumber: number;
  code: string;
  label: "kunda" | "peel" | "fill" | "layer" | "roll" | "box";
  shortTitle: string;
  eyebrow: string;
  title: string;
  description: string;
  ingredientMeter: string;
}

export const CRAFT_ACTS: readonly CraftActSpec[] = [
  {
    stepNumber: 1,
    code: "01",
    label: "kunda",
    shortTitle: "Inverted Kunda",
    eyebrow: "01 / THE INVERTED KUNDA",
    title: "Wood-Fired Clay & Jaya Rice",
    description:
      "Soaked Konaseema MTU-3626 Jaya rice batter is swept silk-thin across a palm-hot inverted earthen kunda with a folded cotton cloth.",
    ingredientMeter: "MTU-3626 Jaya Rice Batter • Wood-Heated Clay",
  },
  {
    stepNumber: 2,
    code: "02",
    label: "peel",
    shortTitle: "Silk-Thin Peel",
    eyebrow: "02 / THE SILK-THIN PEEL",
    title: "Lifted in Seconds Unbroken",
    description:
      "The exact instant the outer edges curl translucent—less than ten seconds on the dome—master artisans lift the paper-thin reku onto cool marble.",
    ingredientMeter: "0.2 mm Translucent Reku • Finger-Peeled",
  },
  {
    stepNumber: 3,
    code: "03",
    label: "fill",
    shortTitle: "Ghee & Nuts",
    eyebrow: "03 / MOLTEN GHEE, BELLAM & NUTS",
    title: "Zero Palm Oil. Zero Shortcuts.",
    description:
      "Warm clarified desi cow ghee brushes across the parchment, dusted generously with unrefined organic Konaseema jaggery, cashews, almonds, and pistachios.",
    ingredientMeter: "100% Pure Cow Ghee • Organic Bellam & Roasted Nuts",
  },
  {
    stepNumber: 4,
    code: "04",
    label: "layer",
    shortTitle: "Double Sheet",
    eyebrow: "04 / DOUBLE-LAYERED CRUNCH",
    title: "Sealed Inside Twin Rice Walls",
    description:
      "A second wafer-thin rice sheet settles delicately over the filling, kissed with warm ghee so every bite shatters crisp then melts on the tongue.",
    ingredientMeter: "Twin Reku Walls • Aroma-Locked Ghee Glaze",
  },
  {
    stepNumber: 5,
    code: "05",
    label: "roll",
    shortTitle: "Artisan Fold",
    eyebrow: "05 / THE ARTISAN FOLD",
    title: "Tucked & Rolled by Hand",
    description:
      "Both hems tuck neatly inward so zero nut dust escapes; practiced fingertips roll the parcel into a tight, golden-flecked cylinder—never machine-pressed.",
    ingredientMeter: "Double-Tucked Hems • Hand-Rolled Tension",
  },
  {
    stepNumber: 6,
    code: "06",
    label: "box",
    shortTitle: "Final 10th Slot",
    eyebrow: "06 / THE FINAL OPEN SLOT",
    title: "Batch Fresh • 10 / 10 Complete",
    description:
      "Nine butter-paper-collared rolls rest inside our molded keepsake cavity tray. Your freshly folded roll glides into the final tenth slot for 24-hour dispatch.",
    ingredientMeter: "9/10 -> 10/10 Sealed • 3-Layer Zero-Crumble Box",
  },
] as const;

export interface CraftActSpec {
  stepNumber: number;
  code: string;
  label: "kunda" | "peel" | "fill" | "layer" | "roll" | "box";
  shortTitle: string;
  title: string;
  description: string;
}

export const CRAFT_ACTS: readonly CraftActSpec[] = [
  {
    stepNumber: 1,
    code: "01",
    label: "kunda",
    shortTitle: "The kunda",
    title: "It starts with a clay pot.",
    description:
      "An artisan sweeps a cloth dipped in rice batter over the curve of a hot, inverted earthen kunda. The coat sets as thin as paper.",
  },
  {
    stepNumber: 2,
    code: "02",
    label: "peel",
    shortTitle: "The first sheet",
    title: "Lift the reku.",
    description:
      "As the edge lifts, the artisan peels the translucent rice sheet by hand and lays it flat. This first sheet is called a reku.",
  },
  {
    stepNumber: 3,
    code: "03",
    label: "fill",
    shortTitle: "Ghee, bellam & nuts",
    title: "Ghee first. Then the filling.",
    description:
      "Warm ghee brushes across the bare sheet. Crumbled bellam jaggery follows, then chopped cashews, almonds and pistachios.",
  },
  {
    stepNumber: 4,
    code: "04",
    label: "layer",
    shortTitle: "The second sheet",
    title: "One more layer.",
    description:
      "A second translucent reku settles over the filling. A lighter touch of ghee and chopped nuts gives the finished roll its layered crunch.",
  },
  {
    stepNumber: 5,
    code: "05",
    label: "roll",
    shortTitle: "The fold",
    title: "Tuck, then roll.",
    description:
      "The sides fold inward to hold the filling. The layered sheet rolls from the bottom edge into a tight poothareku.",
  },
  {
    stepNumber: 6,
    code: "06",
    label: "box",
    shortTitle: "The tenth slot",
    title: "Ten in the box.",
    description:
      "Nine rolls are already nestled in the Rekuya tray. The one you watched take shape settles into the final slot.",
  },
] as const;

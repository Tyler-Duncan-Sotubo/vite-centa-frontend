export type SolutionKey =
  | "owners"
  | "hr"
  | "spreadsheets"
  | "branches"
  | "shops"
  | "media"
  | "restaurants"
  | "offices";

type Solution = {
  name: string;
  href: string;
  /** Page background, and the text colour that reads well on it. */
  tint: string;
  tintInk: string;
};

export const SOLUTIONS: Record<SolutionKey, Solution> = {
  owners: { name: "Business owners", href: "/solutions/business-owners", tint: "#dcecee", tintInk: "#35505a" },
  hr: { name: "HR managers", href: "/solutions/hr-managers", tint: "#ece8ff", tintInk: "#463d72" },
  spreadsheets: { name: "Moving off spreadsheets", href: "/solutions/moving-off-spreadsheets", tint: "#dcf1e4", tintInk: "#2c5040" },
  branches: { name: "More than one branch", href: "/solutions/more-than-one-branch", tint: "#d9e7ff", tintInk: "#2f4668" },
  shops: { name: "Shops and retail", href: "/solutions/shops-and-retail", tint: "#ffedc4", tintInk: "#5a4310" },
  media: { name: "Media and entertainment", href: "/solutions/media-and-entertainment", tint: "#ffdfe0", tintInk: "#6b3038" },
  restaurants: { name: "Restaurants and hotels", href: "/solutions/restaurants-and-hotels", tint: "#ffe3d3", tintInk: "#5a3a28" },
  offices: { name: "Offices and agencies", href: "/solutions/offices-and-agencies", tint: "#d9d0ff", tintInk: "#3a3169" },
};

export const SOLUTION_LIST = Object.values(SOLUTIONS);

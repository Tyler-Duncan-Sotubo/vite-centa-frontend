export type ProductKey =
  | "people"
  | "time"
  | "hiring"
  | "growth"
  | "learning"
  | "culture"
  | "pay"
  | "app";

type Product = {
  name: string;
  href: string;
  /** Page background, and the text colour that reads well on it. */
  tint: string;
  tintInk: string;
  /** Lighter tint for small tiles, where the page colour is strong. */
  tile: string;
};

export const PRODUCTS: Record<ProductKey, Product> = {
  people: { name: "People", href: "/products/people", tint: "#ffe3d3", tintInk: "#5a3a28", tile: "#ffe3d3" },
  time: { name: "Time", href: "/products/time", tint: "#ece8ff", tintInk: "#463d72", tile: "#ece8ff" },
  hiring: { name: "Hiring", href: "/products/hiring", tint: "#dcf1e4", tintInk: "#2c5040", tile: "#dcf1e4" },
  growth: { name: "Growth", href: "/products/performance", tint: "#d9e7ff", tintInk: "#2f4668", tile: "#d9e7ff" },
  learning: { name: "Learning", href: "/products/learning", tint: "#ffdfe0", tintInk: "#6b3038", tile: "#ffdfe0" },
  culture: { name: "Culture", href: "/products/culture", tint: "#ffb54d", tintInk: "#4a3000", tile: "#ffedc4" },
  pay: { name: "Pay", href: "/products/payroll", tint: "#dcecee", tintInk: "#35505a", tile: "#dcecee" },
  app: { name: "Phone app", href: "/products/phone-app", tint: "#d9d0ff", tintInk: "#3a3169", tile: "#ece8ff" },
};

export const PRODUCT_LIST = Object.values(PRODUCTS);

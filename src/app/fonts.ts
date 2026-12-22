import localFont from "next/font/local";

const figtree = localFont({
  src: "./fonts/figtree.woff2",
  weight: "300 900",
  variable: "--font-figtree",
  display: "swap",
});

const bricolage = localFont({
  src: "./fonts/bricolage.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
  display: "swap",
});

/** Only used for the naira sign, which neither file above contains. */
const naira = localFont({
  src: "./fonts/bricolage-naira.woff2",
  weight: "200 800",
  variable: "--font-naira",
  display: "swap",
  adjustFontFallback: false,
  // Most pages have no naira sign, so it isn’t worth fetching ahead of time.
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+20A6" }],
});

export const fontVariables = `${figtree.variable} ${bricolage.variable} ${naira.variable}`;

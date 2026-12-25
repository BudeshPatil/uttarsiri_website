import localFont from "next/font/local";

export const body = localFont({
  src: "../fonts/dm-sans-latin.woff2",
  variable: "--font-body",
  weight: "400 700",
  display: "swap",
});

export const kannada = localFont({
  src: "../fonts/noto-sans-kannada.woff2",
  variable: "--font-kn",
  weight: "400 700",
  display: "swap",
  adjustFontFallback: false,
});

export const hindi = localFont({
  src: "../fonts/noto-sans-devanagari.woff2",
  variable: "--font-hi",
  weight: "400 700",
  display: "swap",
  adjustFontFallback: false,
});

/** Agriox-inspired display face for English headings. */
export const display = localFont({
  src: [
    { path: "../fonts/averia-sans-libre-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/averia-sans-libre-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-averia",
  display: "swap",
});

export const script = localFont({
  src: "../fonts/shadows-into-light-latin.woff2",
  variable: "--font-hand",
  weight: "400",
  display: "swap",
});

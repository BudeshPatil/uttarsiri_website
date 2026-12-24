/** Central paths for Uttar Siri logo & icon assets under /public */

export const BRAND = {
  name: "Uttar Siri",
  nameUpper: "UTTAR SIRI",
  tagline: "Freshness Delivered to Your Doorstep",
  colors: {
    heritageGreen: "#0e782c",
    forest: "#334b35",
    deepGreen: "#334b35",
    olive: "#6d8c54",
    harvestGold: "#f1cf69",
    sunOrange: "#f1cf69",
    charcoal: "#334b35",
    cream: "#f7f3e8",
  },
  logo: {
    /** White wordmark — use on dark surfaces */
    horizontalDark: "/logo/wordmark/horizontal/uttar-siri-horizontal-dark.png",
    /** Green wordmark on cream plate — light surfaces */
    horizontalLight: "/logo/wordmark/horizontal/uttar-siri-horizontal-light.png",
    /** Green wordmark, transparent plate — preferred for light headers */
    horizontalTransparent: "/logo/wordmark/horizontal/uttar-siri-horizontal-transparent.png",
    horizontalMonoGreen: "/logo/wordmark/horizontal/uttar-siri-horizontal-mono-green.png",
    horizontalMonoWhite: "/logo/wordmark/horizontal/uttar-siri-horizontal-mono-white.png",
    stackedDark: "/logo/wordmark/stacked/uttar-siri-stacked-dark.png",
    stackedLight: "/logo/wordmark/stacked/uttar-siri-stacked-light.png",
    symbol: "/logo/symbol/transparent/uttar-siri-symbol-128x128.png",
    symbol64: "/logo/symbol/transparent/uttar-siri-symbol-64x64.png",
    symbol192: "/logo/symbol/transparent/uttar-siri-symbol-192x192.png",
    symbol512: "/logo/symbol/transparent/uttar-siri-symbol-512x512.png",
  },
  favicon: {
    ico: "/logo/favicons/favicon.ico",
    png16: "/logo/favicons/favicon-16x16.png",
    png32: "/logo/favicons/favicon-32x32.png",
    png48: "/logo/favicons/favicon-48x48.png",
    png96: "/logo/favicons/favicon-96x96.png",
    apple180: "/logo/favicons/favicon-180x180.png",
    png192: "/logo/favicons/favicon-192x192.png",
    png512: "/logo/favicons/favicon-512x512.png",
  },
  pwa: {
    icon192: "/icons/pwa/uttar-siri-pwa-192x192.png",
    icon512: "/icons/pwa/uttar-siri-pwa-512x512.png",
  },
  icon: {
    green64: "/icons/monochrome/green/uttar-siri-icon-mono-green-64x64.png",
    green128: "/icons/monochrome/green/uttar-siri-icon-mono-green-128x128.png",
    gold64: "/icons/monochrome/gold/uttar-siri-icon-mono-gold-64x64.png",
  },
} as const;

export default BRAND;

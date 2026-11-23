import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";
import { BRAND } from "@/constants/brand";
import { SEO } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: SEO.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: BRAND.colors.cream,
    theme_color: BRAND.colors.heritageGreen,
    icons: [
      { src: BRAND.pwa.icon192, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: BRAND.pwa.icon512, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: BRAND.favicon.png192, sizes: "192x192", type: "image/png" },
      { src: BRAND.favicon.png512, sizes: "512x512", type: "image/png" },
    ],
  };
}

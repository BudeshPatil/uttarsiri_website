import { OG_SIZE, renderOgImage } from "@/lib/og-image";
import { SEO } from "@/lib/seo";

export const alt = SEO.ogImageAlt;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "North Karnataka groceries",
    title: "Discover the authentic taste of traditional grains, millets and regional specialities.",
    footer: "English · ಕನ್ನಡ · हिन्दी",
  });
}

import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/constants/brand";

type BrandLogoProps = {
  href?: string;
  /** light = white wordmark for dark surfaces; dark = green wordmark for light surfaces */
  tone?: "light" | "dark";
  /** Show symbol only (compact) */
  symbolOnly?: boolean;
  className?: string;
  priority?: boolean;
  /** CSS display height in px */
  height?: number;
};

const WORDMARK_RATIO = 1800 / 520;

export default function BrandLogo({
  href,
  tone = "dark",
  symbolOnly = false,
  className = "",
  priority = false,
  height = 44,
}: BrandLogoProps) {
  const src = symbolOnly
    ? BRAND.logo.symbol
    : tone === "light"
      ? BRAND.logo.horizontalMonoWhite
      : BRAND.logo.horizontalTransparent;

  // Request 2x pixels so the mark stays sharp on retina screens.
  const renderHeight = Math.round(height * 2);
  const renderWidth = symbolOnly
    ? renderHeight
    : Math.round(renderHeight * WORDMARK_RATIO);
  const displayWidth = symbolOnly ? height : Math.round(height * WORDMARK_RATIO);

  const image = (
    <Image
      src={src}
      alt={BRAND.name}
      width={renderWidth}
      height={renderHeight}
      quality={100}
      sizes={`${displayWidth}px`}
      className={`block h-auto w-auto max-w-full object-contain object-left ${className}`}
      style={{
        height,
        width: "auto",
        maxHeight: height,
        maxWidth: symbolOnly ? height : Math.min(220, displayWidth),
      }}
      priority={priority}
    />
  );

  if (!href) return image;
  return (
    <Link href={href} className="inline-flex shrink-0 items-center" aria-label={BRAND.name}>
      {image}
    </Link>
  );
}

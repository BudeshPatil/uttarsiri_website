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
  height?: number;
};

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
      ? BRAND.logo.horizontalMonoWhite /* white mark — dark surfaces */
      : BRAND.logo.horizontalTransparent; /* green mark — light surfaces */

  const width = symbolOnly ? height : Math.round(height * 4.2);

  const image = (
    <Image
      src={src}
      alt={BRAND.name}
      width={width}
      height={height}
      className={`block h-auto w-auto max-w-full object-contain object-left ${className}`}
      style={{
        height,
        width: "auto",
        maxHeight: height,
        maxWidth: symbolOnly ? height : Math.min(200, width),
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

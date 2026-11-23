"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { LocalizedProduct } from "@/types/commerce";
import { formatInr, lowestPrice, primaryVariant } from "@/services/commerce.service";
import { getMediaUrl } from "@/lib/utils";
import { useShop } from "@/contexts/ShopContext";

export default function ProductCard({
  product,
  locale,
  dict,
}: {
  product: LocalizedProduct;
  locale: Locale;
  dict: Dictionary;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const variant = primaryVariant(product);
  const price = lowestPrice(product);
  const image = product.product_images?.[0];
  const inStock = Boolean(variant && variant.stock_quantity > 0 && variant.status !== "out_of_stock");
  const href = `/${locale}/product/${product.product_slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={href} className="relative aspect-[4/3] overflow-hidden bg-[var(--surface)]">
        {image ? (
          <Image
            src={getMediaUrl(image)}
            alt={product.name || product.name_en}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width:768px) 50vw, 25vw"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-green-50 to-amber-50 text-sm text-[var(--muted)]">
            Uttar Siri
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link href={href} className="font-display text-base font-semibold text-[var(--foreground)] hover:text-[var(--primary)]">
              {product.name || product.name_en}
            </Link>
            {variant ? (
              <p className="mt-1 text-xs text-[var(--muted)]">
                {variant.weight} {variant.unit}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            aria-label={dict.product.wishlist}
            onClick={() => toggleWishlist(product)}
            className="rounded-full p-2 text-[var(--muted)] hover:bg-green-50 hover:text-[var(--primary)]"
          >
            <Heart className={`h-4 w-4 ${isWishlisted(product.product_id) ? "fill-red-500 text-red-500" : ""}`} />
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          <div>
            <p className="text-lg font-semibold text-[var(--primary)]">
              {price == null ? "—" : `${dict.shop.from} ${formatInr(price, dict.common.currency)}`}
            </p>
            <p className={`text-xs ${inStock ? "text-green-700" : "text-red-600"}`}>
              {inStock ? dict.shop.inStock : dict.shop.outOfStock}
            </p>
          </div>
          <button
            type="button"
            disabled={!variant || !inStock}
            onClick={() => variant && addToCart(product, variant)}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)] px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {dict.shop.addToCart}
          </button>
        </div>
      </div>
    </article>
  );
}

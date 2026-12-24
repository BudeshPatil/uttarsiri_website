"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { LocalizedProduct, ProductVariant } from "@/types/commerce";
import { formatInr } from "@/services/commerce.service";
import { getMediaUrl } from "@/lib/utils";
import { useShop } from "@/contexts/ShopContext";

export default function ProductDetailClient({
  product,
  locale,
  dict,
}: {
  product: LocalizedProduct;
  locale: Locale;
  dict: Dictionary;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const variants = useMemo(
    () => (product.variants || []).filter((variant) => variant.status !== "inactive"),
    [product.variants],
  );
  const [activeVariant, setActiveVariant] = useState<ProductVariant | null>(variants[0] || null);
  const [activeImage, setActiveImage] = useState(0);
  const images = product.product_images?.length ? product.product_images : [];
  const inStock = Boolean(
    activeVariant && activeVariant.stock_quantity > 0 && activeVariant.status !== "out_of_stock",
  );

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
          {images[activeImage] ? (
            <Image
              src={getMediaUrl(images[activeImage])}
              alt={product.name || product.name_en}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              unoptimized
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[var(--muted)]">Uttar Siri</div>
          )}
        </div>
        {images.length > 1 ? (
          <div className="mt-4 flex gap-3 overflow-x-auto">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border ${
                  index === activeImage ? "border-[var(--primary)]" : "border-[var(--border)]"
                }`}
              >
                <Image src={getMediaUrl(image)} alt="" fill className="object-cover" unoptimized />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--primary)]">{locale}</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--foreground)] sm:text-4xl">
          {product.name || product.name_en}
        </h1>
        {product.brand ? <p className="mt-2 text-[var(--muted)]">{product.brand}</p> : null}

        <div className="mt-6">
          <p className="text-sm font-semibold text-[var(--foreground)]">{dict.product.packageSize}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {variants.map((variant) => {
              const selected = activeVariant?.variant_id === variant.variant_id;
              return (
                <button
                  key={variant.variant_id}
                  type="button"
                  onClick={() => setActiveVariant(variant)}
                  className={`rounded-[10px] border px-4 py-2 text-sm font-medium transition ${
                    selected
                      ? "border-[var(--primary)] bg-[var(--surface)] text-[var(--primary)]"
                      : "border-[var(--border)] bg-white text-[var(--foreground)]"
                  }`}
                >
                  {variant.weight} {variant.unit}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex items-end gap-4">
          <div>
            <p className="text-3xl font-bold text-[var(--primary)]">
              {activeVariant
                ? formatInr(activeVariant.selling_price, dict.common.currency)
                : "—"}
            </p>
            {activeVariant && activeVariant.original_price > activeVariant.selling_price ? (
              <p className="text-sm text-[var(--muted)] line-through">
                {formatInr(activeVariant.original_price, dict.common.currency)}
              </p>
            ) : null}
          </div>
          <p className={`pb-1 text-sm font-medium ${inStock ? "text-[var(--secondary)]" : "text-red-600"}`}>
            {inStock ? dict.shop.inStock : dict.shop.outOfStock}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            disabled={!activeVariant || !inStock}
            onClick={() => activeVariant && addToCart(product, activeVariant)}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingBag className="h-4 w-4" />
            {dict.shop.addToCart}
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            className="btn-outline"
          >
            <Heart className={`h-4 w-4 ${isWishlisted(product.product_id) ? "fill-red-500 text-red-500" : ""}`} />
            {isWishlisted(product.product_id) ? dict.product.wishlisted : dict.product.wishlist}
          </button>
        </div>

        <div className="mt-10 space-y-4 text-sm leading-relaxed text-[var(--muted)]">
          <div>
            <h2 className="font-semibold text-[var(--foreground)]">{dict.product.description}</h2>
            <p className="mt-2 whitespace-pre-line">
              {product.description || product.description_en || dict.product.unavailable}
            </p>
          </div>
          {product.origin ? (
            <p>
              <span className="font-semibold text-[var(--foreground)]">{dict.product.origin}: </span>
              {product.origin}
            </p>
          ) : null}
          {product.ingredients ? (
            <p>
              <span className="font-semibold text-[var(--foreground)]">{dict.product.ingredients}: </span>
              {product.ingredients}
            </p>
          ) : null}
          {product.storage_instructions ? (
            <p>
              <span className="font-semibold text-[var(--foreground)]">{dict.product.storage}: </span>
              {product.storage_instructions}
            </p>
          ) : null}
          {product.shelf_life ? (
            <p>
              <span className="font-semibold text-[var(--foreground)]">{dict.product.shelfLife}: </span>
              {product.shelf_life}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

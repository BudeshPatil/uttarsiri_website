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
import styles from "./ProductCard.module.css";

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
  const wishlisted = isWishlisted(product.product_id);
  const href = `/${locale}/product/${product.product_slug}`;
  const original = variant?.original_price ? Number(variant.original_price) : 0;
  const selling = variant?.selling_price ? Number(variant.selling_price) : price || 0;
  const showMrp = original > selling && selling > 0;

  return (
    <article className={styles.card}>
      <Link href={href} className={styles.media}>
        {image ? (
          <Image
            src={getMediaUrl(image)}
            alt={product.name || product.name_en}
            fill
            className={styles.image}
            sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
          />
        ) : (
          <div className={styles.mediaFallback}>Uttar Siri</div>
        )}

        <div className={styles.badgeRow}>
          {!inStock ? <span className={`${styles.badge} ${styles.badgeOut}`}>{dict.shop.outOfStock}</span> : null}
          {inStock && showMrp ? (
            <span className={`${styles.badge} ${styles.badgeSale}`}>
              {Math.round(((original - selling) / original) * 100)}% OFF
            </span>
          ) : null}
          {inStock && product.is_best_seller ? <span className={styles.badge}>Best</span> : null}
        </div>
      </Link>

      <button
        type="button"
        aria-label={wishlisted ? dict.product.wishlisted : dict.product.wishlist}
        aria-pressed={wishlisted}
        onClick={() => toggleWishlist(product)}
        className={`${styles.wishBtn} ${wishlisted ? styles.wishBtnActive : ""}`}
      >
        <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} strokeWidth={1.9} />
      </button>

      <div className={styles.body}>
        {product.brand ? <p className={styles.brand}>{product.brand}</p> : null}
        <Link href={href} className={styles.title}>
          {product.name || product.name_en}
        </Link>
        {variant ? (
          <p className={styles.meta}>
            {variant.weight} {variant.unit}
          </p>
        ) : null}

        <div className={styles.footer}>
          <div>
            <div className={styles.priceRow}>
              <p className={styles.price}>
                {price == null ? "—" : formatInr(price, dict.common.currency)}
              </p>
              {showMrp ? <p className={styles.mrp}>{formatInr(original, dict.common.currency)}</p> : null}
            </div>
            <p className={`${styles.stock} ${inStock ? styles.stockIn : styles.stockOut}`}>
              {inStock ? dict.shop.inStock : dict.shop.outOfStock}
            </p>
          </div>

          <button
            type="button"
            disabled={!variant || !inStock}
            onClick={() => variant && addToCart(product, variant)}
            className={styles.cartBtn}
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={2} />
            {dict.shop.addToCart}
          </button>
        </div>
      </div>
    </article>
  );
}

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
import styles from "./ShopBestSellers.module.css";

export default function ShopBestSellers({
  locale,
  dict,
  products,
}: {
  locale: Locale;
  dict: Dictionary;
  products: LocalizedProduct[];
}) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <Image
            src="/images/sec-title-icon1.png"
            alt=""
            width={28}
            height={28}
            className={styles.leaf}
          />
          <p className={styles.kicker}>{dict.home.bestSellerKicker}</p>
          <h2 className={styles.title}>{dict.home.bestSellers}</h2>
        </div>

        {products.length === 0 ? (
          <p className={styles.empty}>{dict.home.empty}</p>
        ) : (
          <div className={styles.grid}>
            {products.slice(0, 8).map((product) => (
              <BestSellerCard key={product.product_id} product={product} locale={locale} dict={dict} />
            ))}
          </div>
        )}

        <div className={styles.more}>
          <Link href={`/${locale}/shop?sort=best`} className={styles.moreLink}>
            {dict.common.viewAll}
          </Link>
        </div>
      </div>
    </section>
  );
}

function BestSellerCard({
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
  const discount = showMrp ? Math.round(((original - selling) / original) * 100) : 0;
  const name = product.name || product.name_en;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link href={href} className={styles.photo} aria-label={name}>
          {image ? (
            <Image
              src={getMediaUrl(image)}
              alt={name}
              fill
              className={styles.image}
              sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
            />
          ) : (
            <span className={styles.fallback}>
              <span className={styles.fallbackMark}>{name.slice(0, 1)}</span>
            </span>
          )}
        </Link>

        {inStock && showMrp ? <span className={styles.sale}>{discount}% {dict.home.sale}</span> : null}
        {!inStock ? <span className={`${styles.sale} ${styles.saleOut}`}>{dict.shop.outOfStock}</span> : null}

        <button
          type="button"
          aria-label={wishlisted ? dict.product.wishlisted : dict.product.wishlist}
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product)}
          className={`${styles.wish} ${wishlisted ? styles.wishActive : ""}`}
        >
          <Heart className={styles.wishIcon} strokeWidth={1.8} fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>
          <Link href={href}>{name}</Link>
        </h3>
        {variant ? (
          <p className={styles.meta}>
            {variant.weight} {variant.unit}
          </p>
        ) : null}
        <p className={styles.price}>
          {price == null ? "—" : formatInr(price, dict.common.currency)}
          {showMrp ? <span className={styles.mrp}>{formatInr(original, dict.common.currency)}</span> : null}
        </p>
        <button
          type="button"
          disabled={!variant || !inStock}
          onClick={() => variant && addToCart(product, variant)}
          className={styles.cart}
        >
          <ShoppingBag className={styles.cartIcon} strokeWidth={1.9} />
          {inStock ? dict.shop.addToCart : dict.shop.outOfStock}
        </button>
      </div>
    </article>
  );
}

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Heart } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { useShop } from "@/contexts/ShopContext";
import styles from "./wishlist.module.css";

export default function WishlistPage() {
  const params = useParams();
  const raw = String(params.locale || "en");
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  const { wishlist } = useShop();
  const count = wishlist.length;

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{dict.nav.wishlist}</p>
            <h1 className={styles.title}>{dict.wishlist.title}</h1>
            <p className={styles.subtitle}>{dict.wishlist.subtitle}</p>
            {count > 0 ? (
              <span className={styles.countPill}>
                {count} {count === 1 ? dict.wishlist.item : dict.wishlist.items}
              </span>
            ) : null}
          </div>
          <div className={styles.actions}>
            <Link href={`/${locale}/shop`} className={styles.ghostLink}>
              {dict.cart.continue}
            </Link>
            {count > 0 ? (
              <Link href={`/${locale}/cart`} className={styles.primaryLink}>
                {dict.nav.cart}
              </Link>
            ) : null}
          </div>
        </header>

        {count === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>
              <Heart className="h-7 w-7" strokeWidth={1.75} />
            </span>
            <h2 className={styles.emptyTitle}>{dict.wishlist.emptyTitle}</h2>
            <p className={styles.emptyText}>{dict.wishlist.empty}</p>
            <Link href={`/${locale}/shop`} className={styles.primaryLink}>
              {dict.cart.continue}
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {wishlist.map((product) => (
              <ProductCard key={product.product_id} product={product} locale={locale} dict={dict} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

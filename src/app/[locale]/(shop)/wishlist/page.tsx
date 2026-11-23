"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import ProductCard from "@/components/shop/ProductCard";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { useShop } from "@/contexts/ShopContext";

export default function WishlistPage() {
  const params = useParams();
  const raw = String(params.locale || "en");
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  const { wishlist } = useShop();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">{dict.wishlist.title}</h1>
      {wishlist.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[var(--border)] bg-white px-6 py-12 text-center">
          <p className="text-[var(--muted)]">{dict.wishlist.empty}</p>
          <Link href={`/${locale}/shop`} className="btn-primary mt-6 inline-flex">
            {dict.cart.continue}
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {wishlist.map((product) => (
            <ProductCard key={product.product_id} product={product} locale={locale} dict={dict} />
          ))}
        </div>
      )}
    </div>
  );
}

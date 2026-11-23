import { notFound } from "next/navigation";
import ProductCard from "@/components/shop/ProductCard";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getPublicProducts } from "@/services/commerce.service";

export const revalidate = 60;

export default async function OffersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const { items } = await getPublicProducts({ lang: locale, featured: true, limit: 24 });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">{dict.offers.title}</h1>
      <p className="mt-2 max-w-2xl text-[var(--muted)]">{dict.offers.subtitle}</p>
      {items.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-[var(--border)] bg-white px-6 py-12 text-center text-[var(--muted)]">
          {dict.shop.noProducts}
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.product_id} product={product} locale={locale} dict={dict} />
          ))}
        </div>
      )}
    </div>
  );
}

import { notFound } from "next/navigation";
import ProductCard from "@/components/shop/ProductCard";
import ProductDetailClient from "@/components/shop/ProductDetailClient";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getPublicProductBySlug, getPublicProducts } from "@/services/commerce.service";

export const revalidate = 60;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const product = await getPublicProductBySlug(slug, locale);
  if (!product) notFound();

  const related = await getPublicProducts({
    lang: locale,
    category_id: product.category_ids?.[0],
    limit: 8,
  });
  const relatedItems = related.items.filter((item) => item.product_id !== product.product_id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <ProductDetailClient product={product} locale={locale} dict={dict} />
      {relatedItems.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold">{dict.product.related}</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {relatedItems.map((item) => (
              <ProductCard key={item.product_id} product={item} locale={locale} dict={dict} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

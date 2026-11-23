import { notFound } from "next/navigation";
import ProductCard from "@/components/shop/ProductCard";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { searchProducts } from "@/services/commerce.service";

export const revalidate = 30;

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const { locale: raw } = await params;
  const query = await searchParams;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const q = String(query.q || "").trim();
  const page = Math.max(1, Number(query.page) || 1);
  const result = q ? await searchProducts(q, locale, page, 20) : { items: [], pagination: undefined };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">{dict.search.title}</h1>
      {q ? (
        <p className="mt-2 text-[var(--muted)]">
          {dict.search.for}: <span className="font-medium text-[var(--foreground)]">{q}</span>
        </p>
      ) : null}

      {!q || result.items.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-[var(--border)] bg-white px-6 py-12 text-center text-[var(--muted)]">
          {dict.search.empty}
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {result.items.map((product) => (
            <ProductCard key={product.product_id} product={product} locale={locale} dict={dict} />
          ))}
        </div>
      )}
    </div>
  );
}

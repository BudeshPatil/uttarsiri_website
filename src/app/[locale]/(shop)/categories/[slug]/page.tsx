import { Suspense } from "react";
import { notFound } from "next/navigation";
import ShopCatalog from "@/components/shop/ShopCatalog";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getCategoryBySlug, getPublicCategories, getPublicProducts } from "@/services/commerce.service";
import type { Category } from "@/types/commerce";

export const revalidate = 60;

function flatten(nodes: Category[]): Category[] {
  return nodes.flatMap((node) => [node, ...flatten(node.children || [])]);
}

export default async function CategoryDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { locale: raw, slug } = await params;
  const query = await searchParams;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const category = await getCategoryBySlug(slug, locale);
  if (!category) notFound();

  const page = Math.max(1, Number(query.page) || 1);
  const [{ items: tree }, catalog] = await Promise.all([
    getPublicCategories(locale),
    getPublicProducts({
      lang: locale,
      category_id: category.category_id,
      page,
      limit: 20,
    }),
  ]);

  return (
    <div>
      <div className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--primary)]">
            {dict.nav.categories}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {category.name || category.name_en}
          </h1>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">
            {category.description || category.description_en || dict.shop.subtitle}
          </p>
        </div>
      </div>
      <Suspense fallback={<div className="p-10 text-center">{dict.common.loading}</div>}>
        <ShopCatalog
          locale={locale}
          dict={dict}
          products={catalog.items}
          categories={flatten(tree)}
          pagination={catalog.pagination}
          basePath={`/${locale}/categories/${slug}`}
          initialCategory={category.category_id}
          hideHeading
        />
      </Suspense>
    </div>
  );
}

import { Suspense } from "react";
import { notFound } from "next/navigation";
import ShopCatalog from "@/components/shop/ShopCatalog";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getPublicCategories, getPublicProducts } from "@/services/commerce.service";
import type { Category } from "@/types/commerce";

export const revalidate = 60;

function flatten(nodes: Category[]): Category[] {
  return nodes.flatMap((node) => [node, ...flatten(node.children || [])]);
}

export default async function ShopPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; page?: string; sort?: string }>;
}) {
  const { locale: raw } = await params;
  const query = await searchParams;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const page = Math.max(1, Number(query.page) || 1);
  const categoryId = query.category && query.category !== "all" ? query.category : undefined;

  const [{ items: tree }, catalog] = await Promise.all([
    getPublicCategories(locale),
    getPublicProducts({
      lang: locale,
      category_id: categoryId,
      page,
      limit: 20,
      best_seller: query.sort === "best" ? true : undefined,
    }),
  ]);

  return (
    <Suspense fallback={<div className="p-10 text-center text-[var(--muted)]">{dict.common.loading}</div>}>
      <ShopCatalog
        locale={locale}
        dict={dict}
        products={catalog.items}
        categories={flatten(tree)}
        pagination={catalog.pagination}
        basePath={`/${locale}/shop`}
        initialCategory={categoryId}
      />
    </Suspense>
  );
}

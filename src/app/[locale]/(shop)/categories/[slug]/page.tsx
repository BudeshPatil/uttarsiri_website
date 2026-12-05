import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShopCatalog from "@/components/shop/ShopCatalog";
import SubcategoryNav from "@/components/shop/SubcategoryNav";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getCategoryBySlug, getPublicCategories, getPublicProducts } from "@/services/commerce.service";
import type { Category } from "@/types/commerce";

export const revalidate = 60;

function flatten(nodes: Category[]): Category[] {
  return nodes.flatMap((node) => [node, ...flatten(node.children || [])]);
}

function findInTree(nodes: Category[], slug: string): Category | null {
  for (const node of nodes) {
    if (node.category_slug === slug) return node;
    const child = findInTree(node.children || [], slug);
    if (child) return child;
  }
  return null;
}

function findParent(nodes: Category[], childId: string): Category | null {
  for (const node of nodes) {
    if ((node.children || []).some((c) => c.category_id === childId)) return node;
    const nested = findParent(node.children || [], childId);
    if (nested) return nested;
  }
  return null;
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

  const fromTree = findInTree(tree, slug);
  const parent = category.parent_category_id
    ? findParent(tree, category.category_id) ||
      flatten(tree).find((c) => c.category_id === category.parent_category_id) ||
      null
    : null;
  const siblingsOrChildren = parent
    ? parent.children || []
    : fromTree?.children || category.children || [];

  return (
    <div>
      <div className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="new-container py-8 sm:py-10">
          <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
            <Link href={`/${locale}/categories`} className="hover:text-[var(--primary)]">
              {dict.nav.categories}
            </Link>
            {parent ? (
              <>
                <span aria-hidden>/</span>
                <Link
                  href={`/${locale}/categories/${parent.category_slug}`}
                  className="hover:text-[var(--primary)]"
                >
                  {parent.name || parent.name_en}
                </Link>
              </>
            ) : null}
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            {category.name || category.name_en}
          </h1>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">
            {category.description || category.description_en || dict.shop.subtitle}
          </p>

          {siblingsOrChildren.length > 0 ? (
            <div className="mt-6">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sun)]">
                {dict.shop.subcategories}
              </p>
              <SubcategoryNav
                locale={locale}
                items={siblingsOrChildren}
                activeSlug={category.category_slug}
                allLabel={parent ? dict.shop.viewAllInParent : dict.shop.allTypes}
                allHref={
                  parent
                    ? `/${locale}/categories/${parent.category_slug}`
                    : `/${locale}/categories/${category.category_slug}`
                }
              />
            </div>
          ) : null}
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

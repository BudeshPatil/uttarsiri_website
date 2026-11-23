"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/shop/ProductCard";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Category, LocalizedProduct, Pagination } from "@/types/commerce";
import { lowestPrice } from "@/services/commerce.service";

export default function ShopCatalog({
  locale,
  dict,
  products,
  categories,
  pagination,
  basePath,
  initialCategory,
  title,
  subtitle,
  hideHeading = false,
}: {
  locale: Locale;
  dict: Dictionary;
  products: LocalizedProduct[];
  categories: Category[];
  pagination?: Pagination;
  basePath: string;
  initialCategory?: string;
  title?: string;
  subtitle?: string;
  hideHeading?: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sort, setSort] = useState(searchParams.get("sort") || "newest");
  const categoryId = searchParams.get("category") || initialCategory || "all";

  const sorted = useMemo(() => {
    const next = [...products];
    switch (sort) {
      case "price-asc":
        return next.sort((a, b) => (lowestPrice(a) || 0) - (lowestPrice(b) || 0));
      case "price-desc":
        return next.sort((a, b) => (lowestPrice(b) || 0) - (lowestPrice(a) || 0));
      case "name":
        return next.sort((a, b) =>
          String(a.name || a.name_en).localeCompare(String(b.name || b.name_en)),
        );
      default:
        return next;
    }
  }, [products, sort]);

  const updateQuery = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") params.delete(key);
    else params.set(key, value);
    if (key !== "page") params.delete("page");
    const query = params.toString();
    router.push(query ? `${basePath}?${query}` : basePath);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        {hideHeading ? (
          <div />
        ) : (
          <div>
            <h1 className="font-display text-3xl font-semibold sm:text-4xl">
              {title || dict.shop.title}
            </h1>
            <p className="mt-2 text-[var(--muted)]">{subtitle || dict.shop.subtitle}</p>
          </div>
        )}
        <div className="flex flex-col gap-3 sm:flex-row">
          {!hideHeading ? (
            <label className="text-sm">
              <span className="mb-1 block text-[var(--muted)]">{dict.shop.category}</span>
              <select
                value={categoryId}
                onChange={(e) => updateQuery("category", e.target.value)}
                className="min-w-[180px] rounded-full border border-[var(--border)] bg-white px-4 py-2.5 outline-none"
              >
                <option value="all">{dict.shop.allCategories}</option>
                {categories.map((category) => (
                  <option key={category.category_id} value={category.category_id}>
                    {category.name || category.name_en}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          <label className="text-sm">
            <span className="mb-1 block text-[var(--muted)]">{dict.shop.sort}</span>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                updateQuery("sort", e.target.value === "newest" ? "" : e.target.value);
              }}
              className="min-w-[180px] rounded-full border border-[var(--border)] bg-white px-4 py-2.5 outline-none"
            >
              <option value="newest">{dict.shop.sortNewest}</option>
              <option value="price-asc">{dict.shop.sortPriceAsc}</option>
              <option value="price-desc">{dict.shop.sortPriceDesc}</option>
              <option value="name">{dict.shop.sortName}</option>
            </select>
          </label>
        </div>
      </div>

      {sorted.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-[var(--border)] bg-white px-6 py-12 text-center text-[var(--muted)]">
          {dict.shop.noProducts}
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {sorted.map((product) => (
            <ProductCard key={product.product_id} product={product} locale={locale} dict={dict} />
          ))}
        </div>
      )}

      {pagination && pagination.totalPages > 1 ? (
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={!pagination.hasPrev}
            className="btn-outline disabled:opacity-40"
            onClick={() => updateQuery("page", String((pagination.page || 1) - 1))}
          >
            Prev
          </button>
          <span className="text-sm text-[var(--muted)]">
            {pagination.page} / {pagination.totalPages}
          </span>
          <button
            type="button"
            disabled={!pagination.hasNext}
            className="btn-outline disabled:opacity-40"
            onClick={() => updateQuery("page", String((pagination.page || 1) + 1))}
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
}

import api from "@/lib/api";
import type { Category, LocalizedProduct, Pagination } from "@/types/commerce";
import type { Locale } from "@/lib/i18n/config";

type ListResult<T> = { items: T[]; pagination?: Pagination };

async function safeList<T>(fn: () => Promise<ListResult<T>>): Promise<ListResult<T>> {
  try {
    return await fn();
  } catch {
    return { items: [], pagination: { page: 1, limit: 20, total: 0, totalPages: 1 } };
  }
}

export async function getPublicCategories(locale: Locale = "en") {
  return safeList<Category>(async () => {
    const response = (await api.get("/categories/public", {
      params: { lang: locale, tree: "true", limit: 200 },
    })) as { data?: { categories?: Category[] } };
    return { items: response.data?.categories || [] };
  });
}

export async function getPublicProducts(params: {
  lang?: Locale;
  category_id?: string;
  featured?: boolean;
  best_seller?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}) {
  return safeList<LocalizedProduct>(async () => {
    const response = (await api.get("/products/public", {
      params: {
        lang: params.lang || "en",
        category_id: params.category_id,
        featured: params.featured ? "true" : undefined,
        best_seller: params.best_seller ? "true" : undefined,
        search: params.search,
        page: params.page || 1,
        limit: params.limit || 20,
      },
    })) as { data?: { products?: LocalizedProduct[]; pagination?: Pagination } };
    return {
      items: response.data?.products || [],
      pagination: response.data?.pagination,
    };
  });
}

export async function searchProducts(q: string, lang: Locale = "en", page = 1, limit = 20) {
  return safeList<LocalizedProduct>(async () => {
    const response = (await api.get("/products/search", {
      params: { q, lang, page, limit },
    })) as { data?: { products?: LocalizedProduct[]; pagination?: Pagination } };
    return {
      items: response.data?.products || [],
      pagination: response.data?.pagination,
    };
  });
}

export async function getPublicProductBySlug(slug: string, lang: Locale = "en") {
  const direct = await getPublicProducts({ lang, search: slug, limit: 50 });
  const exact = direct.items.find((product) => product.product_slug === slug);
  if (exact) return exact;

  const page = await getPublicProducts({ lang, limit: 100 });
  return page.items.find((product) => product.product_slug === slug) || null;
}

export async function getCategoryBySlug(slug: string, lang: Locale = "en") {
  const { items } = await getPublicCategories(lang);
  const flatten = (nodes: Category[]): Category[] =>
    nodes.flatMap((node) => [node, ...flatten(node.children || [])]);
  return flatten(items).find((category) => category.category_slug === slug) || null;
}

export function lowestPrice(product?: LocalizedProduct | null) {
  const variants = (product?.variants || []).filter((variant) => variant.status !== "inactive");
  if (!variants.length) return null;
  return Math.min(...variants.map((variant) => Number(variant.selling_price) || 0));
}

export function primaryVariant(product?: LocalizedProduct | null) {
  const variants = (product?.variants || []).filter((variant) => variant.status !== "inactive");
  return variants[0] || null;
}

export function formatInr(amount: number, currencySymbol = "₹") {
  return `${currencySymbol}${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export default {
  getPublicCategories,
  getPublicProducts,
  searchProducts,
  getPublicProductBySlug,
  getCategoryBySlug,
};

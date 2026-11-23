import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMediaUrl } from "@/lib/utils";
import { getPublicCategories } from "@/services/commerce.service";

export const revalidate = 60;

export default async function CategoriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const { items } = await getPublicCategories(locale);
  const roots = items.filter((category) => !category.parent_category_id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">{dict.nav.categories}</h1>
      <p className="mt-2 max-w-2xl text-[var(--muted)]">{dict.home.categoriesSubtitle}</p>
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {roots.map((category) => (
          <Link
            key={category.category_id}
            href={`/${locale}/categories/${category.category_slug}`}
            className="overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div
              className="aspect-[16/10] bg-cover bg-center"
              style={{
                backgroundImage: category.image
                  ? `linear-gradient(180deg, rgba(15,36,24,0.1), rgba(15,36,24,0.55)), url(${getMediaUrl(category.image)})`
                  : "linear-gradient(135deg, #e8f5ec, #f7f1e4)",
              }}
            />
            <div className="p-5">
              <h2 className="font-display text-xl font-semibold">{category.name || category.name_en}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">
                {category.description || category.description_en || dict.tagline}
              </p>
              {(category.children || []).length > 0 ? (
                <p className="mt-3 text-xs font-medium text-[var(--primary)]">
                  {(category.children || []).length} subcategories
                </p>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

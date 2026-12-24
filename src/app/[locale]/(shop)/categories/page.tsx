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
    <div className="new-container py-10 sm:py-12">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">{dict.nav.categories}</h1>
      <p className="mt-2 max-w-2xl text-[var(--muted)]">{dict.home.categoriesSubtitle}</p>
      <p className="mt-2 text-sm text-[var(--primary)]">{dict.shop.subcategoriesHint}</p>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {roots.map((category) => {
          const children = category.children || [];
          return (
            <article
              key={category.category_id}
              className="overflow-hidden rounded-[22px] border border-[var(--border)] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link href={`/${locale}/categories/${category.category_slug}`} className="block">
                <div
                  className="aspect-[16/10] bg-cover bg-center"
                  style={{
                    backgroundImage: category.image
                      ? `linear-gradient(180deg, rgba(15,36,24,0.1), rgba(15,36,24,0.55)), url(${getMediaUrl(category.image)})`
                      : "linear-gradient(135deg, #e8f5ec, #f7f1e4)",
                  }}
                />
              </Link>
              <div className="p-5">
                <Link href={`/${locale}/categories/${category.category_slug}`}>
                  <h2 className="font-display text-xl font-semibold hover:text-[var(--primary)]">
                    {category.name || category.name_en}
                  </h2>
                </Link>
                <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">
                  {category.description || category.description_en || dict.tagline}
                </p>

                {children.length > 0 ? (
                  <div className="mt-4">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sun)]">
                      {dict.shop.subcategories}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {children.map((child) => (
                        <Link
                          key={child.category_id}
                          href={`/${locale}/categories/${child.category_slug}`}
                          className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--foreground)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        >
                          {child.name || child.name_en}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

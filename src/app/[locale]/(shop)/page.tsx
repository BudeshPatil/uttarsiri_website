import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/shop/ProductCard";
import ShopBannerSlider from "@/components/shop/ShopBannerSlider";
import { TESTIMONIALS } from "@/constants/site";
import { BRAND } from "@/constants/brand";
import { NAV_CATEGORIES } from "@/constants/navCategories";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMediaUrl } from "@/lib/utils";
import { getPublicBanners } from "@/services/public.service";
import { getPublicCategories, getPublicProducts } from "@/services/commerce.service";
import type { Category } from "@/types/commerce";

export const revalidate = 60;

function flattenCategories(nodes: Category[]): Category[] {
  return nodes.flatMap((node) => [node, ...flattenCategories(node.children || [])]);
}

function categoryLabel(
  dict: ReturnType<typeof getDictionary>,
  item: (typeof NAV_CATEGORIES)[number],
) {
  if (item.labelKey === "grains") return dict.home.grains;
  if (item.labelKey === "pulses") return dict.home.pulses;
  if (item.labelKey === "flour") return dict.home.flour;
  if (item.labelKey === "chutney") return dict.home.chutney;
  if (item.labelKey === "sweets") return dict.home.sweets;
  return item.labelEn;
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  const [{ items: categoryTree }, best, featured, latest, banners] = await Promise.all([
    getPublicCategories(locale),
    getPublicProducts({ lang: locale, best_seller: true, limit: 8 }),
    getPublicProducts({ lang: locale, featured: true, limit: 8 }),
    getPublicProducts({ lang: locale, limit: 8 }),
    getPublicBanners(),
  ]);

  const flat = flattenCategories(categoryTree);
  const roots = categoryTree.filter((category) => !category.parent_category_id);

  const staticHero = (
    <section className="shop-hero">
      <Image
        src={BRAND.logo.symbol512}
        alt=""
        width={512}
        height={512}
        className="shop-hero-mask"
        aria-hidden
        priority
      />
      <div className="new-container relative z-[1] flex min-h-[min(78vh,720px)] flex-col items-center justify-center pb-16 pt-12 text-center sm:pb-20 sm:pt-16">
        <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--foreground)] shadow-sm backdrop-blur">
          North Karnataka · {BRAND.name}
        </span>

        <h1 className="mt-7 max-w-4xl font-display text-[clamp(2rem,6vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[var(--foreground)]">
          {dict.home.heroTitle}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          {dict.home.heroSubtitle}
        </p>

        <div className="mt-9 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:w-auto sm:flex-row sm:justify-center">
          <Link
            href={`/${locale}/shop`}
            className="inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(14,120,44,0.55)] transition hover:bg-[var(--button-hover)]"
          >
            {dict.home.shopNow}
          </Link>
          <Link
            href={`/${locale}/categories`}
            className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white px-7 py-3.5 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            {dict.home.exploreCategories}
          </Link>
        </div>

        <p className="mt-10 text-xs font-medium uppercase tracking-[0.16em] text-[var(--sun)]">
          {BRAND.tagline}
        </p>
      </div>
    </section>
  );

  return (
    <div className="bg-white">
      <ShopBannerSlider locale={locale} banners={banners} fallback={staticHero} />

      {/* Category icon strip */}
      <section className="border-y border-[var(--border)] bg-[var(--cream)]/50">
        <div className="new-container py-5">
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:justify-between sm:gap-3">
            {NAV_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.slug}
                  href={`/${locale}/categories/${item.slug}`}
                  className="group flex min-w-[4.75rem] flex-1 flex-col items-center gap-2 rounded-2xl px-2 py-2 transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[var(--primary)] shadow-sm ring-1 ring-[var(--border)] transition group-hover:bg-[var(--primary)] group-hover:text-white group-hover:ring-[var(--primary)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="max-w-[5.5rem] truncate text-center text-[11px] font-semibold text-[var(--foreground)]">
                    {categoryLabel(dict, item)}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories grid */}
      <section className="py-12 sm:py-16">
        <div className="new-container">
          <div className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                {dict.home.categoriesTitle}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--muted)] sm:text-base">
                {dict.home.categoriesSubtitle}
              </p>
            </div>
            <Link
              href={`/${locale}/categories`}
              className="text-sm font-semibold text-[var(--primary)]"
            >
              {dict.common.viewAll}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {(roots.length ? roots : flat).slice(0, 8).map((category) => (
              <Link
                key={category.category_id}
                href={`/${locale}/categories/${category.category_slug}`}
                className="group overflow-hidden rounded-[22px] border border-[var(--border)] bg-white transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(14,120,44,0.35)]"
              >
                <div
                  className="aspect-[4/3] bg-cover bg-center"
                  style={{
                    backgroundImage: category.image
                      ? `linear-gradient(180deg, rgba(15,36,24,0.04), rgba(15,36,24,0.45)), url(${getMediaUrl(category.image)})`
                      : "linear-gradient(135deg, #e8f5ec, #f7f1e4)",
                  }}
                />
                <div className="p-3.5 sm:p-4">
                  <h3 className="font-display text-sm font-semibold text-[var(--foreground)] transition group-hover:text-[var(--primary)] sm:text-base">
                    {category.name || category.name_en}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProductRail
        locale={locale}
        dict={dict}
        title={dict.home.bestSellers}
        products={best.items}
        href={`/${locale}/shop?sort=best`}
      />
      <ProductRail
        locale={locale}
        dict={dict}
        title={dict.home.specialOffers}
        products={featured.items}
        href={`/${locale}/offers`}
        tone="surface"
      />
      <ProductRail
        locale={locale}
        dict={dict}
        title={dict.home.newArrivals}
        products={latest.items}
        href={`/${locale}/shop`}
      />

      <section className="relative overflow-hidden bg-[var(--navy)] py-14 text-white sm:py-16">
        <div className="pointer-events-none absolute -right-10 top-0 h-56 w-56 rounded-full bg-[var(--sun)]/15 blur-3xl" />
        <div className="new-container relative">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--sun)] sm:text-3xl">
            {dict.home.testimonials}
          </h2>
          <div className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="rounded-[22px] border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-6"
              >
                <p className="text-sm leading-relaxed text-white/85">“{item.quote}”</p>
                <footer className="mt-4 text-sm font-semibold text-green-300">
                  {item.name}
                  <span className="ml-2 font-normal text-white/50">{item.place}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductRail({
  locale,
  dict,
  title,
  products,
  href,
  tone,
}: {
  locale: Locale;
  dict: ReturnType<typeof getDictionary>;
  title: string;
  products: Awaited<ReturnType<typeof getPublicProducts>>["items"];
  href: string;
  tone?: "surface";
}) {
  return (
    <section className={`py-12 sm:py-16 ${tone === "surface" ? "bg-[var(--surface)]" : ""}`}>
      <div className="new-container">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
          <Link href={href} className="shrink-0 text-sm font-semibold text-[var(--primary)]">
            {dict.common.viewAll}
          </Link>
        </div>
        {products.length === 0 ? (
          <p className="rounded-[22px] border border-dashed border-[var(--border)] bg-white px-6 py-10 text-center text-[var(--muted)]">
            {dict.home.empty}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.product_id} product={product} locale={locale} dict={dict} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

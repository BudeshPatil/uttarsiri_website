import ShopHeader from "@/components/shop/ShopHeader";
import ShopFooter from "@/components/shop/ShopFooter";
import ShopLeaderCta from "@/components/shop/ShopLeaderCta";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getPublicCategories, getPublicProducts } from "@/services/commerce.service";
import { notFound } from "next/navigation";

export default async function ShopLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const [{ items: categories }, featured, latest] = await Promise.all([
    getPublicCategories(locale),
    getPublicProducts({ lang: locale, featured: true, limit: 2 }),
    getPublicProducts({ lang: locale, limit: 2 }),
  ]);
  const news = featured.items.length ? featured.items : latest.items;

  return (
    <>
      <ShopHeader locale={locale} dict={dict} categories={categories} />
      <main className="flex-1">{children}</main>
      <ShopLeaderCta locale={locale} title={dict.home.leaderTitle} cta={dict.home.discoverMore} />
      <ShopFooter locale={locale} dict={dict} news={news} />
    </>
  );
}

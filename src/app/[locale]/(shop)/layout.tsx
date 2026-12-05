import ShopHeader from "@/components/shop/ShopHeader";
import ShopFooter from "@/components/shop/ShopFooter";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getPublicCategories } from "@/services/commerce.service";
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
  const { items: categories } = await getPublicCategories(locale);

  return (
    <>
      <ShopHeader locale={locale} dict={dict} categories={categories} />
      <main className="flex-1">{children}</main>
      <ShopFooter locale={locale} dict={dict} />
    </>
  );
}

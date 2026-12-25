import { notFound } from "next/navigation";
import ShopAbout from "@/components/shop/ShopAbout";
import ShopBannerSlider from "@/components/shop/ShopBannerSlider";
import ShopBestSellers from "@/components/shop/ShopBestSellers";
import ShopBlogs from "@/components/shop/ShopBlogs";
import ShopFeatures from "@/components/shop/ShopFeatures";
import ShopServices from "@/components/shop/ShopServices";
import ShopTestimonials from "@/components/shop/ShopTestimonials";
import ShopVideo from "@/components/shop/ShopVideo";
import { TESTIMONIALS } from "@/constants/site";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getPublicBanners, getPublicBlogs, getPublicServices } from "@/services/public.service";
import { getPublicProducts } from "@/services/commerce.service";

export const revalidate = 60;

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  const [best, banners, services, blogs] = await Promise.all([
    getPublicProducts({ lang: locale, best_seller: true, limit: 8 }),
    getPublicBanners(),
    getPublicServices({ limit: "12" }),
    getPublicBlogs({ limit: "3" }),
  ]);

  const sliderBanners =
    banners.length > 0
      ? banners
      : [
          {
            banner_id: "home-fallback",
            title: dict.home.heroTitle,
            subtitle: dict.home.heroKicker,
            description: dict.home.heroSubtitle,
            button_text: dict.home.discoverMore,
            link_url: `/${locale}/shop`,
          },
        ];

  return (
    <div className="bg-white">
      <ShopBannerSlider
        locale={locale}
        banners={sliderBanners}
        ctaFallback={dict.home.discoverMore}
      />

      <ShopFeatures copy={dict.home} />

      <ShopAbout locale={locale} copy={dict.home} />

      <ShopVideo locale={locale} copy={dict.home} />

      <ShopBestSellers locale={locale} dict={dict} products={best.items} />

      <ShopTestimonials
        kicker={dict.home.testimonialKicker}
        title={dict.home.testimonialTitle}
        prevLabel={dict.home.testimonialPrev}
        nextLabel={dict.home.testimonialNext}
        items={TESTIMONIALS}
      />

      <ShopServices
        locale={locale}
        kicker={dict.home.servicesKicker}
        title={dict.home.servicesTitle}
        viewLabel={dict.home.serviceView}
        services={services}
      />

      <ShopBlogs locale={locale} title={dict.home.blogsTitle} blogs={blogs} />
    </div>
  );
}

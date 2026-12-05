"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Keyboard, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { Banner } from "@/types";
import type { Locale } from "@/lib/i18n/config";
import { getMediaUrl } from "@/lib/utils";
import styles from "./ShopBannerSlider.module.css";

import "swiper/css";
import "swiper/css/effect-fade";

function desktopImage(banner: Banner) {
  return banner.image || banner.mobile_image || "";
}

function mobileImage(banner: Banner) {
  return banner.mobile_image || banner.image || "";
}

function resolveHref(url: string | undefined, locale: Locale) {
  if (!url) return "";
  if (/^https?:\/\//i.test(url) || url.startsWith("mailto:") || url.startsWith("tel:")) return url;
  if (url.startsWith(`/${locale}/`) || url === `/${locale}`) return url;
  if (url.startsWith("/")) return `/${locale}${url}`;
  return url;
}

function BannerMedia({ banner, priority = false }: { banner: Banner; priority?: boolean }) {
  const desk = desktopImage(banner);
  const mob = mobileImage(banner);
  if (!desk && !mob) return <div className={styles.media} />;

  const hasMobileVariant = Boolean(mob && desk && mob !== desk);

  return (
    <div className={styles.media}>
      {hasMobileVariant ? (
        <>
          <Image
            src={getMediaUrl(desk)}
            alt={banner.title || "Banner"}
            fill
            priority={priority}
            sizes="100vw"
            className={`${styles.image} hidden md:block`}
          />
          <Image
            src={getMediaUrl(mob)}
            alt={banner.title || "Banner"}
            fill
            priority={priority}
            sizes="100vw"
            className={`${styles.image} md:hidden`}
          />
        </>
      ) : (
        <Image
          src={getMediaUrl(desk || mob)}
          alt={banner.title || "Banner"}
          fill
          priority={priority}
          sizes="100vw"
          className={styles.image}
        />
      )}
      <div className={styles.overlay} />
    </div>
  );
}

export default function ShopBannerSlider({
  banners,
  locale,
  fallback,
}: {
  banners: Banner[];
  locale: Locale;
  fallback?: React.ReactNode;
}) {
  const sorted = useMemo(
    () =>
      [...(banners || [])].sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0),
      ),
    [banners],
  );

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!sorted.length) {
    return fallback ? <>{fallback}</> : null;
  }

  const multi = sorted.length > 1;
  const active = sorted[activeIndex] ?? sorted[0];
  const prevBanner = sorted[(activeIndex - 1 + sorted.length) % sorted.length];
  const nextBanner = sorted[(activeIndex + 1) % sorted.length];
  const counter = `${String(activeIndex + 1).padStart(2, "0")} / ${String(sorted.length).padStart(2, "0")}`;

  const go = (index: number) => {
    if (!swiper) return;
    if (multi) swiper.slideToLoop(index);
    else swiper.slideTo(index);
  };

  const ctaHref = resolveHref(active.link_url, locale);
  const ctaExternal = active.link_target === "_blank";

  return (
    <section className={styles.section} aria-roledescription="carousel" aria-label="Promotional banners">
      <div className={styles.shell}>
        <Swiper
          modules={[Autoplay, EffectFade, Keyboard, A11y]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          onSwiper={setSwiper}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          autoplay={multi ? { delay: 5600, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
          speed={850}
          loop={multi}
          keyboard={{ enabled: true }}
          className={styles.swiper}
        >
          {sorted.map((banner, index) => (
            <SwiperSlide key={banner.banner_id} className={styles.slide}>
              <BannerMedia banner={banner} priority={index === 0} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.content}>
          <div className={styles.contentInner}>
            <div className={styles.copyBlock}>
              {active.subtitle ? <p className={styles.eyebrow}>{active.subtitle}</p> : null}
              {active.title ? <h1 className={styles.title}>{active.title}</h1> : null}
              {active.description ? <p className={styles.description}>{active.description}</p> : null}
              {active.button_text && ctaHref ? (
                ctaExternal ? (
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cta}
                  >
                    {active.button_text}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link href={ctaHref} className={styles.cta}>
                    {active.button_text}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )
              ) : null}
            </div>
          </div>
        </div>

        {multi ? (
          <div className={styles.controls}>
            <div className={styles.controlsInner}>
              <div className={styles.navGroup}>
                <button
                  type="button"
                  className={styles.navBtn}
                  aria-label="Previous banner"
                  onClick={() => swiper?.slidePrev()}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className={styles.preview} aria-hidden>
                  <span className={styles.previewThumb}>
                    {desktopImage(prevBanner) ? (
                      <Image
                        src={getMediaUrl(desktopImage(prevBanner))}
                        alt=""
                        fill
                        sizes="52px"
                        className={styles.image}
                      />
                    ) : null}
                  </span>
                  <span className={styles.previewMeta}>
                    <span className={styles.previewLabel}>Prev</span>
                    <span className={styles.previewTitle}>{prevBanner.title}</span>
                  </span>
                </div>
              </div>

              <div className={styles.pager}>
                <span className={styles.counter}>{counter}</span>
                <div className={styles.thumbs} role="tablist" aria-label="Banner previews">
                  {sorted.map((banner, index) => {
                    const src = desktopImage(banner);
                    if (!src) return null;
                    return (
                      <button
                        key={banner.banner_id}
                        type="button"
                        role="tab"
                        aria-label={`Preview slide ${index + 1}: ${banner.title}`}
                        aria-selected={activeIndex === index}
                        className={`${styles.thumb} ${activeIndex === index ? styles.thumbActive : ""}`}
                        onClick={() => go(index)}
                      >
                        <Image src={getMediaUrl(src)} alt="" fill sizes="58px" className={styles.image} />
                      </button>
                    );
                  })}
                </div>
                <div className={styles.dots}>
                  {sorted.map((banner, index) => (
                    <button
                      key={`dot-${banner.banner_id}`}
                      type="button"
                      aria-label={`Go to banner ${index + 1}`}
                      className={`${styles.dot} ${activeIndex === index ? styles.dotActive : ""}`}
                      onClick={() => go(index)}
                    />
                  ))}
                </div>
              </div>

              <div className={styles.navGroup}>
                <div className={styles.preview} aria-hidden>
                  <span className={styles.previewMeta} style={{ paddingLeft: "0.45rem", textAlign: "right" }}>
                    <span className={styles.previewLabel}>Next</span>
                    <span className={styles.previewTitle}>{nextBanner.title}</span>
                  </span>
                  <span className={styles.previewThumb}>
                    {desktopImage(nextBanner) ? (
                      <Image
                        src={getMediaUrl(desktopImage(nextBanner))}
                        alt=""
                        fill
                        sizes="52px"
                        className={styles.image}
                      />
                    ) : null}
                  </span>
                </div>

                <button
                  type="button"
                  className={styles.navBtn}
                  aria-label="Next banner"
                  onClick={() => swiper?.slideNext()}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

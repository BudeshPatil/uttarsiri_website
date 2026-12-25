"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
  const mediaRef = useRef<HTMLDivElement>(null);
  const [mobileFailed, setMobileFailed] = useState(false);
  const hasMobileVariant = Boolean(desk && mob && mob !== desk && !mobileFailed);

  useEffect(() => {
    if (!hasMobileVariant) return;
    const mobileImg = [...(mediaRef.current?.querySelectorAll("img") || [])].find((img) =>
      img.className.includes("md:hidden"),
    );
    if (!mobileImg) return;

    const useDesktopIfBroken = () => {
      if (mobileImg.complete && mobileImg.naturalWidth === 0) setMobileFailed(true);
    };

    useDesktopIfBroken();
    mobileImg.addEventListener("error", useDesktopIfBroken);
    mobileImg.addEventListener("load", useDesktopIfBroken);
    return () => {
      mobileImg.removeEventListener("error", useDesktopIfBroken);
      mobileImg.removeEventListener("load", useDesktopIfBroken);
    };
  }, [hasMobileVariant, mob]);

  if (!desk && !mob) return <div className={styles.media} />;

  return (
    <div ref={mediaRef} className={styles.media}>
      {hasMobileVariant ? (
        <>
          <Image
            src={getMediaUrl(desk)}
            alt=""
            fill
            priority={priority}
            sizes="100vw"
            className={`${styles.image} hidden md:block`}
          />
          <Image
            src={getMediaUrl(mob)}
            alt=""
            fill
            priority={priority}
            sizes="100vw"
            className={`${styles.image} md:hidden`}
            onError={() => setMobileFailed(true)}
          />
        </>
      ) : (
        <Image
          src={getMediaUrl(desk || mob)}
          alt=""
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

function LeafMark() {
  return (
    <svg className={styles.leaf} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M33 58c1-16 8-27 22-34-3 14-2 24 4 32-10 2-18 2-26 2z"
        fill="currentColor"
      />
      <path
        d="M30 56C18 48 10 36 12 18c12 6 20 16 22 30-2 4-3 6-4 8z"
        fill="currentColor"
      />
      <path d="M31 58c-1-14 1-28 8-40" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

function isLatinCopy(value: string) {
  return !/[\u0900-\u097F\u0C80-\u0CFF]/.test(value);
}

function SlideCopy({
  kicker,
  titleLead,
  title,
  description,
  buttonText,
  href,
  external,
  headingLevel,
}: {
  kicker?: string;
  titleLead?: string;
  title: string;
  description?: string;
  buttonText: string;
  href: string;
  external?: boolean;
  headingLevel: "h1" | "h2";
}) {
  const Heading = headingLevel;
  const latin = isLatinCopy(`${titleLead || ""} ${title}`);
  const words = title.trim().split(/\s+/).filter(Boolean);
  const lastWord = words.pop() || title;
  const leadingWords = words.join(" ");

  return (
    <div className={styles.content}>
      <div className={styles.contentInner}>
        {kicker ? (
          <p className={styles.kicker}>
            <span>{kicker}</span>
          </p>
        ) : null}
        <Heading className={`${styles.title} ${latin ? styles.titleScript : styles.titleLocal}`}>
          {titleLead ? <span className={styles.titleLine}>{titleLead}</span> : null}
          <span className={styles.titleLine}>
            {leadingWords ? `${leadingWords} ` : null}
            <span className={styles.titleTail}>
              {latin ? <LeafMark /> : null}
              {lastWord}
            </span>
          </span>
        </Heading>
        {description ? <p className={styles.description}>{description}</p> : null}
        <div className={styles.buttonBox}>
          {external ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className={styles.cta}>
              {buttonText}
            </a>
          ) : (
            <Link href={href} className={styles.cta}>
              {buttonText}
            </Link>
          )}
          <Image
            src="/main-slider__button-arrow.webp"
            alt=""
            width={130}
            height={89}
            className={styles.arrow}
          />
        </div>
      </div>
    </div>
  );
}

function bannerCopy(banner: Banner) {
  const title = (banner.title || "").replace(/\s+/g, " ").trim();
  const subtitle = banner.subtitle?.replace(/\s+/g, " ").trim() || "";
  const description = (banner.description || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
  const descriptionKey = description.replace(/\s+/g, " ");
  const heading = title || subtitle || descriptionKey;
  const kicker = subtitle && subtitle !== heading ? subtitle : "";
  const body =
    description && descriptionKey !== heading && descriptionKey !== subtitle ? description : "";

  const lines = (banner.title || "")
    .split(/\n+/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const welcome = heading.match(/^(welcome to)\s+(.+)$/i);
  if (lines.length > 1) {
    return {
      kicker,
      titleLead: lines[0],
      title: lines.slice(1).join(" "),
      description: body,
    };
  }
  if (welcome) {
    return {
      kicker,
      titleLead: welcome[1],
      title: welcome[2],
      description: body,
    };
  }
  return {
    kicker,
    titleLead: "",
    title: heading,
    description: body,
  };
}

export default function ShopBannerSlider({
  banners,
  locale,
  ctaFallback,
}: {
  banners: Banner[];
  locale: Locale;
  ctaFallback: string;
}) {
  const sorted = useMemo(
    () => [...(banners || [])].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    [banners],
  );

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!sorted.length) return null;

  const multi = sorted.length > 1;

  const go = (index: number) => {
    if (!swiper) return;
    if (multi) swiper.slideToLoop(index);
    else swiper.slideTo(index);
  };

  return (
    <section className={styles.section} aria-roledescription="carousel" aria-label="Promotional banners">
      <div className={styles.shell}>
        <Swiper
          modules={[Autoplay, EffectFade, Keyboard, A11y]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          onSwiper={setSwiper}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
          autoplay={multi ? { delay: 7000, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
          speed={900}
          loop={multi}
          keyboard={{ enabled: true }}
          className={styles.swiper}
        >
          {sorted.map((banner, index) => {
            const href = resolveHref(banner.link_url, locale) || `/${locale}/shop`;
            const copy = bannerCopy(banner);
            return (
              <SwiperSlide key={banner.banner_id} className={styles.slide}>
                <BannerMedia banner={banner} priority={index === 0} />
                <SlideCopy
                  kicker={copy.kicker}
                  titleLead={copy.titleLead}
                  title={copy.title}
                  description={copy.description}
                  buttonText={(banner.button_text || ctaFallback).trim()}
                  href={href}
                  external={Boolean(banner.link_url) && banner.link_target === "_blank"}
                  headingLevel={index === 0 ? "h1" : "h2"}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>

        {multi ? (
          <>
            <div className={styles.pagination} role="tablist" aria-label="Banner slides">
              {sorted.map((banner, index) => (
                <button
                  key={banner.banner_id}
                  type="button"
                  role="tab"
                  aria-label={`Go to banner ${index + 1}`}
                  aria-selected={activeIndex === index}
                  className={`${styles.bullet} ${activeIndex === index ? styles.bulletActive : ""}`}
                  onClick={() => go(index)}
                />
              ))}
            </div>

            <div className={styles.nav}>
              <button
                type="button"
                className={styles.navBtn}
                aria-label="Previous banner"
                onClick={() => swiper?.slidePrev()}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                className={styles.navBtn}
                aria-label="Next banner"
                onClick={() => swiper?.slideNext()}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}

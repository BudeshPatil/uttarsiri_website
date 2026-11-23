"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { Banner } from "@/types";
import Container from "@/components/ui/Container";
import { cn, getMediaUrl } from "@/lib/utils";

import "swiper/css";
import "swiper/css/effect-fade";

function getBannerImage(banner: Banner) {
  return banner.image || banner.mobile_image || "";
}

function HeroSlideContent({ banner, isActive }: { banner: Banner; isActive: boolean }) {
  const hasContent = banner.title || banner.subtitle || banner.description || banner.button_text;

  if (!hasContent) return null;

  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key={banner.banner_id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 16 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-lg text-left sm:max-w-xl lg:max-w-2xl"
        >
          {banner.subtitle && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-400 sm:mb-3 sm:text-sm">
              {banner.subtitle}
            </p>
          )}
          {banner.title && (
            <h1 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
              {banner.title}
            </h1>
          )}
          {banner.description && (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/85 sm:mt-3 sm:text-base">
              {banner.description}
            </p>
          )}
          {banner.button_text && banner.link_url && (
            <Link
              href={banner.link_url}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-400 sm:mt-5 sm:px-6 sm:py-3"
            >
              {banner.button_text}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function HeroSlide({ banner }: { banner: Banner }) {
  const image = getBannerImage(banner);

  return (
    <div className="relative h-full w-full">
      {image ? (
        <>
          <Image
            src={getMediaUrl(image)}
            alt={banner.title}
            fill
            priority
            sizes="100vw"
            className="hero-banner-image object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-stone-950/90 via-stone-950/45 to-stone-950/35" />
        </>
      ) : (
        <div className="absolute inset-0 bg-stone-950" />
      )}
    </div>
  );
}

interface HeroBannerSliderProps {
  banners: Banner[];
}

export default function HeroBannerSlider({ banners }: HeroBannerSliderProps) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!banners.length) {
    return <section className="relative h-[100dvh] min-h-[520px] overflow-hidden bg-stone-950" />;
  }

  const showControls = banners.length > 1;
  const slideLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(banners.length).padStart(2, "0")}`;
  const activeBanner = banners[activeIndex] ?? banners[0];

  const sliderContent = showControls ? (
    <Swiper
      modules={[Autoplay, EffectFade]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      onSwiper={setSwiper}
      onSlideChange={(s) => setActiveIndex(s.realIndex)}
      autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
      speed={900}
      loop
      className="hero-banner-swiper h-full w-full"
    >
      {banners.map((banner) => (
        <SwiperSlide key={banner.banner_id} className="relative h-full w-full">
          <HeroSlide banner={banner} />
        </SwiperSlide>
      ))}
    </Swiper>
  ) : (
    <HeroSlide banner={banners[0]} />
  );

  const thumbnailButtons = showControls
    ? banners.map((banner, index) => {
        const thumb = getBannerImage(banner);
        if (!thumb) return null;

        return (
          <button
            key={banner.banner_id}
            type="button"
            aria-label={`Go to slide ${index + 1}: ${banner.title}`}
            aria-current={activeIndex === index ? "true" : undefined}
            onClick={() => swiper?.slideToLoop(index)}
            className={cn(
              "group relative h-10 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition duration-300 sm:h-12 sm:w-16 sm:rounded-xl",
              activeIndex === index
                ? "border-amber-400 shadow-lg shadow-amber-500/30 ring-2 ring-amber-400/40"
                : "border-white/20 opacity-75 hover:border-white/50 hover:opacity-100",
            )}
          >
            <Image
              src={getMediaUrl(thumb)}
              alt={banner.title}
              fill
              sizes="64px"
              className={cn(
                "object-cover transition duration-300",
                activeIndex === index ? "scale-100" : "scale-110 group-hover:scale-100",
              )}
            />
            <span
              className={cn(
                "absolute inset-0 transition",
                activeIndex === index ? "bg-amber-500/10" : "bg-stone-950/30 group-hover:bg-stone-950/10",
              )}
            />
          </button>
        );
      })
    : null;

  return (
    <section className="relative h-[100dvh] min-h-[520px] overflow-hidden bg-stone-950 text-white">
      {sliderContent}

      {showControls && (
        <div className="absolute left-3 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2 sm:left-5 sm:gap-2.5 md:left-8">
          {thumbnailButtons}
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 z-20 bg-linear-to-t from-stone-950/95 via-stone-950/60 to-transparent px-4 pb-4 pt-16 sm:px-6 sm:pb-6">
        <Container className="px-0">
          <div
            className={cn(
              "mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6",
              showControls && "pl-[4.25rem] sm:pl-[5.25rem] md:pl-24",
            )}
          >
            <div className="pointer-events-auto min-w-0 flex-1">
              <HeroSlideContent banner={activeBanner} isActive />
            </div>

            {showControls && (
              <div className="flex shrink-0 flex-row items-center gap-2 self-end sm:gap-3">
                <p className="hidden text-xs font-medium tabular-nums tracking-[0.18em] text-white/70 sm:block sm:text-sm">
                  {slideLabel}
                </p>

                <div className="flex items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Slide pagination">
                  {banners.map((banner, index) => (
                    <button
                      key={banner.banner_id}
                      type="button"
                      role="tab"
                      aria-label={`Go to slide ${index + 1}`}
                      aria-selected={activeIndex === index}
                      onClick={() => swiper?.slideToLoop(index)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300 sm:h-2",
                        activeIndex === index ? "w-6 bg-amber-400 sm:w-8" : "w-1.5 bg-white/35 hover:bg-white/60 sm:w-2",
                      )}
                    />
                  ))}
                </div>

                <p className="text-[10px] font-medium tabular-nums tracking-[0.15em] text-white/70 sm:hidden">
                  {slideLabel}
                </p>
              </div>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}

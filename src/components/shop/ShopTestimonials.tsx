"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import styles from "./ShopTestimonials.module.css";

import "swiper/css";

export type ShopTestimonial = {
  name: string;
  place: string;
  quote: string;
};

export default function ShopTestimonials({
  kicker,
  title,
  prevLabel,
  nextLabel,
  items,
}: {
  kicker: string;
  title: string;
  prevLabel: string;
  nextLabel: string;
  items: ShopTestimonial[];
}) {
  const swiperRef = useRef<SwiperType | null>(null);

  if (items.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <Image src="/images/sec-title-icon1.png" alt="" width={28} height={28} className={styles.leaf} />
            <p className={styles.kicker}>{kicker}</p>
            <h2 className={styles.title}>{title}</h2>
            <div className={styles.nav}>
              <button
                type="button"
                className={styles.navBtn}
                aria-label={prevLabel}
                onClick={() => swiperRef.current?.slidePrev()}
              >
                <ChevronLeft size={18} strokeWidth={2} />
              </button>
              <button
                type="button"
                className={styles.navBtn}
                aria-label={nextLabel}
                onClick={() => swiperRef.current?.slideNext()}
              >
                <ChevronRight size={18} strokeWidth={2} />
              </button>
            </div>
          </div>

          <div className={styles.carousel}>
            <Swiper
              modules={[A11y, Keyboard]}
              keyboard={{ enabled: true }}
              spaceBetween={30}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
            >
              {items.map((item) => (
                <SwiperSlide key={item.name}>
                  <blockquote className={styles.card}>
                    <p className={styles.quote}>{item.quote}</p>
                    <footer className={styles.person}>
                      <span className={styles.avatar}>
                        <span className={styles.avatarInner}>{item.name.slice(0, 1)}</span>
                        <span className={styles.quoteIcon}>
                          <Quote size={12} strokeWidth={2.2} />
                        </span>
                      </span>
                      <span>
                        <span className={styles.name}>{item.name}</span>
                        <span className={styles.place}>{item.place}</span>
                      </span>
                    </footer>
                  </blockquote>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}

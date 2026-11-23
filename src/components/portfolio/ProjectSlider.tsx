"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { Project } from "@/types";
import { getMediaUrl } from "@/lib/utils";
import ConceptArtwork from "./ConceptArtwork";
import { buildShowcaseItems, type ShowcaseItem } from "./showcaseItems";
import styles from "./ProjectSlider.module.css";

import "swiper/css";

const MAX_SLIDES_PER_VIEW = 2.1;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function SlideCard({ item }: { item: ShowcaseItem }) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {item.concept ? (
          <ConceptArtwork
            artworkLabel={item.concept.artworkLabel}
            artworkHeading={item.concept.artworkHeading}
            theme={item.concept.theme}
          />
        ) : item.image ? (
          <Image
            src={getMediaUrl(item.image)}
            alt={`${item.title} project preview`}
            fill
            sizes="(max-width: 760px) 92vw, (max-width: 1200px) 66vw, 48vw"
            className={styles.image}
          />
        ) : (
          <div className={styles.fallback}>
            <span>{item.category}</span>
            <span>Preview coming soon</span>
          </div>
        )}
        <span className={styles.badge}>{item.concept ? "Concept" : item.category}</span>
      </div>

      <div className={styles.body}>
        <p className={styles.metaRow}>
          <span className={styles.category}>{item.category}</span>
          {item.meta.map((value) => (
            <span key={value} className={styles.meta}>{value}</span>
          ))}
        </p>
        <h3 className={styles.title}>{item.title}</h3>
        {item.description && <p className={styles.description}>{item.description}</p>}
        {item.goal && (
          <p className={styles.goal}>
            <span>Goal</span>
            {item.goal}
          </p>
        )}
        {item.deliverables.length > 0 && (
          <ul className={styles.tags} aria-label="Deliverables">
            {item.deliverables.slice(0, 3).map((deliverable) => (
              <li key={deliverable}>{deliverable}</li>
            ))}
          </ul>
        )}
        <div className={styles.ctaRow}>
          <Link
            href={item.href ?? "/contact"}
            className={styles.cta}
            aria-label={item.href ? `View case study: ${item.title}` : `Start a project similar to the ${item.title.toLowerCase()}`}
          >
            {item.href ? "View case study" : "Start something similar"}
            <span aria-hidden="true">
              <ArrowUpRight size={16} strokeWidth={2} />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ProjectSlider({ projects }: { projects: Project[] }) {
  const items = buildShowcaseItems(projects);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (items.length === 0) return null;

  const hasMultiple = items.length > 1;
  // Swiper's loop mode needs at least twice the visible slides, otherwise it disables itself.
  const canLoop = items.length >= Math.ceil(MAX_SLIDES_PER_VIEW) * 2;

  const handleSwiper = (instance: SwiperType) => {
    setSwiper(instance);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) instance.autoplay?.stop();
  };

  return (
    <div className={styles.slider}>
      <Swiper
        modules={[A11y, Autoplay, Keyboard]}
        onSwiper={handleSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
        centeredSlides
        slideToClickedSlide
        slidesPerView={1.08}
        spaceBetween={14}
        breakpoints={{
          760: { slidesPerView: 1.5, spaceBetween: 20 },
          1200: { slidesPerView: MAX_SLIDES_PER_VIEW, spaceBetween: 28 },
        }}
        loop={canLoop}
        rewind={hasMultiple && !canLoop}
        speed={700}
        grabCursor={hasMultiple}
        keyboard={{ enabled: true, onlyInViewport: true }}
        autoplay={hasMultiple ? { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
        a11y={{
          prevSlideMessage: "Previous project",
          nextSlideMessage: "Next project",
          slideLabelMessage: "Project {{index}} of {{slidesLength}}",
        }}
        className={styles.swiper}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id} className={styles.slide}>
            <SlideCard item={item} />
          </SwiperSlide>
        ))}
      </Swiper>

      {hasMultiple && (
        <div className={styles.controls}>
          <div className={styles.progress}>
            <span className={styles.counter}>
              <strong>{pad(activeIndex + 1)}</strong> / {pad(items.length)}
            </span>
            <span className={styles.track} aria-hidden="true">
              <span className={styles.fill} style={{ width: `${((activeIndex + 1) / items.length) * 100}%` }} />
            </span>
          </div>
          <div className={styles.arrows}>
            <button type="button" className={styles.arrow} aria-label="Previous project" onClick={() => swiper?.slidePrev()}>
              <ArrowLeft aria-hidden="true" size={20} strokeWidth={1.8} />
            </button>
            <button type="button" className={styles.arrow} aria-label="Next project" onClick={() => swiper?.slideNext()}>
              <ArrowRight aria-hidden="true" size={20} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/constants/brand";
import type { Locale } from "@/lib/i18n/config";
import styles from "./ShopAbout.module.css";

export type AboutCopy = {
  aboutKicker: string;
  aboutTitle: string;
  aboutText: string;
  aboutPoint1: string;
  aboutPoint2: string;
  aboutPoint3: string;
  aboutPoint4: string;
  shopNow: string;
  offerTaste: string;
  offerFresh: string;
  offerHealthy: string;
  offerEveryday: string;
  offerSpecial: string;
  offerSeasonal: string;
};

const OFFERS = [
  {
    image: "/images/offer-1-1.png",
    width: 324,
    height: 319,
    kickerKey: "offerTaste",
    titleKey: "offerFresh",
    motion: "left",
  },
  {
    image: "/images/offer-1-2.png",
    width: 540,
    height: 319,
    kickerKey: "offerHealthy",
    titleKey: "offerEveryday",
    motion: "up",
  },
  {
    image: "/images/offer-1-3.png",
    width: 323,
    height: 319,
    kickerKey: "offerSpecial",
    titleKey: "offerSeasonal",
    motion: "right",
  },
] as const;

export default function ShopAbout({ locale, copy }: { locale: Locale; copy: AboutCopy }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);
  const points = [copy.aboutPoint1, copy.aboutPoint2, copy.aboutPoint3, copy.aboutPoint4];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.16 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`${styles.wrap} ${armed ? styles.armed : ""} ${visible ? styles.visible : ""}`}
    >
      <section className={styles.about} aria-labelledby="home-about-title">
        <Image
          src="/images/about-four-shape.png"
          alt=""
          width={190}
          height={136}
          className={styles.shape}
        />
        <div className={styles.container}>
          <div className={styles.row}>
            <div className={styles.imageCol}>
              <div className={styles.photo}>
                <Image
                  src="/images/about-four.png"
                  alt=""
                  width={571}
                  height={570}
                  className={styles.photoImage}
                />
                <div className={styles.logoBadge}>
                  <Image
                    src={BRAND.logo.symbol192}
                    alt={BRAND.name}
                    width={78}
                    height={78}
                    className={styles.logoImage}
                  />
                </div>
              </div>
            </div>

            <div className={styles.content}>
              <Image
                src="/images/sec-title-icon1.png"
                alt=""
                width={25}
                height={23}
                className={styles.leaf}
              />
              <p className={styles.kicker}>{copy.aboutKicker}</p>
              <h2 id="home-about-title" className={styles.title}>
                {copy.aboutTitle}
              </h2>
              <p className={styles.text}>{copy.aboutText}</p>
              <ul className={styles.list}>
                {points.map((point) => (
                  <li key={point}>
                    <span className={styles.check} aria-hidden="true">
                      {"\ue902"}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/${locale}/shop`} className={styles.cta}>
                {copy.shopNow}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.offers} aria-label={copy.aboutTitle}>
        <div className={styles.offerGrid}>
          {OFFERS.map((offer) => (
            <article
              key={offer.titleKey}
              className={`${styles.offer} ${styles[offer.motion]}`}
              style={{ backgroundImage: `url(${offer.image})` }}
            >
              <p className={styles.offerKicker}>{copy[offer.kickerKey]}</p>
              <h3 className={styles.offerTitle}>{copy[offer.titleKey]}</h3>
              <Link href={`/${locale}/shop`} className={styles.offerLink}>
                <span aria-hidden="true">{"\ue92c"}</span>
                {copy.shopNow}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

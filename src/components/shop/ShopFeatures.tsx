"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./ShopFeatures.module.css";

const FEATURES = [
  { icon: "\ue933", titleKey: "featureTech", textKey: "featureTechText", motion: "left" },
  { icon: "\ue934", titleKey: "featureFarmers", textKey: "featureFarmersText", motion: "left" },
  { icon: "\ue935", titleKey: "featureCertified", textKey: "featureCertifiedText", motion: "right" },
  { icon: "\ue936", titleKey: "featureDeliver", textKey: "featureDeliverText", motion: "right" },
] as const;

type FeatureCopy = {
  featureTech: string;
  featureTechText: string;
  featureFarmers: string;
  featureFarmersText: string;
  featureCertified: string;
  featureCertifiedText: string;
  featureDeliver: string;
  featureDeliverText: string;
  featureKicker: string;
  featureTitle: string;
};

export default function ShopFeatures({ copy }: { copy: FeatureCopy }) {
  const rootRef = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.2 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      className={`${styles.section} ${armed ? styles.armed : ""} ${visible ? styles.visible : ""}`}
      aria-label={copy.featureTitle}
    >
      <div className={styles.container}>
        <div className={styles.grid}>
          {FEATURES.map((feature, index) => (
            <article
              key={feature.titleKey}
              className={`${styles.card} ${feature.motion === "left" ? styles.fromLeft : styles.fromRight}`}
              style={{ animationDelay: `${index % 2 === 0 ? 0 : 200}ms` }}
            >
              <div className={styles.cardTop}>
                <span className={styles.icon} aria-hidden="true">
                  {feature.icon}
                </span>
                <span className={styles.count} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className={styles.title}>{copy[feature.titleKey]}</h3>
              <p className={styles.text}>{copy[feature.textKey]}</p>
            </article>
          ))}
        </div>

        <div className={styles.callout}>
          <div className={styles.photoWrap}>
            <Image
              src="/images/features-farmer.jpg"
              alt=""
              width={71}
              height={73}
              className={styles.photo}
            />
            <span className={styles.phone} aria-hidden="true">
              {"\ue92b"}
            </span>
          </div>
          <div className={styles.calloutCopy}>
            <p className={styles.kicker}>{copy.featureKicker}</p>
            <h2 className={styles.headline}>{copy.featureTitle}</h2>
          </div>
        </div>
      </div>
    </section>
  );
}

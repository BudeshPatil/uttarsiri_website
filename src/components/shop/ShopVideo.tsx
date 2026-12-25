"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import styles from "./ShopVideo.module.css";

const BORDERS = ["", styles.borderTwo, styles.borderThree, styles.borderFour, styles.borderFive, styles.borderSix];

export type VideoCopy = {
  discoverMore: string;
  videoTitleLine1: string;
  videoTitleLine2: string;
  videoWatch: string;
  videoStory: string;
  videoClose: string;
};

export default function ShopVideo({
  locale,
  copy,
  videoId = "",
}: {
  locale: Locale;
  copy: VideoCopy;
  videoId?: string;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const canPlay = videoId.length > 0;
  const playLabel = canPlay ? copy.videoWatch : copy.videoStory;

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
      { threshold: 0.28 },
    );
    observer.observe(root);

    const onScroll = () => {
      const bg = bgRef.current;
      if (!bg) return;
      const rect = root.getBoundingClientRect();
      const shift = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.12;
      bg.style.transform = `translate3d(0, ${shift}px, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section
      ref={rootRef}
      className={`${styles.section} ${armed ? styles.armed : ""} ${visible ? styles.visible : ""}`}
      aria-labelledby="home-video-title"
    >
      <div ref={bgRef} className={styles.bg} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true" />
      {BORDERS.map((borderClass, index) => (
        <span key={index} className={`${styles.border} ${borderClass}`} aria-hidden="true" />
      ))}

      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.left}>
            <Image
              src="/images/video-leaf.png"
              alt=""
              width={53}
              height={22}
              className={styles.leaf}
            />
            <h2 id="home-video-title" className={styles.title}>
              {copy.videoTitleLine1}{" "}
              <br />
              {copy.videoTitleLine2}
            </h2>
            <Link href={`/${locale}/shop`} className={styles.cta}>
              {copy.discoverMore}
            </Link>
          </div>

          <div className={styles.right}>
            <div className={styles.playWrap}>
              {canPlay ? (
                <button
                  type="button"
                  className={styles.play}
                  aria-label={playLabel}
                  onClick={() => setOpen(true)}
                >
                  <span aria-hidden="true">{"\ue91f"}</span>
                </button>
              ) : (
                <Link href={`/${locale}/about`} className={styles.play} aria-label={playLabel}>
                  <span aria-hidden="true">{"\ue91f"}</span>
                </Link>
              )}
              <span className={styles.ring} aria-hidden="true" />
              <span className={`${styles.ring} ${styles.ringTwo}`} aria-hidden="true" />
              <span className={`${styles.ring} ${styles.ringThree}`} aria-hidden="true" />
            </div>
            <p className={styles.watch}>{playLabel}</p>
          </div>
        </div>
      </div>

      {open && canPlay ? (
        <div className={styles.modal} role="presentation" onClick={() => setOpen(false)}>
          <div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-label={copy.videoWatch}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className={styles.close}
              onClick={() => setOpen(false)}
            >
              {copy.videoClose}
            </button>
            <iframe
              className={styles.frame}
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
              title={copy.videoWatch}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}

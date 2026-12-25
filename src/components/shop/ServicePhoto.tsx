"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./ShopServices.module.css";

export default function ServicePhoto({
  src,
  fallbackSrc,
  alt,
  sizes,
}: {
  src: string;
  fallbackSrc: string;
  alt: string;
  sizes: string;
}) {
  const [current, setCurrent] = useState(src || fallbackSrc);
  const [failed, setFailed] = useState(!src && !fallbackSrc);

  if (failed) {
    return (
      <span className={styles.fallback} aria-hidden="true">
        {alt.slice(0, 1)}
      </span>
    );
  }

  return (
    <Image
      src={current}
      alt={alt}
      fill
      sizes={sizes}
      className={styles.image}
      onError={() => {
        if (current !== fallbackSrc && fallbackSrc) {
          setCurrent(fallbackSrc);
          return;
        }
        setFailed(true);
      }}
    />
  );
}

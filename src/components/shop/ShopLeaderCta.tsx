import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/constants/brand";
import type { Locale } from "@/lib/i18n/config";
import styles from "./ShopLeaderCta.module.css";

export default function ShopLeaderCta({
  locale,
  title,
  cta,
}: {
  locale: Locale;
  title: string;
  cta: string;
}) {
  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <div className={styles.overlay} />
      <div className={styles.inner}>
        <div className={styles.lead}>
          <span className={styles.mark}>
            <Image src={BRAND.logo.symbol192} alt="" width={72} height={72} className={styles.logo} />
          </span>
          <h2 className={styles.title}>{title}</h2>
        </div>
        <Link href={`/${locale}/shop`} className={styles.cta}>
          {cta}
        </Link>
      </div>
    </section>
  );
}

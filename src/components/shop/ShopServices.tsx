import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServicePhoto from "@/components/shop/ServicePhoto";
import { getMediaUrl } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import type { Service } from "@/types";
import styles from "./ShopServices.module.css";

const FALLBACK_IMAGES = [
  "/images/about-farmers.jpg",
  "/images/about-card-products.jpg",
  "/images/about-card-organic.jpg",
  "/images/about-card-quality.jpg",
  "/images/features-farmer.jpg",
  "/images/cta-leader-bg.jpg",
] as const;

export function serviceImage(service: Service) {
  return getMediaUrl(service.banner_image || service.icon || service.gallery?.[0] || "");
}

export function serviceCategoryLabel(category: string | null | undefined, title: string) {
  const raw = category?.trim();
  if (!raw) return "";
  const pretty = raw
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
  if (pretty.toLowerCase() === title.trim().toLowerCase()) return "";
  return pretty;
}

export function serviceFallbackImage(service: Service, index: number) {
  const haystack = `${service.title} ${service.slug} ${service.category || ""}`.toLowerCase();
  if (/vegetable|fresh|produce/.test(haystack)) return "/images/about-card-products.jpg";
  if (/organic/.test(haystack)) return "/images/about-card-organic.jpg";
  if (/dairy|milk/.test(haystack)) return "/images/features-farmer.jpg";
  if (/agri|farm|grain/.test(haystack)) return "/images/about-farmers.jpg";
  return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
}

export default function ShopServices({
  locale,
  kicker,
  title,
  viewLabel,
  services,
}: {
  locale: Locale;
  kicker: string;
  title: string;
  viewLabel: string;
  services: Service[];
}) {
  if (services.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <Image src="/images/sec-title-icon1.png" alt="" width={28} height={28} className={styles.leaf} />
          <p className={styles.kicker}>{kicker}</p>
          <h2 className={styles.title}>{title}</h2>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => {
            const href = `/${locale}/services/${service.slug}`;
            const image = serviceImage(service);
            const fallbackSrc = serviceFallbackImage(service, index);
            return (
              <article key={service.service_id} className={styles.card}>
                <Link href={href} className={styles.media} aria-label={service.title}>
                  <ServicePhoto
                    src={image}
                    fallbackSrc={fallbackSrc}
                    alt={service.title}
                    sizes="(max-width: 575px) 90vw, (max-width: 991px) 45vw, 270px"
                  />
                </Link>
                <div className={styles.body}>
                  <h3 className={styles.name}>
                    <Link href={href}>{service.title}</Link>
                  </h3>
                  {service.short_description ? (
                    <p className={styles.text}>{service.short_description}</p>
                  ) : null}
                  <Link href={href} className={styles.arrow} aria-label={`${viewLabel}: ${service.title}`}>
                    <ArrowRight size={16} strokeWidth={2.2} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

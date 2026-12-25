import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import ServicePhoto from "@/components/shop/ServicePhoto";
import { serviceFallbackImage, serviceImage } from "@/components/shop/ShopServices";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getPublicServices } from "@/services/public.service";
import type { Service } from "@/types";
import styles from "./services.module.css";

export const revalidate = 60;

const SERVICE_ICONS = ["\ue92e", "\ue92f", "\ue930", "\ue931"] as const;

function serviceIcon(service: Service, index: number) {
  const haystack = `${service.title} ${service.slug} ${service.category || ""}`.toLowerCase();
  if (/vegetable|fresh|produce/.test(haystack)) return "\ue92f";
  if (/dairy|milk/.test(haystack)) return "\ue931";
  if (/organic|paint|electric|home/.test(haystack)) return "\ue930";
  if (/agri|farm|grain/.test(haystack)) return "\ue92e";
  return SERVICE_ICONS[index % SERVICE_ICONS.length];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = getDictionary(raw);
  return {
    title: dict.home.servicesPageTitle,
    description: dict.home.servicesPageBody,
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const services = await getPublicServices({ limit: "100" });
  const categories = [
    dict.home.grains,
    dict.home.pulses,
    dict.home.flour,
    dict.about.spices,
    dict.home.chutney,
    dict.home.sweets,
  ];

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div className={styles.headerInner}>
          <p className={styles.breadcrumb}>
            <Link href={`/${locale}`}>{dict.nav.home}</Link>
            <span>{dict.nav.services}</span>
          </p>
          <h1 className={`${styles.headerTitle} font-display`}>{dict.home.servicesPageTitle}</h1>
        </div>
      </section>

      <section className={styles.features} aria-label={dict.home.servicesPageTitle}>
        <div className={styles.container}>
          <div className={styles.featureGrid}>
            <article className={styles.feature}>
              <Link href="#services-we-offer" className={styles.featureMedia}>
                <Image
                  src="/images/services/features-v1-img1.jpg"
                  alt=""
                  width={370}
                  height={400}
                  className={styles.featureImage}
                />
                <span className={styles.featureTitle}>{dict.home.featureQuality}</span>
              </Link>
            </article>
            <article className={styles.feature}>
              <Link href="#services-we-offer" className={styles.featureMedia}>
                <Image
                  src="/images/services/features-v1-img2.jpg"
                  alt=""
                  width={370}
                  height={400}
                  className={styles.featureImage}
                />
                <span className={styles.featureTitle}>{dict.home.featureSourcing}</span>
              </Link>
            </article>
            <article className={`${styles.feature} ${styles.featureGold}`}>
              <span className={styles.featureGoldBg} aria-hidden="true" />
              <Image
                src="/images/services/features-v1-img3.jpg"
                alt=""
                width={195}
                height={195}
                className={styles.featureRound}
              />
              <p className={`${styles.featureGoldTitle} font-script`}>{dict.home.featureRegional}</p>
              <Link href={`/${locale}/shop`} className={styles.featureGoldCta}>
                {dict.home.discoverMore}
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.categories} aria-label={dict.about.categoriesLabel}>
        <div className={styles.container}>
          <ul className={styles.categoryList}>
            {categories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.quality} aria-labelledby="services-quality-title">
        <span className={styles.qualityShape} aria-hidden="true" />
        <div className={styles.qualityGrid}>
          <div className={styles.qualityPhoto}>
            <Image
              src="/images/services/providing-quality-v1-img.jpg"
              alt={dict.home.qualityTitle}
              width={720}
              height={640}
              className={styles.qualityImage}
            />
            <Image
              src="/images/services/providing-quality.png"
              alt=""
              width={150}
              height={150}
              className={styles.qualityStamp}
            />
          </div>
          <div className={styles.qualityCopy}>
            <Image src="/images/services/sec-title-icon2.png" alt="" width={28} height={28} className={styles.leaf} />
            <p className={styles.qualityKicker}>{dict.home.qualityKicker}</p>
            <h2 id="services-quality-title" className={`${styles.qualityTitle} font-display`}>
              {dict.home.qualityTitle}
            </h2>
            <ul className={styles.qualityList}>
              <li>
                <span className={styles.qualityIcon} aria-hidden="true">
                  {"\ue92e"}
                </span>
                <div>
                  <h3>{dict.home.qualityHealthy}</h3>
                  <p>{dict.home.qualityHealthyText}</p>
                </div>
              </li>
              <li>
                <span className={styles.qualityIcon} aria-hidden="true">
                  {"\ue932"}
                </span>
                <div>
                  <h3>{dict.home.qualityFarm}</h3>
                  <p>{dict.home.qualityFarmText}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="services-we-offer" className={styles.offers} aria-labelledby="services-offer-title">
        <div className={styles.container}>
          <div className={styles.offerHeading}>
            <Image src="/images/sec-title-icon1.png" alt="" width={28} height={28} className={styles.leaf} />
            <p className={styles.kicker}>{dict.home.servicesKicker}</p>
            <h2 id="services-offer-title" className={`${styles.offerTitle} font-display`}>
              {dict.home.servicesTitle}
            </h2>
          </div>

          {services.length === 0 ? (
            <p className={styles.empty}>{dict.home.servicesEmpty}</p>
          ) : (
            <div className={styles.grid}>
              {services.map((service, index) => {
                const href = `/${locale}/services/${service.slug}`;
                return (
                  <article key={service.service_id} className={styles.card}>
                    <Link href={href} className={styles.media} aria-label={service.title}>
                      <ServicePhoto
                        src={serviceImage(service)}
                        fallbackSrc={serviceFallbackImage(service, index)}
                        alt={service.title}
                        sizes="(max-width: 699px) 92vw, (max-width: 1099px) 45vw, 270px"
                      />
                    </Link>
                    <span className={styles.cardIcon} aria-hidden="true">
                      {serviceIcon(service, index)}
                    </span>
                    <div className={styles.body}>
                      <h3 className={styles.name}>
                        <Link href={href}>{service.title}</Link>
                      </h3>
                      {service.short_description ? <p className={styles.text}>{service.short_description}</p> : null}
                      <Link href={href} className={styles.more} aria-label={`${dict.home.serviceView}: ${service.title}`}>
                        <ArrowRight size={18} strokeWidth={2.2} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShopTestimonials from "@/components/shop/ShopTestimonials";
import ShopVideo from "@/components/shop/ShopVideo";
import { TESTIMONIALS } from "@/constants/site";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import styles from "./about.module.css";

const FARMERS = [
  { image: "/images/about/farmer-1.jpg", roleKey: "farmer1Role", nameKey: "farmer1Name" },
  { image: "/images/about/farmer-2.jpg", roleKey: "farmer2Role", nameKey: "farmer2Name" },
  { image: "/images/about/farmer-3.jpg", roleKey: "farmer3Role", nameKey: "farmer3Name" },
  { image: "/images/about/farmer-4.jpg", roleKey: "farmer4Role", nameKey: "farmer4Name" },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = getDictionary(raw);
  return {
    title: dict.about.pageTitle,
    description: dict.about.body,
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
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
            <span>{dict.nav.about}</span>
          </p>
          <h1 className={`${styles.headerTitle} font-display`}>{dict.about.pageTitle}</h1>
        </div>
      </section>

      <section className={styles.story} aria-labelledby="about-story-title">
        <span className={styles.shape} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.copy}>
              <Image src="/images/sec-title-icon1.png" alt="" width={25} height={23} className={styles.leaf} />
              <p className={styles.kicker}>{dict.home.aboutKicker}</p>
              <h2 id="about-story-title" className={`${styles.headline} font-display`}>
                {dict.about.headline}
              </h2>
              <h3 className={styles.lead}>{dict.home.leaderTitle}</h3>
              <p className={styles.body}>{dict.about.body}</p>

              <ul className={styles.points}>
                <li>
                  <span className={styles.pointIcon} aria-hidden="true">
                    {"\ue92d"}
                  </span>
                  <h3>{dict.about.naturalTitle}</h3>
                  <p>{dict.about.naturalText}</p>
                </li>
                <li>
                  <span className={styles.pointIcon} aria-hidden="true">
                    {"\ue92f"}
                  </span>
                  <h3>{dict.about.healthyTitle}</h3>
                  <p>{dict.about.healthyText}</p>
                </li>
              </ul>

              <Link href={`/${locale}/shop`} className={styles.cta}>
                {dict.home.discoverMore}
              </Link>
              <Image
                src="/images/about/about-3-arrow.png"
                alt=""
                width={89}
                height={62}
                className={styles.arrow}
              />
            </div>

            <div className={styles.photoCol}>
              <Image
                src="/images/about/about-3-icon.png"
                alt=""
                width={150}
                height={150}
                className={styles.stamp}
              />
              <div className={styles.photo}>
                <Image
                  src="/images/about/about-v3-img1.jpg"
                  alt={dict.about.headline}
                  width={570}
                  height={640}
                  className={styles.photoImage}
                  priority
                />
              </div>
            </div>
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

      <ShopVideo locale={locale} copy={dict.home} />

      <ShopTestimonials
        kicker={dict.home.testimonialKicker}
        title={dict.home.testimonialTitle}
        prevLabel={dict.home.testimonialPrev}
        nextLabel={dict.home.testimonialNext}
        items={TESTIMONIALS}
      />

      <section className={styles.farmers} aria-labelledby="about-farmers-title">
        <div className={styles.container}>
          <div className={styles.farmersHeading}>
            <Image src="/images/sec-title-icon1.png" alt="" width={25} height={23} className={styles.leaf} />
            <p className={styles.kicker}>{dict.about.farmersKicker}</p>
            <h2 id="about-farmers-title" className={`${styles.farmersTitle} font-display`}>
              {dict.about.farmersTitle}
            </h2>
          </div>
          <div className={styles.farmerGrid}>
            {FARMERS.map((farmer) => (
              <article key={farmer.image} className={styles.farmer}>
                <div className={styles.farmerPhoto}>
                  <Image
                    src={farmer.image}
                    alt={dict.about[farmer.nameKey]}
                    width={370}
                    height={420}
                    className={styles.farmerImage}
                  />
                </div>
                <div className={styles.farmerTitle}>
                  <p>{dict.about[farmer.roleKey]}</p>
                  <h3>{dict.about[farmer.nameKey]}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

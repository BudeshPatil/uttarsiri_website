import Link from "next/link";
import { notFound } from "next/navigation";
import ServicePhoto from "@/components/shop/ServicePhoto";
import { serviceCategoryLabel, serviceFallbackImage, serviceImage } from "@/components/shop/ShopServices";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getPublicServiceBySlug } from "@/services/public.service";
import styles from "./service.module.css";

export const revalidate = 60;

export default async function ShopServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const service = await getPublicServiceBySlug(slug);
  if (!service) notFound();

  const image = serviceImage(service);
  const category = serviceCategoryLabel(service.category, service.title);
  const overview = service.overview || service.description || service.short_description || "";

  return (
    <article className={styles.page}>
      <div className={styles.container}>
        <Link href={`/${locale}/services`} className={styles.back}>
          {dict.home.serviceBack}
        </Link>
        <div className={styles.hero}>
          <ServicePhoto
            src={image}
            fallbackSrc={serviceFallbackImage(service, 0)}
            alt={service.title}
            sizes="(max-width: 768px) 100vw, 720px"
          />
        </div>
        <p className={styles.kicker}>{category || dict.home.servicesTitle}</p>
        <h1 className={styles.title}>{service.title}</h1>
        {service.short_description ? <p className={styles.lead}>{service.short_description}</p> : null}
        {overview ? <div className={styles.body}>{overview}</div> : null}
      </div>
    </article>
  );
}

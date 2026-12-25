import Link from "next/link";
import { CalendarDays, UserRound } from "lucide-react";
import BlogPhoto from "@/components/shop/BlogPhoto";
import type { Locale } from "@/lib/i18n/config";
import { getMediaUrl } from "@/lib/utils";
import type { Blog } from "@/types";
import styles from "./ShopBlogs.module.css";

const FALLBACK_IMAGES = [
  "/images/about-farmers.jpg",
  "/images/about-card-organic.jpg",
  "/images/about-card-quality.jpg",
] as const;

export function blogHref(locale: Locale, slug: string) {
  return `/${locale}/blogs/${encodeURIComponent(slug)}`;
}

export function blogFallbackImage(index: number) {
  return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
}

export function formatBlogDate(value: string | undefined, locale: Locale) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale === "en" ? "en-IN" : locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function ShopBlogs({
  locale,
  title,
  blogs,
}: {
  locale: Locale;
  title: string;
  blogs: Blog[];
}) {
  if (blogs.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.grid}>
          {blogs.slice(0, 3).map((blog, index) => {
            const href = blogHref(locale, blog.slug);
            const image = getMediaUrl(blog.cover_image);
            const date = formatBlogDate(blog.created_at, locale);
            return (
              <article key={blog.blog_id} className={styles.card}>
                <Link href={href} className={styles.media} aria-label={blog.title}>
                  <BlogPhoto
                    src={image}
                    fallbackSrc={FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]}
                    alt={blog.title}
                    sizes="(max-width: 767px) 90vw, 360px"
                  />
                </Link>
                <p className={styles.meta}>
                  {date ? (
                    <span>
                      <CalendarDays size={14} strokeWidth={1.8} />
                      {date}
                    </span>
                  ) : null}
                  {blog.author ? (
                    <span>
                      <UserRound size={14} strokeWidth={1.8} />
                      {blog.author}
                    </span>
                  ) : null}
                </p>
                <h3 className={styles.name}>
                  <Link href={href}>{blog.title}</Link>
                </h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

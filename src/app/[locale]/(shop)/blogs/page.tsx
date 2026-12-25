import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, UserRound } from "lucide-react";
import BlogPhoto from "@/components/shop/BlogPhoto";
import { blogFallbackImage, blogHref, formatBlogDate } from "@/components/shop/ShopBlogs";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMediaUrl } from "@/lib/utils";
import { getPublicBlogs } from "@/services/public.service";
import styles from "./blogs.module.css";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = getDictionary(raw);
  return {
    title: dict.home.blogsTitle,
    description: dict.home.blogsPageBody,
  };
}

export default async function BlogsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const blogs = await getPublicBlogs({ limit: "100" });

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.heading}>
          <Image src="/images/sec-title-icon1.png" alt="" width={28} height={28} className={styles.leaf} />
          <p className={styles.kicker}>{dict.home.blogsKicker}</p>
          <h1 className={`${styles.title} font-display`}>{dict.home.blogsTitle}</h1>
          <p className={styles.intro}>{dict.home.blogsPageBody}</p>
        </header>

        {blogs.length === 0 ? (
          <p className={styles.empty}>{dict.home.blogsEmpty}</p>
        ) : (
          <div className={styles.grid}>
            {blogs.map((blog, index) => {
              const href = blogHref(locale, blog.slug);
              const date = formatBlogDate(blog.created_at, locale);
              const excerpt = blog.excerpt?.trim();
              const showExcerpt = Boolean(excerpt && excerpt !== blog.title);
              return (
                <article key={blog.blog_id} className={styles.card}>
                  <Link href={href} className={styles.media} aria-label={blog.title}>
                    <BlogPhoto
                      src={getMediaUrl(blog.cover_image)}
                      fallbackSrc={blogFallbackImage(index)}
                      alt={blog.title}
                      sizes="(max-width: 699px) 92vw, (max-width: 1099px) 45vw, 360px"
                    />
                  </Link>
                  <div className={styles.body}>
                    {date || blog.author ? (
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
                    ) : null}
                    <h2 className={styles.name}>
                      <Link href={href}>{blog.title}</Link>
                    </h2>
                    {showExcerpt ? <p className={styles.text}>{excerpt}</p> : null}
                    <Link href={href} className={styles.view}>
                      {dict.home.blogView}
                      <ArrowRight size={16} strokeWidth={2.2} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

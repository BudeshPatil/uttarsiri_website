import Link from "next/link";
import { notFound } from "next/navigation";
import BlogPhoto from "@/components/shop/BlogPhoto";
import { formatBlogDate } from "@/components/shop/ShopBlogs";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMediaUrl } from "@/lib/utils";
import { getPublicBlogBySlug } from "@/services/public.service";
import styles from "./blog.module.css";

export const revalidate = 60;

export default async function ShopBlogPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug: rawSlug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const blog = await getPublicBlogBySlug(decodeURIComponent(rawSlug));
  if (!blog) notFound();

  const date = formatBlogDate(blog.created_at, locale);
  const body = blog.content || blog.excerpt || "";

  return (
    <article className={styles.page}>
      <div className={styles.container}>
        <Link href={`/${locale}/blogs`} className={styles.back}>
          {dict.home.blogBack}
        </Link>
        <div className={styles.hero}>
          <BlogPhoto
            src={getMediaUrl(blog.cover_image)}
            fallbackSrc="/images/about-farmers.jpg"
            alt={blog.title}
            sizes="(max-width: 768px) 100vw, 760px"
          />
        </div>
        <p className={styles.meta}>
          {[date, blog.author].filter(Boolean).join(" · ")}
        </p>
        <h1 className={styles.title}>{blog.title}</h1>
        {body ? <div className={styles.body}>{body}</div> : null}
      </div>
    </article>
  );
}

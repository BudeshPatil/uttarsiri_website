import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPost, type BlogPost } from "@/content/blogs";
import { SITE } from "@/constants/site";
import JsonLd from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import styles from "./ArticlePage.module.css";

type Props = { params: Promise<{ slug: string }> };

function displayDate(date: string) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${date}T12:00:00`));
}

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedDate,
    section: post.category,
    tags: [post.category],
  });
}

function articleSchema(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const wordCount = [
    post.content.introduction,
    ...post.content.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.bullets ?? [])]),
    post.content.conclusion,
  ]
    .join(" ")
    .split(/\s+/).length;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.featuredImage),
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    articleSection: post.category,
    keywords: post.category,
    wordCount,
    timeRequired: `PT${parseInt(post.readingTime, 10) || 5}M`,
    inLanguage: "en-IN",
    author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE.name, url: SITE.url },
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": `${absoluteUrl("/blog")}#blog` },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const related = BLOG_POSTS.filter((candidate) => candidate.slug !== post.slug && candidate.category === post.category).concat(BLOG_POSTS.filter((candidate) => candidate.slug !== post.slug && candidate.category !== post.category)).slice(0, 3);

  return (
    <main className={styles.articlePage}>
      <JsonLd
        data={[
          articleSchema(post),
          breadcrumbSchema([
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <article>
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <Link className={styles.backLink} href="/blog"><ArrowLeft size={14} /> Back to all articles</Link>
            <p className={styles.eyebrow}>{post.category}</p>
            <h1>{post.title}</h1>
            <div className={styles.meta}><span>{displayDate(post.publishedDate)}</span><span>{post.readingTime}</span><span>{SITE.name}</span></div>
            <p className={styles.excerpt}>{post.excerpt}</p>
          </div>
        </header>
        <div className={styles.cover}>
          <Image src={post.featuredImage} alt={post.altText} fill priority sizes="(max-width: 760px) 100vw, 1120px" />
        </div>
        <div className={styles.body}>
          <p className={styles.intro}>{post.content.introduction}</p>
          {post.content.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            </section>
          ))}
          <p className={styles.conclusion}><strong>In conclusion</strong>{post.content.conclusion}</p>
        </div>
      </article>
      <section className={styles.related} aria-labelledby="related-title">
        <div className={styles.relatedHeading}><div><p className={styles.eyebrow}>Keep exploring</p><h2 id="related-title">Related articles</h2></div><Link href="/blog">View all articles</Link></div>
        <div className={styles.relatedGrid}>
          {related.map((item) => <Link className={styles.relatedCard} href={`/blog/${item.slug}`} key={item.id}>
            <div className={styles.relatedImage}><Image src={item.featuredImage} alt={item.altText} fill sizes="(max-width: 700px) 100vw, 33vw" /></div>
            <p>{item.category}</p><h3>{item.title}</h3>
          </Link>)}
        </div>
      </section>
      <section className={styles.cta}>
        <p className={styles.eyebrow}>Ready to build?</p>
        <h2>Have a digital idea? Let&apos;s make it <em>happen.</em></h2>
        <Link className={styles.roundLink} href="/contact"><span>Talk to Innoventies</span><span aria-hidden="true"><ArrowUpRight size={15} /></span></Link>
      </section>
    </main>
  );
}

"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/content/blogs";
import styles from "./BlogPage.module.css";

function displayDate(date: string) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${date}T12:00:00`));
}

export default function BlogBrowser() {
  const [category, setCategory] = useState<string>(BLOG_CATEGORIES[0]);
  const [query, setQuery] = useState("");
  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = category === BLOG_CATEGORIES[0] || post.category === category;
      const matchesQuery = !normalizedQuery || [post.title, post.category, post.excerpt].some((value) => value.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);
  const featuredPost = BLOG_POSTS[0];
  const isFiltering = category !== BLOG_CATEGORIES[0] || query.trim() !== "";
  const gridPosts = isFiltering ? filteredPosts : filteredPosts.filter((post) => post.id !== featuredPost?.id);

  return (
    <div className={styles.browser}>
      {featuredPost && (
        <section className={styles.featured} aria-label="Featured article">
          <Link className={styles.featuredImage} href={`/blog/${featuredPost.slug}`}>
            <Image src={featuredPost.featuredImage} alt={featuredPost.altText} fill priority sizes="(max-width: 760px) 100vw, 52vw" />
            <span className={styles.imageIndex}>Featured / 01</span>
          </Link>
          <div className={styles.featuredCopy}>
            <p className={styles.eyebrow}>{featuredPost.category} <span>·</span> {displayDate(featuredPost.publishedDate)}</p>
            <h2><Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link></h2>
            <p className={styles.featuredExcerpt}>{featuredPost.excerpt}</p>
            <div className={styles.meta}>{featuredPost.readingTime}</div>
            <Link className={styles.roundLink} href={`/blog/${featuredPost.slug}`}>
              <span>Read the article</span><span aria-hidden="true"><ArrowUpRight size={15} strokeWidth={1.4} /></span>
            </Link>
          </div>
        </section>
      )}

      <section className={styles.library} aria-labelledby="library-title">
        <div className={styles.libraryHeading}>
          <div><p className={styles.eyebrow}>The journal</p><h2 id="library-title">Ideas to move you forward.</h2></div>
          <p>Practical perspectives on digital design, technology, and building a stronger online presence.</p>
        </div>
        <div className={styles.controls}>
          <div className={styles.filters} role="group" aria-label="Filter articles by category">
            {BLOG_CATEGORIES.map((item) => (
              <button key={item} type="button" aria-pressed={category === item} className={category === item ? styles.activeFilter : ""} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
          <label className={styles.search}>
            <Search size={17} aria-hidden="true" />
            <span className={styles.srOnly}>Search articles by title, category, or summary</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles" />
            {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={16} /></button>}
          </label>
        </div>
        <p className={styles.resultCount} aria-live="polite">{filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}</p>
        {filteredPosts.length > 0 ? (
          <div className={styles.cardGrid}>
            {gridPosts.map((post, index) => (
              <article key={post.id} className={styles.card}>
                <Link className={styles.cardImage} href={`/blog/${post.slug}`}>
                  <Image src={post.featuredImage} alt={post.altText} fill sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw" />
                  <span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span>
                </Link>
                <div className={styles.cardBody}>
                  <p className={styles.cardMeta}>{post.category}<span>·</span>{displayDate(post.publishedDate)}</p>
                  <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p className={styles.cardExcerpt}>{post.excerpt}</p>
                  <div className={styles.cardFooter}><span>{post.readingTime}</span><Link href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}><ArrowRight size={17} /></Link></div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h3>No articles found</h3><p>Try another search or choose a different category.</p>
            <button type="button" onClick={() => { setQuery(""); setCategory(BLOG_CATEGORIES[0]); }}>Clear search and filters</button>
          </div>
        )}
      </section>
      <section className={styles.closing}>
        <p className={styles.eyebrow}>Have an idea in mind?</p>
        <h2>Let&apos;s make your next move <em>meaningful.</em></h2>
        <Link className={styles.roundLink} href="/contact"><span>Start a conversation</span><span aria-hidden="true"><ArrowUpRight size={15} strokeWidth={1.4} /></span></Link>
      </section>
    </div>
  );
}

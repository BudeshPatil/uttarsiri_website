import Image from "next/image";
import BlogBrowser from "./BlogBrowser";
import JsonLd from "@/components/seo/JsonLd";
import { BLOG_POSTS } from "@/content/blogs";
import { SITE } from "@/constants/site";
import { ORGANIZATION_ID, absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import styles from "./BlogPage.module.css";

const BLOG_DESCRIPTION =
  "Practical guides on website development, UI/UX design, eCommerce, web performance, and digital strategy from the Innoventies team in Bengaluru.";

export const metadata = pageMetadata({ title: "Blog: Web Design & Development Insights", description: BLOG_DESCRIPTION, path: "/blog" });

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${absoluteUrl("/blog")}#blog`,
  url: absoluteUrl("/blog"),
  name: `${SITE.name} Journal`,
  description: BLOG_DESCRIPTION,
  inLanguage: "en-IN",
  publisher: { "@id": ORGANIZATION_ID },
  blogPost: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: absoluteUrl(`/blog/${post.slug}`),
    datePublished: post.publishedDate,
    image: absoluteUrl(post.featuredImage),
    articleSection: post.category,
  })),
};

export default function BlogPage() {
  return (
    <main className={styles.blog}>
      <JsonLd data={[blogSchema, breadcrumbSchema([{ name: "Blog", path: "/blog" }])]} />
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Innoventies Journal</p>
          <h1>Insights <em>&amp; ideas.</em></h1>
          <div className={styles.heroBottom}>
            <p>Thoughtful perspectives on design, technology, and building digital experiences that help businesses move forward.</p>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <Image
            src="/images/iv-11.jpg"
            alt="A book titled Lead with Imagination with glasses and a pen resting on it, beside a coffee mug"
            fill
            priority
            sizes="(max-width: 900px) calc(100vw - 44px), 46vw"
          />
          <span className={styles.heroNote}>Ideas for what comes next&nbsp; ↘</span>
        </div>
      </section>
      <BlogBrowser />
    </main>
  );
}

import { BLOG_POSTS, getBlogPost } from "@/content/blogs";
import { OG_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "Article from the Innoventies Journal";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  return renderOgImage({
    eyebrow: post?.category ?? "Innoventies Journal",
    title: post?.title ?? "Insights & ideas from Innoventies",
    footer: post ? `Innoventies Journal · ${post.readingTime}` : "Innoventies Journal",
  });
}

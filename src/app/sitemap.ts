import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/content/blogs";
import { isDigitalProject } from "@/content/projects";
import { getPublicProjects, getPublicServices } from "@/services/public.service";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

const STATIC_PAGES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.8, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/process", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [services, projects] = await Promise.all([getPublicServices({ limit: "100" }), getPublicProjects({ limit: "100" })]);

  const staticEntries = STATIC_PAGES.map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const blogEntries = BLOG_POSTS.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(`${post.publishedDate}T00:00:00Z`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
    images: [absoluteUrl(post.featuredImage)],
  }));

  const serviceEntries = services
    .filter((service) => service.slug)
    .map((service) => ({
      url: absoluteUrl(`/services/${service.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const projectEntries = projects
    .filter((project) => project.slug && isDigitalProject(project))
    .map((project) => ({
      url: absoluteUrl(`/portfolio/${project.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [...staticEntries, ...serviceEntries, ...projectEntries, ...blogEntries];
}

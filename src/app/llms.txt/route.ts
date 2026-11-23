import { BLOG_POSTS } from "@/content/blogs";
import { SITE } from "@/constants/site";
import { SEO, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Plain-text site summary for AI assistants and answer engines (https://llmstxt.org). */
export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SEO.defaultDescription}`,
    "",
    `${SITE.name} is based in Electronic City, Bengaluru, Karnataka, India, and works with clients across India and remotely. Opening hours: ${SITE.hours.weekdays}; ${SITE.hours.saturday}.`,
    `Contact: ${SITE.email} · ${SITE.phone} · ${absoluteUrl("/contact")}`,
    "",
    "## Services",
    ...SEO.services.map((service) => `- [${service.name}](${absoluteUrl(service.path)}): ${service.description}`),
    "",
    "## Key pages",
    `- [Home](${absoluteUrl("/")}): Overview of services, approach, and process`,
    `- [Services](${absoluteUrl("/services")}): Detailed service descriptions and deliverables`,
    `- [Projects](${absoluteUrl("/portfolio")}): Project work and concept directions`,
    `- [Process](${absoluteUrl("/process")}): How projects move from discovery to launch and support`,
    `- [About](${absoluteUrl("/about")}): Mission, values, and how the team works`,
    `- [Contact](${absoluteUrl("/contact")}): Project enquiry form, email, phone, and address`,
    "",
    "## Articles",
    ...BLOG_POSTS.map((post) => `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.excerpt}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

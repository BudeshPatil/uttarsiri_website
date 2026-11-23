import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/portfolio/ProjectDetail";
import { getPublicProjectBySlug } from "@/services/public.service";
import { pageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPublicProjectBySlug(slug);
  if (!data) return { title: "Project Not Found", robots: { index: false } };

  const { project } = data;
  return pageMetadata({
    ...(project.meta_title ? { absoluteTitle: project.meta_title } : { title: project.title }),
    description: project.meta_description || project.short_description,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const data = await getPublicProjectBySlug(slug);
  if (!data) notFound();

  return <ProjectDetail project={data.project} relatedProjects={data.relatedProjects} />;
}

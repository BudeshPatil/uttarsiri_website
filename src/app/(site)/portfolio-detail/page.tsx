import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import ProjectDetail from "@/components/portfolio/ProjectDetail";
import { getPublicProjectBySlug, getPublicProjects } from "@/services/public.service";

interface Props {
  searchParams: Promise<{ slug?: string }>;
}

export const metadata: Metadata = {
  title: "Project Preview",
  description: "A preview of a featured project page.",
  robots: { index: false, follow: true },
};

export default async function PortfolioDetailPreviewPage({ searchParams }: Props) {
  const { slug } = await searchParams;

  if (slug) {
    redirect(`/portfolio/${slug}`);
  }

  const projects = await getPublicProjects({ limit: "1" });
  const firstProject = projects[0];

  if (!firstProject) notFound();

  const data = await getPublicProjectBySlug(firstProject.slug);
  if (!data) notFound();

  return <ProjectDetail project={data.project} relatedProjects={data.relatedProjects} />;
}

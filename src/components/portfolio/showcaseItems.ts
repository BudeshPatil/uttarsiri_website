import type { Project } from "@/types";
import { CONCEPT_PROJECTS, type ConceptProject } from "@/content/projects";

export interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  href?: string;
  meta: string[];
  goal?: string;
  deliverables: string[];
  concept?: ConceptProject;
}

function fromProject(project: Project): ShowcaseItem {
  const year = project.completion_date?.match(/\d{4}/)?.[0];
  return {
    id: project.project_id,
    title: project.title,
    category: project.category?.trim() || "Uncategorized",
    description: project.short_description || project.overview || "",
    image: project.cover_image,
    href: `/portfolio/${project.slug}`,
    meta: [project.location, year].filter((value): value is string => Boolean(value)),
    deliverables: [],
  };
}

function fromConcept(concept: ConceptProject): ShowcaseItem {
  return {
    id: concept.id,
    title: concept.title,
    category: concept.category,
    description: concept.description,
    meta: [],
    goal: concept.goal,
    deliverables: concept.deliverables,
    concept,
  };
}

export function buildShowcaseItems(projects: Project[]): ShowcaseItem[] {
  return projects.length > 0 ? projects.map(fromProject) : CONCEPT_PROJECTS.map(fromConcept);
}

import {
  getAllProjects,
  getProjectBySlug as getContentProjectBySlug,
  type ProjectContent,
} from "@/lib/content";
import type { ProjectSummary } from "@/lib/site-data";

export interface ProjectItem extends ProjectSummary {
  tags: string[];
  tag?: string;
  role: string;
  client: string;
  year: string;
  challenge_title: string;
  challenge: string;
}

function mapToProjectItem(project: ProjectContent): ProjectItem {
  return {
    title: project.title,
    slug: project.slug,
    year: project.year,
    description: project.description,
    images: project.images,
    link: project.link ?? undefined,
    tags: project.tags,
    tag: project.tag ?? undefined,
    role: project.role,
    client: project.client,
    challenge_title: project.challenge_title,
    challenge: project.challenge,
  };
}

export function getSortedAndDeduplicatedProjects(): ProjectItem[] {
  return getAllProjects().map(mapToProjectItem);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  const found = getContentProjectBySlug(slug);
  return found ? mapToProjectItem(found) : undefined;
}

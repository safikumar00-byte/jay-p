import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAdjacentProjects, getAllProjects, getProjectBySlug } from "@/lib/content";
import { ProjectDetailClient } from "@/components/pages/projects/ProjectDetailClient";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Jay Singh Chauhan" };
  }
  return {
    title: project.seo.title,
    description: project.seo.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const { project, prevProject, nextProject } = getAdjacentProjects(slug);

  if (!project || !prevProject || !nextProject) {
    notFound();
  }

  return (
    <ProjectDetailClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}

import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import {
  getAdjacentFigmaWorks,
  getAdjacentProjects,
  getAllFigmaWorks,
  getAllProjects,
  getFigmaWorkBySlug,
  getProjectBySlug,
} from "@/lib/content";
import { ProjectDetailClient } from "@/components/pages/projects/ProjectDetailClient";
import { FigmaCaseStudyClient } from "@/components/pages/case-studies/FigmaCaseStudyClient";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [
    ...getAllProjects().map((project) => ({
      slug: project.slug,
    })),
    ...getAllFigmaWorks().map((work) => ({
      slug: work.slug,
    })),
  ];
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (project) {
    return {
      title: project.seo.title,
      description: project.seo.description,
    };
  }
  const figmaWork = getFigmaWorkBySlug(slug);
  if (figmaWork) {
    return {
      title: figmaWork.seo.title,
      description: figmaWork.seo.description,
    };
  }
  return { title: "Project Not Found | V Sunil Kumar Reddy" };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  if (slug === "urban-sprouts") {
    redirect("https://www.behance.net/gallery/217229665/Urban-Sprouts");
  }

  const { project, prevProject, nextProject } = getAdjacentProjects(slug);

  if (project && prevProject && nextProject) {
    return (
      <ProjectDetailClient
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    );
  }

  const { work, prevWork, nextWork } = getAdjacentFigmaWorks(slug);
  if (work && prevWork && nextWork) {
    return (
      <FigmaCaseStudyClient
        work={work}
        prevWork={prevWork}
        nextWork={nextWork}
      />
    );
  }

  notFound();
}

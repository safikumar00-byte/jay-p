import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { cookies } from "next/headers";
import {
  getAdjacentFigmaWorks,
  getAdjacentProjects,
  getAllFigmaWorks,
  getAllProjects,
  getFigmaWorkBySlug,
  getProjectBySlug,
} from "@/lib/content";
import type { FigmaWorkContent } from "@/lib/content";
import { ProjectDetailClient } from "@/components/pages/projects/ProjectDetailClient";
import { FigmaCaseStudyClient } from "@/components/pages/case-studies/FigmaCaseStudyClient";
import {
  getProjectAccessCookieName,
  isLockedProjectSlug,
  verifyProjectAccessToken,
} from "@/lib/projectAccess";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

function createLockedShell(work: FigmaWorkContent): FigmaWorkContent {
  return {
    ...work,
    shortDescription: "This case study is protected.",
    overview: "Enter the project access code to view this case study.",
    sourceLinks: {
      figma: null,
      behance: null,
      liveApp: null,
      prototype: null,
      figmaEmbed: null,
    },
    previewScreens: [],
    tools: [],
    focusAreas: [],
    highlights: [],
    userFlows: [],
    stateFlows: [],
    screenCategories: [],
    interactiveScreens: [],
  };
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
    const isLockedByServer = isLockedProjectSlug(slug);
    const cookieStore = await cookies();
    const accessToken = cookieStore.get(getProjectAccessCookieName(slug))?.value;
    const isProjectUnlocked =
      !isLockedByServer ||
      verifyProjectAccessToken(slug, accessToken);
    const renderedWork = isLockedByServer && !isProjectUnlocked
      ? createLockedShell(work)
      : work;

    return (
      <FigmaCaseStudyClient
        work={renderedWork}
        prevWork={prevWork}
        nextWork={nextWork}
        isLockedByServer={isLockedByServer}
        isProjectUnlocked={isProjectUnlocked}
      />
    );
  }

  notFound();
}

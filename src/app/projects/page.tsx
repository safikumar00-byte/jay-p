import type { Metadata } from "next";
import { ProjectsClient } from "@/components/pages/projects/ProjectsClient";
import { getSeoMetadata } from "@/lib/content";

const projectsSeo = getSeoMetadata().routes.projects;

export const metadata: Metadata = {
  title: projectsSeo.title,
  description: projectsSeo.description,
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}

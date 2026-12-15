import project01 from "@/content/projects/project-01.json";
import project02 from "@/content/projects/project-02.json";
import project03 from "@/content/projects/project-03.json";
import project04 from "@/content/projects/project-04.json";
import project05 from "@/content/projects/project-05.json";
import project06 from "@/content/projects/project-06.json";
import project07 from "@/content/projects/project-07.json";
import project08 from "@/content/projects/project-08.json";
import project09 from "@/content/projects/project-09.json";
import project10 from "@/content/projects/project-10.json";
import project11 from "@/content/projects/project-11.json";
import project12 from "@/content/projects/project-12.json";
import project13 from "@/content/projects/project-13.json";
import project14 from "@/content/projects/project-14.json";
import project15 from "@/content/projects/project-15.json";
import project16 from "@/content/projects/project-16.json";
import project17 from "@/content/projects/project-17.json";
import project18 from "@/content/projects/project-18.json";
import project19 from "@/content/projects/project-19.json";
import project20 from "@/content/projects/project-20.json";
import type { ProjectContent } from "./types";

const RAW_PROJECT_CONTENT: ProjectContent[] = [
  project01,
  project02,
  project03,
  project04,
  project05,
  project06,
  project07,
  project08,
  project09,
  project10,
  project11,
  project12,
  project13,
  project14,
  project15,
  project16,
  project17,
  project18,
  project19,
  project20,
] as ProjectContent[];

function validateProjectRecords(records: ProjectContent[]): ProjectContent[] {
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const proj of records) {
    if (!proj.id || !proj.slug || !proj.title) {
      throw new Error(`Invalid project entry missing required fields: ${JSON.stringify(proj.id)}`);
    }
    if (seenIds.has(proj.id)) {
      throw new Error(`Duplicate project ID detected: ${proj.id}`);
    }
    if (seenSlugs.has(proj.slug)) {
      throw new Error(`Duplicate project slug detected: ${proj.slug}`);
    }
    seenIds.add(proj.id);
    seenSlugs.add(proj.slug);
  }

  return [...records].sort((a, b) => a.order - b.order);
}

const PUBLISHED_PROJECT_SLUGS = new Set([
  "bug-blooms",
  "volt-matrix",
  "urban-sprouts",
  "siddarth-forex",
  "lunex",
  "moon-safe",
]);

const VALIDATED_PROJECTS = validateProjectRecords(
  RAW_PROJECT_CONTENT.filter((p) => PUBLISHED_PROJECT_SLUGS.has(p.slug))
);

export function getAllProjects(): ProjectContent[] {
  return VALIDATED_PROJECTS;
}

export function getFeaturedProjects(limit?: number): ProjectContent[] {
  const featured = VALIDATED_PROJECTS.filter((p) => p.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export function getProjectBySlug(slug: string): ProjectContent | undefined {
  return VALIDATED_PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  project: ProjectContent | undefined;
  prevProject: ProjectContent | undefined;
  nextProject: ProjectContent | undefined;
} {
  const idx = VALIDATED_PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    return { project: undefined, prevProject: undefined, nextProject: undefined };
  }
  const len = VALIDATED_PROJECTS.length;
  return {
    project: VALIDATED_PROJECTS[idx],
    prevProject: VALIDATED_PROJECTS[(idx - 1 + len) % len],
    nextProject: VALIDATED_PROJECTS[(idx + 1) % len],
  };
}

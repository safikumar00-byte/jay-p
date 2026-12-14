"use client";

import React from "react";
import {
  AppBar,
  AvailabilityBar,
  Breadcrumb,
  Footer,
  SectionTitle,
} from "@/components/shared";
import { getProjectsPageContent, type ProjectContent } from "@/lib/content";
import { ProjectsGrid } from "./ProjectsGrid";

const pageContent = getProjectsPageContent();

export function ProjectsClient({
  allProjects,
}: {
  allProjects: ProjectContent[];
}) {
  return (
    <div className="w-full min-h-screen bg-background">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem]">
        <main className="main-grid flex flex-col gap-[50px] mt-2">
          <section
            id="projects"
            className="portfolio-section"
            aria-label="Selected Projects"
          >
            <Breadcrumb items={[{ label: pageContent.breadcrumbLabel }]} />
            <SectionTitle
              isH1
              title={pageContent.title}
              subtitle={pageContent.subtitle}
              rightContent={`${allProjects.length} Projects`}
            />
            <ProjectsGrid allProjects={allProjects} />
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}

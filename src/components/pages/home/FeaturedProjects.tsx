"use client";

import React from "react";
import { Button, ProjectCard, SectionTitle } from "@/components/shared";
import { getFeaturedProjects, getHomeContent } from "@/lib/content";

export function FeaturedProjects() {
  const section = getHomeContent().featuredProjects;
  const featured = getFeaturedProjects(section.count);

  return (
    <section id="featured-projects" className="portfolio-section">
      <SectionTitle
        title={section.title}
        subtitle={section.subtitle}
        rightContent={
          <div className="hidden sm:block">
            <Button href={section.ctaHref} variant="primary">
              {section.ctaLabel}
            </Button>
          </div>
        }
      />
      <div className="mt-6 px-4 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {featured.map((project, idx) => (
          <ProjectCard
            key={project.slug || `${project.title}-${idx}`}
            project={{
              title: project.title,
              slug: project.slug,
              year: project.year,
              description: project.description,
              images: project.images,
              link: project.link ?? undefined,
            }}
            index={idx}
          />
        ))}
      </div>
      <div className="mt-6 flex justify-center sm:hidden px-4">
        <Button href={section.ctaHref} variant="primary">
          {section.ctaLabel}
        </Button>
      </div>
    </section>
  );
}

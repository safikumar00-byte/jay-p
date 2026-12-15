"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { getProjectsPageContent, type ProjectContent } from "@/lib/content";
import {
  AppBar,
  AvailabilityBar,
  Breadcrumb,
  Footer,
  SectionTitle,
} from "@/components/shared";

interface ProjectDetailClientProps {
  project: ProjectContent;
  prevProject: ProjectContent;
  nextProject: ProjectContent;
}

const detailCopy = getProjectsPageContent().detailSection;

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const tags =
    project.tags && project.tags.length > 0
      ? project.tags
      : project.tag
        ? [project.tag]
        : ["Design", "Dev"];

  const liveUrl = project.links?.live || project.link;

  return (
    <div className="w-full min-h-screen bg-background">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem]">
        <main className="main-grid flex flex-col gap-[50px] mt-2">
          <section className="portfolio-section flex flex-col" aria-label={project.title}>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Projects", href: "/projects" },
                { label: project.title },
              ]}
            />

            <SectionTitle
              title={detailCopy.title}
              subtitle={detailCopy.subtitle}
              rightContent={
                liveUrl ? (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1 font-mona text-xs font-medium text-primary hover:underline transition-all"
                  >
                    {detailCopy.visitLiveLabel}
                    <FiArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ) : (
                  project.year || project.category
                )
              }
            />

            <div className="px-4 pt-6 pb-6 border-b border-border flex flex-col gap-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="font-mona text-xs font-semibold uppercase tracking-widest text-primary">
                  {detailCopy.badgeLabel}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-xs bg-tinted border border-border font-archivo text-[11px] font-medium text-body"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <h1 className="font-mona font-bold text-2xl sm:text-3xl text-title tracking-tight">
                {project.title}
              </h1>

              <p className="font-archivo text-sm sm:text-base text-body leading-relaxed font-normal">
                {project.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 mt-1 border-t border-border/60 font-archivo text-xs sm:text-sm">
                <div className="flex flex-col gap-0.5">
                  <span className="text-body/60 text-[11px] uppercase tracking-wider font-medium">
                    Role
                  </span>
                  <span className="font-medium text-title">
                    {project.role || "Design & Development"}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-body/60 text-[11px] uppercase tracking-wider font-medium">
                    Client
                  </span>
                  <span className="font-medium text-title">
                    {project.client || project.title}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-body/60 text-[11px] uppercase tracking-wider font-medium">
                    {project.year ? "Year" : "Category"}
                  </span>
                  <span className="font-medium text-title">
                    {project.year || project.category}
                  </span>
                </div>
              </div>
            </div>

            {project.challenge && (
              <div className="px-4 py-6 border-b border-border bg-tinted/30 flex flex-col gap-3">
                <h2 className="font-mona font-semibold text-base sm:text-lg text-title">
                  {project.challenge_title || detailCopy.defaultChallengeTitle}
                </h2>
                <p className="font-archivo text-xs sm:text-sm text-body leading-relaxed font-normal">
                  {project.challenge}
                </p>
              </div>
            )}

            {project.embedUrl ? (
              <div className="px-4 py-8">
                <div className="relative w-full overflow-hidden rounded-sm border border-border bg-tinted shadow-2xs">
                  <iframe
                    src={project.embedUrl}
                    title={`${project.title} Behance project`}
                    width="404"
                    height="316"
                    loading="lazy"
                    allowFullScreen
                    allow="clipboard-write"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="block h-[316px] w-full border-0 bg-white"
                  />
                </div>
              </div>
            ) : (
              <div className="px-4 py-8 flex flex-col gap-6">
                {project.images.map((src, idx) => (
                  <div
                    key={idx}
                    className="group relative w-full overflow-hidden rounded-sm border border-border bg-tinted shadow-2xs"
                  >
                    <Image
                      src={src}
                      alt={`${project.title} Screen ${idx + 1}`}
                      width={1600}
                      height={1000}
                      sizes="(max-width: 832px) 100vw, 800px"
                      className="w-full h-auto block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                      priority={idx === 0}
                    />
                  </div>
                ))}
              </div>
            )}

            {liveUrl && (
              <div className="px-4 pb-8 flex justify-center">
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-gradient-to-b from-primary to-primary-end text-white font-mona text-xs sm:text-sm font-medium shadow-xs hover:shadow-md hover:brightness-105 transition-all"
                >
                  {detailCopy.viewLiveButtonLabel}
                  <FiArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}

            <div className="border-t border-border pt-6 px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group p-4 border border-border rounded-xs bg-tinted/40 hover:bg-background hover:border-primary/40 transition-all flex flex-col gap-1"
              >
                <div className="flex items-center gap-1.5 text-xs font-archivo text-body group-hover:text-primary transition-colors">
                  <FiArrowLeft className="w-3.5 h-3.5" />
                  {detailCopy.previousLabel}
                </div>
                <span className="font-mona font-semibold text-sm sm:text-base text-title truncate">
                  {prevProject.title}
                </span>
              </Link>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="group p-4 border border-border rounded-xs bg-tinted/40 hover:bg-background hover:border-primary/40 transition-all flex flex-col gap-1 items-end text-right"
              >
                <div className="flex items-center gap-1.5 text-xs font-archivo text-body group-hover:text-primary transition-colors">
                  {detailCopy.nextLabel}
                  <FiArrowRight className="w-3.5 h-3.5" />
                </div>
                <span className="font-mona font-semibold text-sm sm:text-base text-title truncate w-full">
                  {nextProject.title}
                </span>
              </Link>
            </div>
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}

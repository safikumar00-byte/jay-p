"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ProjectCard } from "@/components/shared";
import type { ProjectContent } from "@/lib/content";

export function ProjectsGrid({ allProjects }: { allProjects: ProjectContent[] }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const visibleProjects = allProjects.slice(0, visibleCount);
  const hasMore = visibleCount < allProjects.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + 6, allProjects.length));
  }, [allProjects.length]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px", threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  return (
    <>
      <div className="mt-6 px-4 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {visibleProjects.map((project, idx) => (
          <ProjectCard
            key={`${project.slug}-${idx}`}
            project={{
              title: project.title,
              slug: project.slug,
              year: project.year,
              description: project.description,
              images: project.images,
              thumbnail: project.thumbnail ?? undefined,
              link: project.link ?? undefined,
            }}
            index={idx}
          />
        ))}
      </div>

      {hasMore && (
        <div
          ref={sentinelRef}
          className="w-full py-8 flex justify-center items-center font-archivo text-xs text-title-by select-none"
        >
          <span>Loading more projects...</span>
        </div>
      )}
    </>
  );
}

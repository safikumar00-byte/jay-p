"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Button, SectionTitle } from "@/components/shared";
import { getAllProjects, getWorkWithMeContent } from "@/lib/content";

const selectedProjectsContent = getWorkWithMeContent().selectedProjects;

export function SelectedProjects() {
  const [projects] = useState(() =>
    getAllProjects().slice(0, selectedProjectsContent.count)
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  const count = projects.length;
  const activeProject = projects[((currentIndex % count) + count) % count];

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePrev, handleNext]);

  if (!activeProject || count === 0) return null;

  const getSlotStyle = (idx: number) => {
    let diff = idx - currentIndex;
    while (diff > count / 2) diff -= count;
    while (diff < -count / 2) diff += count;

    if (diff === 0) {
      return {
        pos: "center" as const,
        left: "16.6667%",
        width: "66.6667%",
        opacity: 1,
        scale: 1,
        zIndex: 20,
        pointerEvents: "auto" as const,
      };
    }
    if (diff === -1) {
      return {
        pos: "left" as const,
        left: "0%",
        width: "16.6667%",
        opacity: 1,
        scale: 1,
        zIndex: 10,
        pointerEvents: "auto" as const,
      };
    }
    if (diff === 1) {
      return {
        pos: "right" as const,
        left: "83.3333%",
        width: "16.6667%",
        opacity: 1,
        scale: 1,
        zIndex: 10,
        pointerEvents: "auto" as const,
      };
    }
    if (diff < -1) {
      return {
        pos: "off-left" as const,
        left: "-16.6667%",
        width: "16.6667%",
        opacity: 0,
        scale: 0.96,
        zIndex: 0,
        pointerEvents: "none" as const,
      };
    }
    return {
      pos: "off-right" as const,
      left: "100%",
      width: "16.6667%",
      opacity: 0,
      scale: 0.96,
      zIndex: 0,
      pointerEvents: "none" as const,
    };
  };

  return (
    <section
      id="selected-projects"
      className="portfolio-section"
      aria-label="Selected Projects"
    >
      <SectionTitle
        title={selectedProjectsContent.title}
        rightContent={
          <Button variant="primary" href={selectedProjectsContent.ctaHref}>
            {selectedProjectsContent.ctaLabel}
          </Button>
        }
      />

      <div className="relative bg-background border-b border-border overflow-hidden select-none">
        <div
          style={{ left: "16.6667%" }}
          className="absolute top-0 bottom-0 w-[1px] bg-border z-30 pointer-events-none"
        />
        <div
          style={{ left: "83.3333%" }}
          className="absolute top-0 bottom-0 w-[1px] bg-border z-30 pointer-events-none"
        />

        <div className="relative w-full h-[220px] sm:h-[300px] md:h-[360px] lg:h-[390px] overflow-hidden">
          {projects.map((project, idx) => {
            const slot = getSlotStyle(idx);
            const isCenter = slot.pos === "center";
            const isLeft = slot.pos === "left";
            const isRight = slot.pos === "right";
            const imgSrc = decodeURI(project.images[0]);

            return (
              <motion.div
                key={project.slug}
                initial={false}
                animate={{
                  left: slot.left,
                  width: slot.width,
                  opacity: slot.opacity,
                  scale: slot.scale,
                  zIndex: slot.zIndex,
                }}
                transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  pointerEvents: slot.pointerEvents,
                }}
                className="p-2.5 sm:p-4 md:p-5"
              >
                <div
                  onClick={() => {
                    if (isLeft) handlePrev();
                    if (isRight) handleNext();
                  }}
                  className={`relative w-full h-full rounded-xl border border-border/80 overflow-hidden bg-tinted ${
                    isCenter
                      ? "cursor-pointer"
                      : "cursor-pointer hover:opacity-95"
                  }`}
                  title={isCenter ? `View ${project.title}` : project.title}
                >
                  {isCenter ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      data-eye-cursor="true"
                      className="w-full h-full block relative cursor-pointer no-underline"
                    >
                      <Image
                        src={imgSrc}
                        alt={project.title}
                        fill
                        unoptimized
                        priority
                        className="object-cover object-top select-none pointer-events-none"
                      />
                    </Link>
                  ) : (
                    <Image
                      src={imgSrc}
                      alt={project.title}
                      fill
                      unoptimized
                      priority
                      className="object-cover object-top select-none pointer-events-none"
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="w-full flex items-start">
          <div className="w-1/6 p-2.5 sm:p-4 md:p-5 pt-3 sm:pt-4 flex items-start justify-start">
            <button
              type="button"
              onClick={handlePrev}
              className="dots-underline font-archivo text-xs sm:text-sm md:text-base text-body hover:text-title cursor-pointer select-none transition-colors leading-tight"
            >
              Previous
            </button>
          </div>

          <div className="w-4/6 p-2.5 sm:p-4 md:p-5 pt-3 sm:pt-4 min-h-[72px] sm:min-h-[64px] flex items-start">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activeProject.slug}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col w-full"
              >
                <div className="flex items-baseline justify-between w-full gap-2">
                  <h3 className="font-mona font-semibold text-base sm:text-lg md:text-xl text-title leading-tight">
                    <Link
                      href={`/projects/${activeProject.slug}`}
                      className="dots-underline hover:text-primary transition-colors"
                    >
                      {activeProject.title}
                    </Link>
                  </h3>
                  <span className="font-archivo text-xs sm:text-sm text-body/60 select-none shrink-0">
                    {activeProject.year || activeProject.category}
                  </span>
                </div>
                <p className="font-archivo text-xs sm:text-sm text-body leading-relaxed mt-1.5 line-clamp-2 sm:line-clamp-3">
                  {activeProject.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="w-1/6 p-2.5 sm:p-4 md:p-5 pt-3 sm:pt-4 flex items-start justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="dots-underline font-archivo text-xs sm:text-sm md:text-base text-body hover:text-title cursor-pointer select-none transition-colors leading-tight"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

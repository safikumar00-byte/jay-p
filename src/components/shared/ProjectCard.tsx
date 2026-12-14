"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { FiArrowUpRight, FiEye } from "react-icons/fi";
import type { ProjectSummary } from "@/lib/site-data";
import { Button } from "./Button";

function NoiseOverlay() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-20 pointer-events-none mix-blend-multiply z-20 contrast-125"
      aria-hidden="true"
    >
      <filter id="monoNoiseFilterCard">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.5"
          numOctaves="2"
          stitchTiles="stitch"
        />
        <feColorMatrix
          type="matrix"
          values="
            0 0 0 0 0
            0 0 0 0 0
            0 0 0 0 0
            0 0 0 0.5 0
          "
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#monoNoiseFilterCard)" />
    </svg>
  );
}

export function ProjectCard({
  project,
  index = 0,
}: {
  project: ProjectSummary;
  index?: number;
}) {
  const [hovered, setHovered] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 24, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  const slug = project.slug;
  const imageSrc =
    project.images && project.images.length > 0
      ? project.images[0]
      : "/exp-1.webp";

  const updateCursor = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  return (
    <div className="group flex flex-col gap-4">
      <Link
        href={`/projects/${slug}`}
        className="w-full rounded-3xl border border-border bg-[var(--background)] p-2 transition-colors duration-300 block cursor-pointer"
      >
        <div
          className="relative w-full aspect-[16/11] rounded-2xl border border-border/60 bg-tinted pt-4 sm:pt-5 px-4 sm:px-5 pb-0 flex flex-col justify-end overflow-hidden transition-colors duration-500 ease-in-out"
          onMouseEnter={(e) => {
            setHovered(true);
            updateCursor(e);
          }}
          onMouseMove={updateCursor}
          onMouseLeave={() => setHovered(false)}
        >
          <Image
            src="/project-hover.webp"
            alt="Project Hover Animation"
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className={`object-cover transition-opacity duration-500 ease-in-out pointer-events-none z-10 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />
          <NoiseOverlay />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
                delay: (index % 6) * 0.06,
              },
            }}
            viewport={{ once: true, margin: "0px" }}
            className="relative w-full h-[90%] sm:h-[92%] rounded-t-lg sm:rounded-t-xl overflow-hidden shadow-lg z-30 pointer-events-none"
          >
            <Image
              src={imageSrc}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </motion.div>

          <motion.div
            className="hidden sm:block absolute top-0 left-0 z-40 pointer-events-none"
            style={{ x: smoothX, y: smoothY }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: hovered ? 1 : 0,
              scale: hovered ? 1 : 0.5,
            }}
            transition={{
              opacity: { duration: 0.15 },
              scale: { type: "spring", stiffness: 350, damping: 22 },
            }}
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <Button
                variant="secondary"
                aria-label={`View ${project.title}`}
                tabIndex={-1}
                className="!p-3.5 !rounded-full shadow-2xl backdrop-blur-md bg-white/95 text-title border border-border/60"
              >
                <FiEye className="w-5 h-5 text-title" aria-hidden="true" />
                <span className="sr-only">View {project.title}</span>
              </Button>
            </div>
          </motion.div>
        </div>
      </Link>

      <div className="flex flex-col gap-2 px-1">
        <div className="flex items-baseline justify-between gap-2">
          <Link href={`/projects/${slug}`}>
            <h3 className="font-mona text-base mb-1 sm:text-lg font-medium text-title hover:text-primary transition-colors">
              <span className="dots-underline">{project.title}</span>
            </h3>
          </Link>
          {project.year && (
            <span className="font-archivo text-xs sm:text-sm text-title-by shrink-0">
              {project.year}
            </span>
          )}
        </div>
        <p className="font-archivo text-xs sm:text-sm text-body leading-relaxed max-w-md line-clamp-3">
          {project.description}
        </p>
        <div className="mt-1 flex items-center gap-4 flex-wrap">
          <Link
            href={`/projects/${slug}`}
            className="inline-block font-archivo text-xs sm:text-sm text-foreground-40 hover:text-foreground-90 transition-colors cursor-pointer"
          >
            <span className="dots-underline">View Details</span>
          </Link>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-archivo text-xs sm:text-sm text-title hover:text-primary transition-colors"
            >
              <span className="dots-underline">Link</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiFigma,
  FiLayers,
  FiSmartphone,
  FiMonitor,
} from "react-icons/fi";
import { SiFigma, SiReact, SiTailwindcss } from "react-icons/si";
import { PreviewLockModal, SectionTitle } from "@/components/shared";
import { PhoneMockupFrame } from "@/components/shared/PhoneMockupFrame";
import { getFigmaWorksContent } from "@/lib/content";

const figmaContent = getFigmaWorksContent();
const LOCKED_PRODUCT_SLUGS = new Set([
  "credbuddha",
  "turbopaisa",
  "school-management-system",
]);

const TOOL_ICON_MAP: Record<string, React.ReactNode> = {
  Figma: <SiFigma className="w-3.5 h-3.5 text-[#F24E1E]" />,
  "React.js": <SiReact className="w-3.5 h-3.5 text-[#61DAFB]" />,
  "Tailwind CSS": <SiTailwindcss className="w-3.5 h-3.5 text-[#06B6D4]" />,
  "User Flows": <FiLayers className="w-3.5 h-3.5 text-primary" />,
  "Design Systems": <FiFigma className="w-3.5 h-3.5 text-title" />,
  "Mobile UI": <FiSmartphone className="w-3.5 h-3.5 text-title" />,
  Prototyping: <FiLayers className="w-3.5 h-3.5 text-title" />,
  "Gamification UX": <FiLayers className="w-3.5 h-3.5 text-primary" />,
};

export function CuratedFigmaWorks() {
  const [lockedProject, setLockedProject] = useState<{
    title: string;
    slug: string;
  } | null>(null);

  return (
    <section id="curated-works">
      <SectionTitle
        title={figmaContent.sectionTitle}
        subtitle={figmaContent.sectionSubtitle}
      />

      <div className="relative mt-6 flex flex-col gap-6">
        <div className="hidden md:block absolute left-0 top-0 bottom-0 w-[100%] bg-diagonal-pattern border-r border-border pointer-events-none z-0" />

        {figmaContent.works.map((work, workIdx) => (
          <div
            key={work.id}
            className="skh-lines grid grid-cols-1 md:grid-cols-12 relative z-10"
          >
            <div className="md:col-span-4 bg-transparent p-4 flex flex-col justify-start gap-1">
              <p className="font-archivo text-md font-semibold text-title tracking-wider flex items-center gap-1.5 flex-wrap">
                <span>{work.badgeLabel}</span>
                {work.periodLabel && (
                  <span className="font-normal text-foreground-40 text-sm">
                    · {work.periodLabel}
                  </span>
                )}
              </p>
              <span className="font-mono text-xs text-body/75 flex items-center gap-1.5">
                {work.deviceType === "phone" ? (
                  <FiSmartphone className="w-3.5 h-3.5 text-primary/80" />
                ) : (
                  <FiMonitor className="w-3.5 h-3.5 text-primary/80" />
                )}
                {work.screenCountLabel}
              </span>
            </div>

            <div className="md:col-span-8 flex flex-col px-4 md:px-0">
              <Link
                href={`/projects/${work.slug}`}
                data-eye-cursor="true"
                onClick={(event) => {
                  if (!LOCKED_PRODUCT_SLUGS.has(work.slug)) return;
                  event.preventDefault();
                  setLockedProject({ title: work.title, slug: work.slug });
                }}
                className="group border border-border rounded-xs bg-background overflow-hidden flex flex-col shadow-2xs hover:border-primary/40 transition-colors"
              >
                {work.deviceType === "phone" ? (
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-tinted border-b border-border px-4 sm:px-6 pt-4 pb-2 flex items-end justify-center gap-2.5 sm:gap-4">
                    <Image
                      src="/project-hover.webp"
                      alt=""
                      fill
                      sizes="(max-width: 768px) 95vw, 540px"
                      className="object-cover opacity-0 transition-opacity duration-500 ease-in-out pointer-events-none z-0 group-hover:opacity-100"
                    />
                    {work.previewScreens.slice(0, 4).map((screenSrc, idx) => (
                      <div
                        key={screenSrc}
                        className={`relative z-10 w-[22%] max-w-[110px] aspect-[375/812] rounded-t-xl border-2 border-b-0 border-slate-800/90 bg-white shadow-md overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-y-1 ${
                          idx % 2 === 1 ? "translate-y-2" : "translate-y-0"
                        }`}
                      >
                        <Image
                          src={screenSrc}
                          alt={`${work.title} preview screen ${idx + 1}`}
                          fill
                          sizes="120px"
                          className="object-cover object-top"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-tinted border-b border-border">
                    <Image
                      src="/project-hover.webp"
                      alt=""
                      fill
                      sizes="(max-width: 768px) 95vw, 540px"
                      className="object-cover opacity-0 transition-opacity duration-500 ease-in-out pointer-events-none z-0 group-hover:opacity-100"
                    />
                    <Image
                      src={work.thumbnail}
                      alt={`${work.title} desktop UI preview`}
                      fill
                      sizes="(max-width: 768px) 95vw, 540px"
                      className="relative z-10 object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className="p-4 sm:p-5 flex flex-col gap-2">
                  <h3 className="font-mona text-lg sm:text-xl font-medium text-title flex items-baseline gap-2 flex-wrap">
                    <span className="font-medium text-title group-hover:text-primary transition-colors">
                      {work.title}
                    </span>
                    <span className="text-title-by font-medium text-base sm:text-lg">
                      {work.subtitle}
                    </span>
                  </h3>
                  <p className="font-archivo text-xs sm:text-sm text-body leading-relaxed max-w-2xl">
                    {work.shortDescription}
                  </p>
                </div>

                <div className="border-t border-border bg-background px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    {work.tools.map((tool, idx) => (
                      <motion.span
                        key={tool}
                        initial={{ opacity: 0, y: 6 }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.25,
                            delay: 0.03 * (idx + workIdx),
                          },
                        }}
                        viewport={{ once: true, margin: "-20px" }}
                        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-tinted border border-border/80 font-archivo text-[11px] font-medium text-title"
                      >
                        {TOOL_ICON_MAP[tool] || null}
                        <span>{tool}</span>
                      </motion.span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 font-mona text-xs font-medium text-primary group-hover:translate-x-0.5 transition-transform">
                    {LOCKED_PRODUCT_SLUGS.has(work.slug)
                      ? "Preview"
                      : figmaContent.exploreLabel}
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        ))}

        <PreviewLockModal
          isOpen={Boolean(lockedProject)}
          projectTitle={lockedProject?.title || ""}
          projectSlug={lockedProject?.slug || ""}
          onClose={() => setLockedProject(null)}
        />

        {figmaContent.externalApps?.map((app) => (
          <div
            key={app.id}
            className="skh-lines grid grid-cols-1 md:grid-cols-12 relative z-10"
          >
            <div className="md:col-span-4 bg-transparent p-4 flex flex-col justify-start gap-1">
              <p className="font-archivo text-md font-semibold text-title tracking-wider flex items-center gap-1.5 flex-wrap">
                <span>{app.badgeLabel}</span>
                <span className="font-normal text-foreground-40 text-sm">
                  · {app.categoryLabel}
                </span>
              </p>
              <span className="font-mono text-xs text-body/75 flex items-center gap-1.5">
                <FiSmartphone className="w-3.5 h-3.5 text-primary/80" />
                Live Expo Build
              </span>
            </div>

            <div className="md:col-span-8 flex flex-col px-4 md:px-0">
              <div className="group border border-border rounded-xs bg-background overflow-hidden flex flex-col shadow-2xs hover:border-primary/40 transition-colors">
                <a
                  href={app.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-eye-cursor="true"
                  aria-label={`Open ${app.title} in new tab`}
                  className="block no-underline"
                >
                  {app.thumbnails?.length ? (
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-tinted border-b border-border px-4 sm:px-6 pt-4 pb-2 flex items-end justify-center gap-2.5 sm:gap-4">
                      <Image
                        src="/project-hover.webp"
                        alt=""
                        fill
                        sizes="(max-width: 768px) 95vw, 540px"
                        className="object-cover opacity-0 transition-opacity duration-500 ease-in-out pointer-events-none z-0 group-hover:opacity-100"
                      />
                      {app.thumbnails.slice(0, 4).map((thumbnail, idx) => (
                        <div
                          key={thumbnail}
                          className={`relative z-10 w-[22%] max-w-[110px] aspect-[375/812] rounded-t-xl border-2 border-b-0 border-slate-800/90 bg-white shadow-md overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-y-1 ${
                            idx % 2 === 1 ? "translate-y-2" : "translate-y-0"
                          }`}
                        >
                          <Image
                            src={thumbnail}
                            alt={`${app.title} preview screen ${idx + 1}`}
                            fill
                            sizes="120px"
                            className="object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>
                  ) : app.thumbnail ? (
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-tinted border-b border-border">
                      <Image
                        src="/project-hover.webp"
                        alt=""
                        fill
                        sizes="(max-width: 768px) 95vw, 540px"
                        className="object-cover opacity-0 transition-opacity duration-500 ease-in-out pointer-events-none z-0 group-hover:opacity-100"
                      />
                      <Image
                        src={app.thumbnail}
                        alt={`${app.title} preview`}
                        fill
                        sizes="(max-width: 768px) 95vw, 540px"
                        className="relative z-10 object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-tinted border-b border-border px-4 sm:px-6 pt-4 pb-2 flex items-end justify-center">
                      <Image
                        src="/project-hover.webp"
                        alt=""
                        fill
                        sizes="(max-width: 768px) 95vw, 540px"
                        className="object-cover opacity-0 transition-opacity duration-500 ease-in-out pointer-events-none z-0 group-hover:opacity-100"
                      />
                      <PhoneMockupFrame
                        className="relative z-10 w-[120px] sm:w-[140px] translate-y-2 transition-transform duration-300 ease-out group-hover:translate-y-1"
                        screenClassName="aspect-[375/812] flex flex-col items-center justify-center p-3 text-center bg-gradient-to-b from-background to-tinted"
                        showHomeIndicator={false}
                      >
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-2">
                          <FiSmartphone className="w-4 h-4" />
                        </div>
                        <span className="font-mona font-semibold text-[10px] sm:text-[11px] text-title leading-tight">
                          {app.title}
                        </span>
                        <span className="font-mono text-[8px] text-body/70 mt-1 break-all">
                          expo.app
                        </span>
                      </PhoneMockupFrame>
                    </div>
                  )}
                </a>

                <div className="p-4 sm:p-5 flex flex-col gap-2">
                  <h3 className="font-mona text-lg sm:text-xl font-medium text-title flex items-baseline gap-2 flex-wrap">
                    <span className="font-medium text-title">{app.title}</span>
                    <span className="text-title-by font-medium text-base sm:text-lg">
                      {app.subtitle}
                    </span>
                  </h3>
                  <p className="font-archivo text-xs sm:text-sm text-body leading-relaxed max-w-2xl">
                    {app.description}
                  </p>
                </div>

                <div className="border-t border-border bg-background px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-tinted border border-border/80 font-archivo text-[11px] font-medium text-title">
                    <FiSmartphone className="w-3.5 h-3.5 text-primary" />
                    <span>Mobile App</span>
                  </span>

                  <a
                    href={app.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-gradient-to-b from-primary to-primary-end text-white font-mona text-xs font-medium shadow-2xs hover:brightness-105 transition-all"
                  >
                    <span>{app.actionLabel}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

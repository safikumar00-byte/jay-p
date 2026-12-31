"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiExternalLink, FiLock } from "react-icons/fi";
import { SiFigma } from "react-icons/si";
import type { FigmaWorkContent } from "@/lib/content";
import {
  AppBar,
  AvailabilityBar,
  Breadcrumb,
  Footer,
  MediaLightboxModal,
  PreviewLockModal,
  SectionTitle,
  type LightboxMediaItem,
} from "@/components/shared";
import { InteractiveScreensShowcase } from "./InteractiveScreensShowcase";
import { UserFlowDiagram } from "./UserFlowDiagram";
import { StateFlowGallery } from "./StateFlowGallery";
import { ApplicationScreenGallery } from "./ApplicationScreenGallery";

interface FigmaCaseStudyClientProps {
  work: FigmaWorkContent;
  prevWork: FigmaWorkContent;
  nextWork: FigmaWorkContent;
  isLockedByServer?: boolean;
  isProjectUnlocked?: boolean;
}

interface LightboxState {
  items: LightboxMediaItem[];
  index: number;
  title: string;
  eyebrow?: string;
}

export function FigmaCaseStudyClient({
  work,
  prevWork,
  nextWork,
  isLockedByServer = false,
  isProjectUnlocked = true,
}: FigmaCaseStudyClientProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [isPreviewLockOpen, setIsPreviewLockOpen] = useState(
    isLockedByServer && !isProjectUnlocked
  );
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const isLockedProduct =
    isLockedByServer || [
      "credbuddha",
      "turbopaisa",
      "school-management-system",
    ].includes(work.slug);

  const handleOpenImage = (
    items: LightboxMediaItem[],
    index: number,
    title: string,
    eyebrow?: string,
    triggerEl?: HTMLElement | null
  ) => {
    lastTriggerRef.current = triggerEl || null;
    setLightbox({ items, index, title, eyebrow });
  };

  const handleCloseLightbox = () => {
    setLightbox(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      setTimeout(() => trigger.focus({ preventScroll: true }), 20);
    }
  };

  const handleFlowSelect = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    const el = document.getElementById("screen-gallery");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const liveAppUrl = work.sourceLinks.liveApp;
  const liveAppLabel = work.sourceLinks.liveAppLabel || "View Live Application";
  const prototypeUrl = work.sourceLinks.prototype;
  const prototypeLabel = work.sourceLinks.prototypeLabel || "View Interactive Prototype";
  const figmaEmbedUrl = work.sourceLinks.figmaEmbed;

  const topRightHref = liveAppUrl || prototypeUrl;
  const topRightLabel = liveAppUrl
    ? liveAppLabel
    : prototypeUrl
      ? prototypeLabel
      : null;

  const hasMetaRow = Boolean(work.role || work.timeline || work.platformLabel);
  const hasFocusOrHighlights = work.focusAreas.length > 0 || work.highlights.length > 0;

  return (
    <div className="w-full min-h-screen bg-background">
      <AvailabilityBar />
      <AppBar />

      <div className="mx-auto w-full max-w-[52rem]">
        <main className="main-grid flex flex-col gap-[50px] mt-2">
          <section className="portfolio-section flex flex-col" aria-label={work.title}>
            <Breadcrumb
              items={[
                { label: "Curated UI/UX", href: "/#curated-works" },
                { label: work.title },
              ]}
            />

            <SectionTitle
              title={work.title}
              subtitle={work.subtitle}
              rightContent={
                isLockedProduct ? (
                  <button
                    type="button"
                    onClick={() => setIsPreviewLockOpen(true)}
                    className="group inline-flex cursor-pointer items-center gap-1 font-mona text-xs font-medium text-primary transition-all hover:underline"
                  >
                    <FiLock className="h-3.5 w-3.5" />
                    Preview
                  </button>
                ) : topRightHref && topRightLabel ? (
                  <a
                    href={topRightHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1 font-mona text-xs font-medium text-primary hover:underline transition-all"
                  >
                    {topRightLabel}
                    <FiArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ) : (
                  <span className="font-archivo text-xs text-body">
                    {work.screenCountLabel}
                  </span>
                )
              }
            />

            <div className="px-4 pt-6 pb-6 border-b border-border flex flex-col gap-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="font-mona text-xs font-semibold uppercase tracking-widest text-primary">
                  {work.badgeLabel}
                </span>
                {work.tools.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {work.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-xs bg-tinted border border-border font-archivo text-[11px] font-medium text-body"
                      >
                        #{tool}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <h1 className="font-mona font-bold text-2xl sm:text-3xl text-title tracking-tight">
                {work.title} — {work.subtitle}
              </h1>

              <p className="font-archivo text-sm sm:text-base text-body leading-relaxed font-normal">
                {work.overview}
              </p>

              {!isLockedProduct && (liveAppUrl || prototypeUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {liveAppUrl && (
                    <a
                      href={liveAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-gradient-to-b from-primary to-primary-end text-white font-mona text-xs sm:text-sm font-medium shadow-xs hover:shadow-md hover:brightness-105 transition-all"
                    >
                      <FiExternalLink className="w-3.5 h-3.5" />
                      <span>{liveAppLabel}</span>
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {prototypeUrl && (
                    <a
                      href={prototypeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-sm font-mona text-xs sm:text-sm font-medium transition-all ${
                        liveAppUrl
                          ? "border border-border bg-tinted text-title hover:border-primary/50 hover:bg-background"
                          : "bg-gradient-to-b from-primary to-primary-end text-white shadow-xs hover:shadow-md hover:brightness-105"
                      }`}
                    >
                      <SiFigma className="w-3.5 h-3.5" />
                      <span>{prototypeLabel}</span>
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}

              {hasMetaRow && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 mt-1 border-t border-border/60 font-archivo text-xs sm:text-sm">
                  {work.role && (
                    <div className="flex flex-col gap-0.5">
                      <span className="text-body/60 text-[11px] uppercase tracking-wider font-medium">
                        Role
                      </span>
                      <span className="font-medium text-title">{work.role}</span>
                    </div>
                  )}
                  {work.timeline && (
                    <div className="flex flex-col gap-0.5">
                      <span className="text-body/60 text-[11px] uppercase tracking-wider font-medium">
                        Timeline
                      </span>
                      <span className="font-medium text-title">{work.timeline}</span>
                    </div>
                  )}
                  {work.platformLabel && (
                    <div className="flex flex-col gap-0.5">
                      <span className="text-body/60 text-[11px] uppercase tracking-wider font-medium">
                        Platform
                      </span>
                      <span className="font-medium text-title">{work.platformLabel}</span>
                    </div>
                  )}
                </div>
              )}

              {hasFocusOrHighlights && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {work.focusAreas.length > 0 && (
                    <div className="border border-border rounded-xs bg-tinted/30 p-3.5">
                      <h2 className="font-mona font-semibold text-xs uppercase tracking-wider text-title mb-2">
                        Focus Areas
                      </h2>
                      <ul className="space-y-1.5 font-archivo text-xs text-body">
                        {work.focusAreas.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-primary font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {work.highlights.length > 0 && (
                    <div className="border border-border rounded-xs bg-tinted/30 p-3.5">
                      <h2 className="font-mona font-semibold text-xs uppercase tracking-wider text-title mb-2">
                        Key Highlights
                      </h2>
                      <ul className="space-y-1.5 font-archivo text-xs text-body">
                        {work.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-primary font-bold">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {isLockedProduct ? (
              <div className="flex flex-col items-center gap-3 border-b border-border bg-tinted/30 px-4 py-10 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-primary">
                  <FiLock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-mona text-base font-semibold text-title">
                    Product preview is locked
                  </h2>
                  <p className="mt-1 font-archivo text-xs text-body">
                    Contact me to request access to this product.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPreviewLockOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-gradient-to-b from-primary to-primary-end px-5 py-2.5 font-mona text-xs font-medium text-white shadow-xs transition-all hover:brightness-105"
                >
                  <FiLock className="h-3.5 w-3.5" />
                  Preview
                </button>
              </div>
            ) : figmaEmbedUrl ? (
              <div
                id="explore-design-embed"
                className="px-4 py-6 border-b border-border bg-tinted/15 flex flex-col gap-3"
              >
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <div>
                    <h2 className="font-mona font-semibold text-base sm:text-lg text-title">
                      Explore the Design
                    </h2>
                    <p className="font-archivo text-xs text-body mt-0.5">
                      Interactive Figma file preview for {work.title}.
                    </p>
                  </div>
                </div>
                <div className="relative w-full overflow-hidden rounded-xs border border-border bg-white shadow-2xs aspect-[4/3] sm:aspect-[16/9]">
                  <iframe
                    src={figmaEmbedUrl}
                    title={`${work.title} Figma design file`}
                    className="w-full h-full border-0 block"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            ) : null}

            {!isLockedProduct && work.interactiveScreens.length > 0 && (
              <InteractiveScreensShowcase
                projectTitle={work.title}
                deviceType={work.deviceType}
                screens={work.interactiveScreens}
                missingMobileNotice={work.missingMobileNotice}
                onOpenImage={handleOpenImage}
              />
            )}

            {!isLockedProduct && work.userFlows.length > 0 && (
              <UserFlowDiagram
                steps={work.userFlows}
                activeCategoryId={selectedCategoryId}
                onSelectCategory={handleFlowSelect}
              />
            )}

            {!isLockedProduct && work.stateFlows.length > 0 && (
              <StateFlowGallery
                groups={work.stateFlows}
                onOpenImage={handleOpenImage}
              />
            )}

            {!isLockedProduct && (
              <ApplicationScreenGallery
                categories={work.screenCategories}
                selectedCategoryId={selectedCategoryId}
                onSelectCategory={setSelectedCategoryId}
                onOpenImage={handleOpenImage}
              />
            )}

            <div className="border-t border-border pt-6 px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href={`/projects/${prevWork.slug}`}
                className="group p-4 border border-border rounded-xs bg-tinted/40 hover:bg-background hover:border-primary/40 transition-all flex flex-col gap-1"
              >
                <div className="flex items-center gap-1.5 text-xs font-archivo text-body group-hover:text-primary transition-colors">
                  <FiArrowLeft className="w-3.5 h-3.5" />
                  Previous Case Study
                </div>
                <span className="font-mona font-semibold text-sm sm:text-base text-title truncate">
                  {prevWork.title}
                </span>
              </Link>

              <Link
                href={`/projects/${nextWork.slug}`}
                className="group p-4 border border-border rounded-xs bg-tinted/40 hover:bg-background hover:border-primary/40 transition-all flex flex-col gap-1 items-end text-right"
              >
                <div className="flex items-center gap-1.5 text-xs font-archivo text-body group-hover:text-primary transition-colors">
                  Next Case Study
                  <FiArrowRight className="w-3.5 h-3.5" />
                </div>
                <span className="font-mona font-semibold text-sm sm:text-base text-title truncate w-full">
                  {nextWork.title}
                </span>
              </Link>
            </div>
          </section>

          <Footer />
        </main>
      </div>

      <MediaLightboxModal
        isOpen={Boolean(lightbox)}
        items={lightbox?.items || []}
        activeIndex={lightbox?.index ?? 0}
        title={lightbox?.title || work.title}
        eyebrow={lightbox?.eyebrow}
        thumbnailsHeading={lightbox && lightbox.items.length > 1 ? "Screens in this view" : undefined}
        onClose={handleCloseLightbox}
        onSelectIndex={(idx) =>
          setLightbox((prev) => (prev ? { ...prev, index: idx } : null))
        }
      />
      <PreviewLockModal
        isOpen={isPreviewLockOpen}
        projectTitle={work.title}
        projectSlug={work.slug}
        onClose={() => setIsPreviewLockOpen(false)}
        onUnlocked={() => window.location.reload()}
      />
    </div>
  );
}

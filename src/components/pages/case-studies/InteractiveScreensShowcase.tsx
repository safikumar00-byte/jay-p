"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { TestimonialCarouselTrack } from "@/components/shared/TestimonialCarousel";
import { PhoneMockupFrame } from "@/components/shared/PhoneMockupFrame";
import type { LightboxMediaItem } from "@/components/shared";
import type { FigmaWorkScreenItem } from "@/lib/content";

interface InteractiveScreensShowcaseProps {
  projectTitle: string;
  deviceType: "phone" | "desktop";
  screens: FigmaWorkScreenItem[];
  missingMobileNotice?: string | null;
  onOpenImage?: (
    items: LightboxMediaItem[],
    index: number,
    title: string,
    eyebrow?: string,
    triggerEl?: HTMLElement | null
  ) => void;
}

export function InteractiveScreensShowcase({
  projectTitle,
  deviceType,
  screens,
  missingMobileNotice,
  onOpenImage,
}: InteractiveScreensShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = screens.length;
  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(id);
  }, [paused, total, handleNext]);

  if (total === 0) return null;

  const currentScreen = screens[safeIndex];

  return (
    <div className="px-4 py-6 border-b border-border bg-tinted/15">
      <div className="flex items-baseline justify-between gap-2 mb-4 flex-wrap">
        <div>
          <h2 className="font-mona font-semibold text-base sm:text-lg text-title">
            Interactive Screens
          </h2>
          <p className="font-archivo text-xs text-body mt-0.5">
            {deviceType === "phone"
              ? "Swipe or use arrow controls to browse every mobile screen inside the device frame."
              : "Desktop screen preview carousel reusing the portfolio horizontal slider controls."}
          </p>
        </div>
        <span className="font-mono text-xs text-title bg-tinted border border-border px-2 py-0.5 rounded-xs">
          {safeIndex + 1} / {total}
        </span>
      </div>

      {missingMobileNotice && (
        <div
          role="note"
          className="mb-4 p-3 rounded-xs border border-amber-300/70 bg-amber-50/70 text-xs font-archivo text-amber-950 leading-relaxed"
        >
          <span className="font-semibold">Desktop presentation preserved: </span>
          {missingMobileNotice}
        </div>
      )}

      <div className="skh-lines bg-diagonal-pattern border border-border rounded-xs p-4 sm:p-6">
        <TestimonialCarouselTrack
          items={screens}
          activeIndex={safeIndex}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelectIndex={setActiveIndex}
          onPauseChange={setPaused}
          prevLabel={`Previous ${projectTitle} screen`}
          nextLabel={`Next ${projectTitle} screen`}
          alwaysShowArrows
          showIndicators
          indicatorTotal={total}
          indicatorActiveIndex={safeIndex}
          getKey={(item) => item.id}
          renderItem={(screen, idx) => {
            const lightboxItems: LightboxMediaItem[] = screens.map((s) => ({
              src: s.src,
              alt: s.alt,
              title: s.title,
              caption: s.description,
            }));
            return deviceType === "phone" ? (
              <div className="flex flex-col items-center justify-center py-1">
                <button
                  type="button"
                  data-eye-cursor="true"
                  aria-label={`Inspect ${screen.title} in lightbox`}
                  onClick={(e) =>
                    onOpenImage?.(
                      lightboxItems,
                      idx,
                      `${projectTitle} — Interactive Screens`,
                      "Screen Preview",
                      e.currentTarget
                    )
                  }
                  className="text-left focus-visible:outline-2 focus-visible:outline-primary rounded-[38px]"
                >
                  <PhoneMockupFrame
                    className="w-[225px] sm:w-[255px]"
                    screenClassName="aspect-[375/812]"
                    showHomeIndicator={false}
                  >
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      fill
                      unoptimized
                      sizes="260px"
                      className="object-cover object-top"
                    />
                  </PhoneMockupFrame>
                </button>
              </div>
            ) : (
              <div className="mx-auto max-w-[680px]">
                <button
                  type="button"
                  data-eye-cursor="true"
                  aria-label={`Inspect ${screen.title} in lightbox`}
                  onClick={(e) =>
                    onOpenImage?.(
                      lightboxItems,
                      idx,
                      `${projectTitle} — Desktop Screens`,
                      "Screen Preview",
                      e.currentTarget
                    )
                  }
                  className="w-full text-left rounded-lg border border-border bg-white shadow-lg overflow-hidden block focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <div className="h-6 bg-tinted/80 border-b border-border px-3 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-neutral-300" />
                    <span className="w-2 h-2 rounded-full bg-neutral-300" />
                    <span className="w-2 h-2 rounded-full bg-neutral-300" />
                    <span className="ml-2 font-mono text-[10px] text-body/70 truncate">
                      {screen.title}
                    </span>
                  </div>
                  <div className="relative aspect-[1440/1024] w-full bg-neutral-100">
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 95vw, 680px"
                      className="object-cover object-top"
                    />
                  </div>
                </button>
              </div>
            );
          }}
        />

        <div className="mt-4 text-center max-w-md mx-auto">
          <p className="font-mona font-semibold text-sm text-title">
            {currentScreen.title}
          </p>
          <p className="font-archivo text-xs text-body mt-0.5">
            {currentScreen.description}
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  FiBatteryCharging,
  FiChevronDown,
  FiChevronUp,
  FiLock,
  FiMousePointer,
  FiPlus,
  FiRotateCw,
  FiShare,
  FiSidebar,
  FiSquare,
  FiWifi,
} from "react-icons/fi";
import { Button, SectionTitle } from "@/components/shared";
import { PhoneMockupFrame } from "@/components/shared/PhoneMockupFrame";
import { TestimonialCarouselTrack } from "@/components/shared/TestimonialCarousel";
import { getHomeContent, type PortfolioVersionItem } from "@/lib/content";
import { copyTextToClipboard } from "@/lib/clipboard";

type PortfolioVersion = PortfolioVersionItem;

const prevPortContent = getHomeContent().previousPortfolios;
const PORTFOLIOS: PortfolioVersion[] = prevPortContent.versions;
const CATEGORY_ORDER = [
  "Fintech & Loan Pages",
  "Prize & Spin Games",
  "Puzzle & Reward Games",
  "Rewards & Loyalty",
];

function ExperienceNavigationPanel({
  selected,
  categoryIndex,
  categoryCount,
  activeCategory,
  onSelectCategory,
  onInteract,
}: {
  selected: PortfolioVersion;
  categoryIndex: number;
  categoryCount: number;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  onInteract: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
            Browse experiences
          </span>
          <h3 className="mt-1 truncate font-mona text-lg font-semibold text-title sm:text-xl">
            {selected.title}
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-border bg-tinted px-2 py-1 font-mono text-[10px] text-body">
          {categoryIndex + 1}/{categoryCount}
        </span>
      </div>

      <p className="mt-2 font-archivo text-xs leading-relaxed text-body sm:text-sm">
        {selected.description}
      </p>

      <div className="my-4 border-b border-dashed border-border/80" />

      <div
        className={`grid gap-2 pr-1 overflow-y-auto`}
      >
        {CATEGORY_ORDER.map((category) => {
          const count = PORTFOLIOS.filter(
            (item) => item.category === category
          ).length;
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category)}
              className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${isActive
                  ? "border-primary/40 bg-primary/10"
                  : "border-border/70 bg-background hover:border-primary/25 hover:bg-tinted"
                }`}
            >
              <span
                className={`block font-mona text-xs font-semibold ${isActive ? "text-primary" : "text-title"
                  }`}
              >
                {category}
              </span>
              <span className="mt-1 block font-mono text-[10px] text-body">
                {count} experiences
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto pt-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="font-archivo text-[10px] uppercase tracking-wide text-body">
              Highlight
            </span>
            <span className="mt-1 block truncate font-mona text-xs text-title">
              {selected.stats.mostVisitedPage}
            </span>
          </div>
          <div>
            <span className="font-archivo text-[10px] uppercase tracking-wide text-body">
              Built with
            </span>
            <span className="mt-1 block truncate font-mona text-xs text-title">
              {selected.stats.contactClicked}
            </span>
          </div>
        </div>

        <Button
          type="button"
          onClick={onInteract}
          variant="primary"
          className="mt-4 w-full text-center"
        >
          Open {selected.title}
        </Button>
      </div>
    </div>
  );
}

function ScaledMobileExperienceScreen({
  item,
  shouldMountIframe,
  isActiveSlide,
  isInteracting,
  isLoading,
  isCopied,
  copyError,
  showTabs,
  isFullscreen,
  onToggleFullscreen,
  onToggleTabs,
  onSelectSlideIndex,
  onCopyUrl,
  onReload,
  onShare,
  onSetInteracting,
  onIframeLoad,
}: {
  item: PortfolioVersion;
  shouldMountIframe: boolean;
  isActiveSlide: boolean;
  isInteracting: boolean;
  isLoading: boolean;
  isCopied: boolean;
  copyError: string | null;
  showTabs: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onToggleTabs: () => void;
  onSelectSlideIndex: (index: number) => void;
  onCopyUrl: () => void;
  onReload: () => void;
  onShare: () => void;
  onSetInteracting: (active: boolean) => void;
  onIframeLoad: () => void;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [reloadNonce, setReloadNonce] = useState(0);
  const overlayDownXRef = useRef<number | null>(null);
  const [scaleFactor, setScaleFactor] = useState(0.64);
  const virtualWidth = 390;
  const [virtualHeight, setVirtualHeight] = useState(740);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const recalc = (w: number, h: number) => {
      if (w > 0 && h > 0) {
        const s = w / virtualWidth;
        setScaleFactor(s > 0 ? s : 0.64);
        setVirtualHeight(Math.max(520, Math.round(h / (s > 0 ? s : 0.64))));
      }
    };

    recalc(el.clientWidth, el.clientHeight);
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        recalc(entry.contentRect.width, entry.contentRect.height);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollIframe = (dir: "up" | "down") => {
    const el = iframeRef.current;
    if (el) {
      try {
        el.contentWindow?.scrollBy({
          top: dir === "down" ? 360 : -360,
          behavior: "smooth",
        });
      } catch {
        // Ignore if cross-origin
      }
    }
  };

  const handleIframeLoad = () => {
    const doc = iframeRef.current?.contentDocument;
    if (doc && doc.head) {
      if (!doc.getElementById("portfolio-mockup-scrollbar-hide")) {
        const style = doc.createElement("style");
        style.id = "portfolio-mockup-scrollbar-hide";
        style.textContent = `
          html, body {
            max-width: 100vw !important;
            overflow-x: hidden !important;
            scrollbar-width: none !important;
            -ms-overflow-style: none !important;
          }
          *, *::before, *::after {
            scrollbar-width: none !important;
            -ms-overflow-style: none !important;
          }
          html::-webkit-scrollbar,
          body::-webkit-scrollbar,
          *::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
          }
        `;
        doc.head.appendChild(style);
      }
      // Hide empty Chrome-saved folder-URL placeholder img elements without hiding real assets
      doc.querySelectorAll('img[src^="https://tejkunitsolutions.com/"]').forEach((imgEl) => {
        const img = imgEl as HTMLImageElement;
        if (img.complete && img.naturalWidth === 0) {
          img.style.display = "none";
        }
      });
    }
    onIframeLoad();
  };

  return (
    <div className="flex flex-col items-center justify-center py-1">
      <PhoneMockupFrame
        className="w-[265px] sm:w-[295px]"
        screenClassName="aspect-[9/17.5] flex flex-col"
      >
        {/* Mobile Status Bar */}
        <div className="h-5 bg-white text-body flex justify-between items-center px-3 text-[9px] font-sans font-medium select-none z-20 border-b border-neutral-100 shrink-0">
          <span>9:41</span>
          <div className="flex items-center gap-1 text-body">
            <FiWifi className="w-2.5 h-2.5" />
            <span className="text-[9px]">100%</span>
            <FiBatteryCharging className="w-3 h-3 text-green-600" />
          </div>
        </div>

        {/* Compact Mobile Browser Controls */}
        <div className="h-8 bg-[#f4f4f5] flex items-center justify-between px-2 gap-1.5 text-neutral-600 border-b border-neutral-200 select-none shrink-0 relative z-30">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFullscreen();
            }}
            className={`p-1 rounded text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer ${isFullscreen
                ? "bg-neutral-300/80 text-neutral-900 font-semibold"
                : "hover:bg-neutral-200/60"
              }`}
            title={isFullscreen ? "Show details panel" : "Expand preview area"}
            aria-label={isFullscreen ? "Show details panel" : "Expand preview area"}
          >
            <FiSidebar className="w-3 h-3" />
          </button>

          <div
            onClick={(e) => {
              e.stopPropagation();
              onCopyUrl();
            }}
            className="flex-1 min-w-0 h-5 bg-white rounded px-1.5 flex items-center justify-between text-[9px] text-neutral-800 border border-neutral-200 cursor-pointer hover:bg-neutral-50"
            title="Click to copy local path"
          >
            <div className="flex items-center gap-1 truncate pr-1">
              <FiLock className="w-2.5 h-2.5 text-neutral-400 shrink-0" />
              <span
                aria-live="polite"
                className="truncate font-sans text-neutral-800"
              >
                {copyError || (isCopied ? "Copied!" : item.version)}
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setReloadNonce((n) => n + 1);
                onReload();
              }}
              className="hover:text-neutral-900 p-0.5 shrink-0 cursor-pointer"
              title="Reload experience"
              aria-label={`Reload ${item.title}`}
            >
              <FiRotateCw className="w-2.5 h-2.5" />
            </button>
          </div>

          <div className="flex items-center gap-0.5 text-neutral-500 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onShare();
              }}
              className="p-1 hover:bg-neutral-200/60 rounded hover:text-neutral-800 cursor-pointer"
              title="Share link"
              aria-label={`Share ${item.title}`}
            >
              <FiShare className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                window.open(item.url, "_blank", "noopener,noreferrer");
              }}
              className="p-1 hover:bg-neutral-200/60 rounded hover:text-neutral-800 cursor-pointer"
              title="Open in new tab"
              aria-label={`Open ${item.title} in new tab`}
            >
              <FiPlus className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleTabs();
              }}
              className={`p-1 rounded hover:text-neutral-800 cursor-pointer ${showTabs
                  ? "bg-neutral-300/80 text-neutral-900"
                  : "hover:bg-neutral-200/60"
                }`}
              title="Tabs switcher"
              aria-label="Toggle tabs switcher"
            >
              <FiSquare className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Mobile Screen Viewport */}
        <div
          ref={viewportRef}
          className="flex-1 w-full relative overflow-hidden bg-neutral-100"
        >
          <AnimatePresence>
            {showTabs && isActiveSlide && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute top-2 right-2 left-2 z-30 bg-neutral-900/95 backdrop-blur-md border border-neutral-700 rounded-lg p-2 shadow-2xl flex flex-col gap-1 text-white max-h-[240px] overflow-y-auto"
              >
                <span className="text-[9px] font-sans font-semibold text-neutral-400 uppercase tracking-wider px-1">
                  Interactive Tabs
                </span>
                {PORTFOLIOS.map((tab, tabIdx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSlideIndex(tabIdx);
                    }}
                    className={`w-full text-left px-2 py-1 rounded text-[11px] font-sans flex items-center justify-between transition-colors cursor-pointer ${tab.id === item.id
                        ? "bg-blue-600 text-white font-medium"
                        : "hover:bg-neutral-800 text-neutral-300"
                      }`}
                  >
                    <span className="truncate">{tab.title}</span>
                    <span className="text-[9px] text-neutral-400 shrink-0 ml-2">
                      {tab.year}
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {isLoading && isActiveSlide && (
            <div className="absolute inset-0 z-10 bg-white flex flex-col items-center justify-center gap-2 text-neutral-500">
              <FiRotateCw className="animate-spin text-lg text-blue-500" />
              <span className="text-[11px] font-sans">Loading {item.version}...</span>
            </div>
          )}

          {!isInteracting && (
            <div
              data-eye-cursor="true"
              onMouseDown={(e) => {
                overlayDownXRef.current = e.clientX;
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (
                  overlayDownXRef.current !== null &&
                  Math.abs(e.clientX - overlayDownXRef.current) > 8
                ) {
                  overlayDownXRef.current = null;
                  return;
                }
                overlayDownXRef.current = null;
                onSetInteracting(true);
              }}
              className="absolute inset-0 z-20 bg-neutral-950/15 hover:bg-neutral-950/25 flex items-center justify-center cursor-pointer group transition-colors"
            >
              <div className="px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-neutral-900 font-mona text-[11px] font-semibold shadow-lg flex items-center gap-1.5 transform group-hover:scale-105 transition-transform">
                <FiMousePointer className="w-3.5 h-3.5 text-neutral-900" />
                <span>Click to interact</span>
              </div>
            </div>
          )}

          {isInteracting && isActiveSlide && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSetInteracting(false);
                }}
                className="absolute top-2 right-2 z-30 px-2 py-1 rounded-md bg-neutral-900/90 hover:bg-neutral-900 text-white font-mona text-[10px] font-medium border border-neutral-700 shadow-md backdrop-blur-sm transition-all cursor-pointer"
              >
                Exit interaction
              </button>

              <div className="absolute right-2 bottom-2.5 z-30 flex flex-col gap-1 select-none pointer-events-auto">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollIframe("up");
                  }}
                  className="w-6 h-6 rounded-md bg-neutral-900/90 hover:bg-neutral-800 text-white border border-neutral-700/80 shadow-md flex items-center justify-center cursor-pointer"
                  aria-label="Scroll mobile preview up"
                >
                  <FiChevronUp className="w-3.5 h-3.5 text-white" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollIframe("down");
                  }}
                  className="w-6 h-6 rounded-md bg-neutral-900/90 hover:bg-neutral-800 text-white border border-neutral-700/80 shadow-md flex items-center justify-center cursor-pointer"
                  aria-label="Scroll mobile preview down"
                >
                  <FiChevronDown className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </>
          )}

          <div
            style={{
              width: `${virtualWidth}px`,
              height: `${virtualHeight}px`,
              transform: `scale(${scaleFactor})`,
              transformOrigin: "top left",
            }}
            className={`overflow-hidden bg-white ${isInteracting && isActiveSlide ? "pointer-events-auto" : "pointer-events-none"
              }`}
          >
            {shouldMountIframe ? (
              <iframe
                key={`${item.id}-${reloadNonce}`}
                ref={iframeRef}
                src={item.url}
                title={item.title}
                onLoad={handleIframeLoad}
                className="w-full h-full border-0 bg-white select-none"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                }}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-tinted/40">
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                  {item.year}
                </span>
                <span className="font-mona font-semibold text-base text-title mt-1">
                  {item.title}
                </span>
                <span className="font-archivo text-xs text-body mt-1 max-w-[260px]">
                  {item.description}
                </span>
              </div>
            )}
          </div>
        </div>
      </PhoneMockupFrame>
    </div>
  );
}

export function PreviousPortfolios() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState(
    PORTFOLIOS[0]?.category ?? CATEGORY_ORDER[0]
  );
  const [categoryAutoPlay, setCategoryAutoPlay] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [showTabs, setShowTabs] = useState(false);
  const [interactingId, setInteractingId] = useState<string | null>(null);
  const sectionBodyRef = useRef<HTMLDivElement>(null);
  const isSectionInView = useInView(sectionBodyRef, {
    margin: "300px 0px 300px 0px",
    once: true,
  });

  const total = PORTFOLIOS.length;
  const safeIndex = ((activeIndex % total) + total) % total;
  const selected = PORTFOLIOS[safeIndex];
  const categoryItems = useMemo(
    () =>
      PORTFOLIOS.map((item, index) => ({
        item,
        index,
      })).filter(({ item }) => item.category === activeCategory),
    [activeCategory]
  );
  const categoryIndex = Math.max(
    categoryItems.findIndex(({ item }) => item.id === selected.id),
    0
  );

  const selectSlide = (idx: number) => {
    const nextIdx = ((idx % total) + total) % total;
    setActiveIndex(nextIdx);
    setShowTabs(false);
    setInteractingId(null);
  };

  const selectCategory = (category: string) => {
    const firstItem = PORTFOLIOS.find((item) => item.category === category);
    if (!firstItem) return;
    setActiveCategory(category);
    setCategoryAutoPlay(true);
    selectSlide(PORTFOLIOS.indexOf(firstItem));
  };

  useEffect(() => {
    if (
      !categoryAutoPlay ||
      interactingId ||
      categoryItems.length < 2
    ) {
      return;
    }

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutId = setTimeout(() => {
      setActiveIndex((currentIndex) => {
        const currentCategoryIndex = categoryItems.findIndex(
          ({ index }) => index === currentIndex
        );
        const nextCategoryIndex =
          (currentCategoryIndex + 1) % categoryItems.length;
        return categoryItems[nextCategoryIndex]?.index ?? currentIndex;
      });

      intervalId = setInterval(() => {
        setActiveIndex((currentIndex) => {
          const currentCategoryIndex = categoryItems.findIndex(
            ({ index }) => index === currentIndex
          );
          const nextCategoryIndex =
            (currentCategoryIndex + 1) % categoryItems.length;
          return categoryItems[nextCategoryIndex]?.index ?? currentIndex;
        });
      }, 2800);
    }, 1200);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [activeCategory, categoryAutoPlay, categoryItems, interactingId]);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (
        interactingId &&
        sectionBodyRef.current &&
        !sectionBodyRef.current.contains(e.target as Node)
      ) {
        setInteractingId(null);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [interactingId]);

  const copyUrl = async () => {
    try {
      await copyTextToClipboard(selected.url);
      setCopyError(null);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      setIsCopied(false);
      setCopyError("Could not copy this link. Select it manually.");
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: selected.title,
          text: selected.description,
          url: selected.url,
        });
      } catch {
        await copyUrl();
      }
    } else {
      copyUrl();
    }
  };

  return (
    <section id="previous-portfolios" className="portfolio-section w-full">
      <SectionTitle
        title={prevPortContent.title}
        subtitle={prevPortContent.subtitle}
      />

      <div
        ref={sectionBodyRef}
        className="mt-6 flex flex-col lg:flex-row items-stretch w-full overflow-hidden relative"
      >
        <motion.div
          animate={{
            width: isFullscreen ? 0 : "35.7%",
            opacity: isFullscreen ? 0 : 1,
            padding: isFullscreen ? 0 : "1rem",
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="skh-lines bg-diagonal-pattern overflow-hidden shrink-0 hidden lg:flex"
          style={{ pointerEvents: isFullscreen ? "none" : "auto" }}
        >
          <div className="h-full w-full rounded-2xl border border-border bg-background p-4">
            <ExperienceNavigationPanel
              selected={selected}
              categoryIndex={categoryIndex}
              categoryCount={categoryItems.length}
              activeCategory={activeCategory}
              onSelectCategory={selectCategory}
              onInteract={() => {
                setCategoryAutoPlay(false);
                setInteractingId(selected.id);
              }}
            />
          </div>
        </motion.div>

        <AnimatePresence>
          {!isFullscreen && (
            <motion.div
              initial={{ height: "auto", opacity: 1 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden skh-lines bg-diagonal-pattern p-3 sm:p-5 overflow-hidden"
            >
              <div className="w-full rounded-2xl border border-border bg-background p-4 sm:p-5">
                <ExperienceNavigationPanel
                  selected={selected}
                  categoryIndex={categoryIndex}
                  categoryCount={categoryItems.length}
                  activeCategory={activeCategory}
                  onSelectCategory={selectCategory}
                  onInteract={() => {
                    setCategoryAutoPlay(false);
                    setInteractingId(selected.id);
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Mockup Swipe Carousel reusing TestimonialCarouselTrack */}
        <div className="flex-1 skh-lines p-4 sm:p-6 flex flex-col items-center justify-center min-w-0 bg-tinted/10">
          <div className="w-full max-w-[440px] mx-auto">
            <TestimonialCarouselTrack
              items={categoryItems.map(({ item }) => item)}
              activeIndex={categoryIndex}
              onPrev={() =>
                selectSlide(
                  categoryItems[
                    (categoryIndex - 1 + categoryItems.length) %
                    categoryItems.length
                  ].index
                )
              }
              onNext={() =>
                selectSlide(
                  categoryItems[
                    (categoryIndex + 1) % categoryItems.length
                  ].index
                )
              }
              onSelectIndex={(index) =>
                selectSlide(categoryItems[index]?.index ?? safeIndex)
              }
              prevLabel="Previous interactive experience"
              nextLabel="Next interactive experience"
              alwaysShowArrows
              showIndicators
              indicatorWindowSize={7}
              indicatorTotal={categoryItems.length}
              indicatorActiveIndex={categoryIndex}
              indicatorClassName="absolute bottom-2 right-3 z-20 flex min-h-9 items-center justify-center gap-1 opacity-0 transition-opacity duration-200 group-hover/carousel:opacity-100"
              onPauseChange={(paused) => {
                if (paused) {
                  setCategoryAutoPlay(false);
                } else if (!interactingId) {
                  setCategoryAutoPlay(true);
                }
              }}
              enableMouseSwipe={interactingId === null}
              getKey={(item) => item.id}
              renderItem={(item, idx) => {
                const isPrev =
                  idx ===
                  (categoryIndex - 1 + categoryItems.length) %
                  categoryItems.length;
                const isNext =
                  idx === (categoryIndex + 1) % categoryItems.length;
                const shouldMountIframe =
                  isSectionInView &&
                  (idx === categoryIndex || isPrev || isNext);
                return (
                  <ScaledMobileExperienceScreen
                    item={item}
                    shouldMountIframe={shouldMountIframe}
                    isActiveSlide={idx === categoryIndex}
                    isInteracting={interactingId === item.id}
                    isLoading={isLoading}
                    isCopied={isCopied}
                    copyError={copyError}
                    showTabs={showTabs}
                    isFullscreen={isFullscreen}
                    onToggleFullscreen={() => setIsFullscreen((f) => !f)}
                    onToggleTabs={() => setShowTabs((t) => !t)}
                    onSelectSlideIndex={selectSlide}
                    onCopyUrl={copyUrl}
                    onReload={() => {
                      setIsLoading(true);
                      setTimeout(() => setIsLoading(false), 1200);
                    }}
                    onShare={handleShare}
                    onSetInteracting={(active) =>
                      setInteractingId(active ? item.id : null)
                    }
                    onIframeLoad={() => setIsLoading(false)}
                  />
                );
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

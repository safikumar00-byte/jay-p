"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { CiGlobe } from "react-icons/ci";
import {
  FiBatteryCharging,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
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
import { getHomeContent, type PortfolioVersionItem } from "@/lib/content";

type PortfolioVersion = PortfolioVersionItem;

const prevPortContent = getHomeContent().previousPortfolios;
const PORTFOLIOS: PortfolioVersion[] = prevPortContent.versions;

export function PreviousPortfolios() {
  const [selected, setSelected] = useState<PortfolioVersion>(PORTFOLIOS[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [showTabs, setShowTabs] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(viewportRef, {
    margin: "300px 0px 300px 0px",
    once: true,
  });

  const [scaleFactor, setScaleFactor] = useState(0.42);
  const [virtualHeight, setVirtualHeight] = useState(800);

  const scrollIframe = (dir: "up" | "down") => {
    setIsInteracting(true);
    const el = iframeRef.current;
    if (el) {
      try {
        el.contentWindow?.scrollBy({
          top: dir === "down" ? 400 : -400,
          behavior: "smooth",
        });
      } catch {
        // Cross-origin frame scrolling may be blocked by SOP
      }
    }
  };

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const recalc = (w: number, h: number) => {
      if (w > 0) {
        const s = w / 1280;
        setScaleFactor(s);
        if (h > 0 && s > 0) {
          setVirtualHeight(Math.round(h / s));
        }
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

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 2800);
    return () => clearTimeout(t);
  }, [selected]);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (
        isInteracting &&
        frameRef.current &&
        !frameRef.current.contains(e.target as Node)
      ) {
        setIsInteracting(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [isInteracting]);

  const selectPortfolio = (item: PortfolioVersion) => {
    setSelected(item);
    setIsLoading(true);
    setShowTabs(false);
    setIsInteracting(false);
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(selected.url);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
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
        copyUrl();
      }
    } else {
      copyUrl();
    }
  };

  return (
    <section id="previous-portfolios" className="portfolio-section w-full">
      <SectionTitle title="Previous Portfolios" subtitle="& Their Stats" />

      <div className="mt-6 flex flex-col lg:flex-row items-stretch w-full overflow-hidden relative">
        <motion.div
          animate={{
            width: isFullscreen ? 0 : "35.7%",
            opacity: isFullscreen ? 0 : 1,
            padding: isFullscreen ? 0 : "1.25rem",
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="skh-lines bg-diagonal-pattern flex-col justify-between overflow-hidden shrink-0 hidden lg:flex"
          style={{ pointerEvents: isFullscreen ? "none" : "auto" }}
        >
          <div className="w-full bg-[var(--background)] border border-border rounded-2xl p-3 sm:p-4 flex flex-col justify-between h-full">
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-mona text-xl sm:text-2xl font-semibold text-title">
                    {selected.title}
                  </h3>
                  <span className="font-sketch text-md sm:text-md text-body font-normal">
                    {selected.year} release
                  </span>
                </div>
                <p className="mt-3 font-archivo text-sm text-body leading-relaxed min-h-[2.5rem] flex items-center">
                  {selected.description}
                </p>
                <div className="my-5 border-b border-dashed border-border/80" />
                <div className="flex items-center gap-2">
                  {PORTFOLIOS.map((item) => {
                    const active = item.id === selected.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectPortfolio(item)}
                        className={`p-1.5 rounded-sm text-xs font-archivo transition-all cursor-pointer ${
                          active
                            ? "bg-transparent text-foreground border-1 border-border font-medium"
                            : "bg-tinted text-foreground border-1 border-border"
                        }`}
                      >
                        {item.version}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="flex flex-col justify-between">
                    <span className="font-archivo text-xs text-body font-normal">
                      Most visited page
                    </span>
                    <span className="font-mona text-sm sm:text-base text-title mt-1 truncate">
                      {selected.stats.mostVisitedPage}
                    </span>
                  </div>
                  <div className="flex flex-col justify-between">
                    <span className="font-archivo text-xs text-body font-normal">
                      Contact clicked
                    </span>
                    <span className="font-mona text-sm sm:text-base text-title mt-1">
                      {selected.stats.contactClicked}
                    </span>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-center gap-1.5 text-xs font-archivo text-body">
                  <CiGlobe className="w-3.5 h-3.5" />
                  <span>Designed with love in {selected.year}</span>
                </div>
              </div>

              <div className="mt-3">
                <Button
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full text-center"
                >
                  Visit {selected.version}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {!isFullscreen && (
            <motion.div
              initial={{ height: "auto", opacity: 1 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden skh-lines bg-diagonal-pattern p-4 sm:p-5 flex flex-col justify-between overflow-hidden"
            >
              <div className="w-full bg-[var(--background)] border border-border rounded-2xl p-5 sm:p-6 flex flex-col justify-between h-full">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-mona text-xl sm:text-2xl font-semibold text-title">
                        {selected.title}
                      </h3>
                      <span className="font-sketch text-md sm:text-md text-body font-normal">
                        {selected.year} release
                      </span>
                    </div>
                    <p className="mt-3 font-archivo text-sm text-body leading-relaxed min-h-[2.5rem] flex items-center">
                      {selected.description}
                    </p>
                    <div className="my-5 border-b border-dashed border-border/80" />
                    <div className="flex items-center gap-2">
                      {PORTFOLIOS.map((item) => {
                        const active = item.id === selected.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectPortfolio(item)}
                            className={`p-1.5 rounded-sm text-xs font-archivo transition-all cursor-pointer ${
                              active
                                ? "bg-transparent text-foreground border-1 border-border font-medium"
                                : "bg-tinted text-foreground border-1 border-border"
                            }`}
                          >
                            {item.version}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="flex flex-col justify-between">
                        <span className="font-archivo text-xs text-body font-normal">
                          Most visited page
                        </span>
                        <span className="font-mona text-sm sm:text-base text-title mt-1 truncate">
                          {selected.stats.mostVisitedPage}
                        </span>
                      </div>
                      <div className="flex flex-col justify-between">
                        <span className="font-archivo text-xs text-body font-normal">
                          Contact clicked
                        </span>
                        <span className="font-mona text-sm sm:text-base text-title mt-1">
                          {selected.stats.contactClicked}
                        </span>
                      </div>
                    </div>
                    <div className="mt-6 flex items-center justify-center gap-1.5 text-xs font-archivo text-body">
                      <CiGlobe className="w-3.5 h-3.5" />
                      <span>Designed with love in {selected.year}</span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <Button
                      href={selected.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      className="w-full text-center"
                    >
                      Visit {selected.title}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1 p-4 sm:p-5 flex items-center justify-center min-w-0">
          <div
            ref={frameRef}
            className={`relative w-full select-none aspect-[289/189] transition-all duration-400 ease-in-out ${
              isFullscreen ? "max-w-[960px]" : "max-w-[620px]"
            }`}
          >
            <Image
              src="/ipad.svg"
              alt="iPad Frame"
              fill
              unoptimized
              className="object-contain pointer-events-none drop-shadow-sm"
            />

            <div className="absolute top-[2.9%] left-[6.4%] w-[87.2%] h-[94.2%] rounded-[5px] sm:rounded-[8px] overflow-hidden bg-white flex flex-col shadow-inner">
              <div className="h-3 sm:h-4 bg-white text-body flex justify-between items-center px-3 sm:px-4 text-[5px] sm:text-[8px] font-sans font-medium select-none z-20 border-b border-neutral-100 shrink-0">
                <div className="flex items-center gap-2">
                  <span>9:41 AM</span>
                  <span className="hidden sm:inline text-body font-normal">
                    Tue Apr 1
                  </span>
                </div>
                <div className="flex items-center gap-1 text-body">
                  <FiWifi className="text-[8px]" />
                  <span className="text-[5px] sm:text-[8px] font-sans">100%</span>
                  <FiBatteryCharging className="text-[8px] text-green-600" />
                </div>
              </div>

              <div className="h-7 sm:h-8 bg-[#f4f4f5] flex items-center justify-between px-2 sm:px-3 gap-2 text-neutral-600 border-b border-neutral-200 select-none shrink-0 relative z-30">
                <div className="flex items-center gap-1 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className={`p-1 rounded text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer ${
                      isFullscreen
                        ? "bg-neutral-300/80 text-neutral-900 font-semibold"
                        : "hover:bg-neutral-200/60"
                    }`}
                    title={
                      isFullscreen
                        ? "Show stats card"
                        : "Hide stats card & full screen"
                    }
                  >
                    <FiSidebar className="text-xs sm:text-sm" />
                  </button>
                  <div className="flex items-center gap-0.5 text-neutral-400">
                    <button
                      type="button"
                      onClick={() => {
                        const idx = PORTFOLIOS.findIndex(
                          (p) => p.id === selected.id
                        );
                        selectPortfolio(
                          PORTFOLIOS[(idx - 1 + PORTFOLIOS.length) % PORTFOLIOS.length]
                        );
                      }}
                      className="p-1 hover:bg-neutral-200/60 rounded text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer"
                      title="Previous portfolio version"
                    >
                      <FiChevronLeft className="text-xs sm:text-sm" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = PORTFOLIOS.findIndex(
                          (p) => p.id === selected.id
                        );
                        selectPortfolio(
                          PORTFOLIOS[(idx + 1) % PORTFOLIOS.length]
                        );
                      }}
                      className="p-1 hover:bg-neutral-200/60 rounded text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer"
                      title="Next portfolio version"
                    >
                      <FiChevronRight className="text-xs sm:text-sm" />
                    </button>
                  </div>
                </div>

                <div
                  onClick={copyUrl}
                  className="flex-1 max-w-[240px] sm:max-w-[340px] h-5 sm:h-6 bg-white rounded-md px-2 flex items-center justify-between text-[8px] sm:text-[10px] text-neutral-800 border border-neutral-200 shadow-2xs cursor-pointer hover:bg-neutral-50 transition-colors"
                  title="Click to copy URL"
                >
                  <div className="flex items-center gap-1 truncate pr-1">
                    <FiLock className="text-[9px] text-neutral-400 shrink-0" />
                    <span className="truncate font-sans font-normal tracking-tight text-neutral-800">
                      {isCopied ? "Link copied to clipboard!" : selected.displayUrl}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-neutral-400 shrink-0">
                    {isCopied ? (
                      <span className="text-[7px] sm:text-[9px] text-green-600 font-semibold font-sans">
                        COPIED
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsLoading(true);
                        }}
                        className="hover:text-neutral-800 transition-colors p-0.5 cursor-pointer"
                        title="Reload"
                      >
                        <FiRotateCw className="text-[9px] sm:text-[10px]" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 sm:gap-2 text-neutral-500">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="p-1 hover:bg-neutral-200/60 rounded hover:text-neutral-800 transition-colors cursor-pointer"
                    title="Share portfolio"
                  >
                    <FiShare className="text-xs sm:text-sm" />
                  </button>
                  <button
                    type="button"
                    onClick={() => window.open(selected.url, "_blank")}
                    className="p-1 hover:bg-neutral-200/60 rounded hover:text-neutral-800 transition-colors cursor-pointer"
                    title="Open in new tab"
                  >
                    <FiPlus className="text-xs sm:text-sm" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTabs(!showTabs)}
                    className={`p-1 rounded hover:text-neutral-800 transition-colors cursor-pointer ${
                      showTabs
                        ? "bg-neutral-300/80 text-neutral-900"
                        : "hover:bg-neutral-200/60"
                    }`}
                    title="Tabs view"
                  >
                    <FiSquare className="text-xs sm:text-sm" />
                  </button>
                </div>
              </div>

              <div
                ref={viewportRef}
                className="flex-1 w-full h-full relative overflow-hidden bg-white"
              >
                <AnimatePresence>
                  {showTabs && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-2 right-2 z-30 bg-neutral-900/95 backdrop-blur-md border border-neutral-700 rounded-lg p-2 shadow-2xl flex flex-col gap-1.5 w-48 text-white"
                    >
                      <span className="text-[9px] font-sans font-semibold text-neutral-400 uppercase tracking-wider px-1">
                        Portfolio Tabs
                      </span>
                      {PORTFOLIOS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectPortfolio(item)}
                          className={`w-full text-left px-2 py-1.5 rounded text-xs font-sans flex items-center justify-between transition-colors cursor-pointer ${
                            item.id === selected.id
                              ? "bg-blue-600 text-white font-medium"
                              : "hover:bg-neutral-800 text-neutral-300"
                          }`}
                        >
                          <span>{item.version}</span>
                          <span className="text-[9px] text-neutral-400">
                            {item.year}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {isLoading && (
                  <div className="absolute inset-0 z-10 bg-white flex flex-col items-center justify-center gap-2 text-neutral-500">
                    <FiRotateCw className="animate-spin text-xl text-blue-500" />
                    <span className="text-xs font-sans">
                      Loading {selected.version}...
                    </span>
                  </div>
                )}

                {!isInteracting && !isLoading && (
                  <div
                    onClick={() => setIsInteracting(true)}
                    className="absolute inset-0 z-20 bg-neutral-950/20 backdrop-blur-[1.5px] flex items-center justify-center cursor-pointer group transition-all"
                  >
                    <div className="px-4 py-2 rounded-xl bg-white/95 hover:bg-white text-neutral-900 font-mona text-xs font-semibold shadow-xl flex items-center gap-2 transform group-hover:scale-105 transition-all">
                      <FiMousePointer className="w-4 h-4 text-neutral-900" />
                      <span>Click to interact</span>
                    </div>
                  </div>
                )}

                {isInteracting && (
                  <button
                    type="button"
                    onClick={() => setIsInteracting(false)}
                    className="absolute top-2 right-2 z-30 px-2.5 py-1 rounded-md bg-neutral-900/90 hover:bg-neutral-900 text-white font-mona text-[10px] font-medium border border-neutral-700 shadow-md backdrop-blur-sm transition-all cursor-pointer"
                    title="Exit interaction mode"
                  >
                    Exit interaction
                  </button>
                )}

                {isInteracting && (
                  <div className="absolute right-2.5 sm:right-3.5 bottom-2.5 sm:bottom-3.5 z-30 flex flex-col gap-1 sm:gap-1.5 select-none pointer-events-auto transition-opacity duration-200">
                    <button
                      type="button"
                      onClick={() => scrollIframe("up")}
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-md sm:rounded-lg bg-neutral-900/90 hover:bg-neutral-800 text-white border border-neutral-700/80 shadow-md backdrop-blur-md flex items-center justify-center transition-all active:scale-90 cursor-pointer"
                      title="Scroll up"
                      aria-label="Scroll up"
                    >
                      <FiChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollIframe("down")}
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-md sm:rounded-lg bg-neutral-900/90 hover:bg-neutral-800 text-white border border-neutral-700/80 shadow-md backdrop-blur-md flex items-center justify-center transition-all active:scale-90 cursor-pointer"
                      title="Scroll down"
                      aria-label="Scroll down"
                    >
                      <FiChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                    </button>
                  </div>
                )}

                <div
                  style={{
                    width: "1280px",
                    height: `${virtualHeight}px`,
                    transform: `scale(${scaleFactor})`,
                    transformOrigin: "top left",
                  }}
                  className={`absolute top-0 left-0 overflow-hidden bg-white ${
                    isInteracting ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  {isInView && (
                    <iframe
                      key={selected.id}
                      ref={iframeRef}
                      src={selected.url}
                      title={selected.title}
                      onLoad={() => setIsLoading(false)}
                      className="w-full h-full border-0 bg-white select-none"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                      }}
                      loading="lazy"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

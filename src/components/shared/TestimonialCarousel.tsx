"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface TestimonialCarouselTrackProps<T> {
  items: T[];
  activeIndex: number;
  instant?: boolean;
  twoUpDesktop?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex?: (index: number) => void;
  onPauseChange?: (paused: boolean) => void;
  onAnimationComplete?: () => void;
  prevLabel?: string;
  nextLabel?: string;
  alwaysShowArrows?: boolean;
  showIndicators?: boolean;
  indicatorTotal?: number;
  indicatorActiveIndex?: number;
  enableMouseSwipe?: boolean;
  containerClassName?: string;
  viewportClassName?: string;
  renderItem: (item: T, index: number) => React.ReactNode;
  getKey: (item: T, index: number) => string;
  isItemHidden?: (index: number) => boolean;
}

export function TestimonialCarouselTrack<T>({
  items,
  activeIndex,
  instant = false,
  twoUpDesktop = false,
  onPrev,
  onNext,
  onSelectIndex,
  onPauseChange,
  onAnimationComplete,
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
  alwaysShowArrows = false,
  showIndicators = false,
  indicatorTotal,
  indicatorActiveIndex,
  enableMouseSwipe = false,
  containerClassName = "",
  viewportClassName = "",
  renderItem,
  getKey,
  isItemHidden,
}: TestimonialCarouselTrackProps<T>) {
  const touchStartXRef = useRef<number | null>(null);
  const mouseStartXRef = useRef<number | null>(null);
  const dotCount = indicatorTotal ?? items.length;
  const activeDot = indicatorActiveIndex ?? activeIndex;

  React.useEffect(() => {
    if (!enableMouseSwipe) return;
    const handleWindowMouseUp = (e: MouseEvent) => {
      if (mouseStartXRef.current === null) return;
      const delta = e.clientX - mouseStartXRef.current;
      mouseStartXRef.current = null;
      if (delta > 35) onPrev();
      else if (delta < -35) onNext();
    };
    window.addEventListener("mouseup", handleWindowMouseUp);
    return () => window.removeEventListener("mouseup", handleWindowMouseUp);
  }, [enableMouseSwipe, onPrev, onNext]);

  return (
    <div
      className={`group/carousel relative touch-pan-y select-none ${containerClassName}`}
      onMouseEnter={() => onPauseChange?.(true)}
      onMouseLeave={() => onPauseChange?.(false)}
      onMouseDown={(e) => {
        if (!enableMouseSwipe) return;
        mouseStartXRef.current = e.clientX;
      }}
      onTouchStart={(e) => {
        onPauseChange?.(true);
        touchStartXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        onPauseChange?.(false);
        if (touchStartXRef.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartXRef.current;
        touchStartXRef.current = null;
        if (delta > 35) onPrev();
        else if (delta < -35) onNext();
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className={`absolute left-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full border border-border bg-white text-title flex items-center justify-center shadow-lg transition-opacity duration-200 hover:bg-gray-100 active:scale-95 cursor-pointer pointer-events-auto ${
          alwaysShowArrows
            ? "opacity-95 sm:opacity-85 sm:group-hover/carousel:opacity-100"
            : "hidden sm:flex opacity-0 sm:group-hover/carousel:opacity-100"
        }`}
        aria-label={prevLabel}
      >
        <FiChevronLeft className="w-5 h-5 text-title pointer-events-none" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className={`absolute right-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full border border-border bg-white text-title flex items-center justify-center shadow-lg transition-opacity duration-200 hover:bg-gray-100 active:scale-95 cursor-pointer pointer-events-auto ${
          alwaysShowArrows
            ? "opacity-95 sm:opacity-85 sm:group-hover/carousel:opacity-100"
            : "hidden sm:flex opacity-0 sm:group-hover/carousel:opacity-100"
        }`}
        aria-label={nextLabel}
      >
        <FiChevronRight className="w-5 h-5 text-title pointer-events-none" />
      </button>

      <div className={`w-full overflow-hidden flex items-center ${viewportClassName}`}>
        <motion.div
          animate={{
            x: twoUpDesktop
              ? `calc(-${activeIndex} * (50% + 8px))`
              : `calc(-${activeIndex} * (100% + 16px))`,
          }}
          transition={
            instant
              ? { duration: 0 }
              : { duration: 0.45, ease: [0.25, 1, 0.5, 1] }
          }
          onAnimationComplete={onAnimationComplete}
          className="flex gap-4 w-full items-stretch"
        >
          {items.map((item, idx) => (
            <div
              key={getKey(item, idx)}
              aria-hidden={isItemHidden ? (isItemHidden(idx) ? true : undefined) : undefined}
              className={
                twoUpDesktop
                  ? "w-full sm:w-[calc(50%-8px)] flex-shrink-0"
                  : "w-full flex-shrink-0"
              }
            >
              {renderItem(item, idx)}
            </div>
          ))}
        </motion.div>
      </div>

      {showIndicators && dotCount > 1 && (
        <div
          className="mt-4 flex items-center justify-center gap-1.5 flex-wrap"
          role="tablist"
          aria-label="Screen slides"
        >
          {Array.from({ length: dotCount }).map((_, idx) => {
            const isActive = idx === activeDot;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View screen ${idx + 1} of ${dotCount}`}
                onClick={() => onSelectIndex?.(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "w-6 bg-primary"
                    : "w-2 bg-foreground/20 hover:bg-foreground/40"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

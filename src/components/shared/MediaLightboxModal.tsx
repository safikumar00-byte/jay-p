"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiLayers, FiX } from "react-icons/fi";

export interface LightboxMediaItem {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
}

export interface MediaLightboxProps {
  isOpen: boolean;
  items: LightboxMediaItem[];
  activeIndex: number;
  title: string;
  eyebrow?: string;
  description?: string;
  thumbnailsHeading?: string;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function MediaLightboxModal({
  isOpen,
  items,
  activeIndex,
  title,
  eyebrow,
  description,
  thumbnailsHeading,
  onClose,
  onSelectIndex,
}: MediaLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        e.preventDefault();
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "ArrowRight" && items.length > 1) {
        e.preventDefault();
        onSelectIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, items.length, activeIndex, onClose, onSelectIndex]);

  const safeIndex = items.length > 0 ? ((activeIndex % items.length) + items.length) % items.length : 0;
  const current = items[safeIndex] || items[0];
  const hasMultiple = items.length > 1;

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="media-lightbox-modal-title"
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-slate-950/55 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-background border border-border rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-border bg-tinted/40 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  {eyebrow && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xs bg-primary/10 text-primary font-mono text-[10px] font-semibold uppercase tracking-wider">
                      <FiLayers className="w-3 h-3" />
                      {eyebrow}
                    </span>
                  )}
                  {hasMultiple && (
                    <span className="font-mono text-[11px] text-body/75">
                      {safeIndex + 1} / {items.length}
                    </span>
                  )}
                </div>
                <h3
                  id="media-lightbox-modal-title"
                  className="font-mona font-bold text-base sm:text-lg text-title truncate mt-1"
                >
                  {title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox modal"
                className="w-9 h-9 rounded-full border border-border bg-background hover:bg-tinted text-title flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {/* Wide Centered Stage Preserving Aspect Ratio */}
            <div className="relative flex-1 min-h-0 bg-tinted/20 px-4 sm:px-10 py-4 sm:py-6 flex items-center justify-center overflow-hidden">
              {hasMultiple && (
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex((safeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous image"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-border bg-white text-title flex items-center justify-center shadow-lg hover:bg-gray-100 active:scale-95 cursor-pointer"
                >
                  <FiChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div className="relative w-full h-[52vh] sm:h-[62vh] max-w-4xl flex items-center justify-center">
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 94vw, 960px"
                  className="object-contain drop-shadow-sm"
                  priority
                />
              </div>

              {hasMultiple && (
                <button
                  type="button"
                  onClick={() => onSelectIndex((safeIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-border bg-white text-title flex items-center justify-center shadow-lg hover:bg-gray-100 active:scale-95 cursor-pointer"
                >
                  <FiChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Caption + Optional Thumbnail Selector */}
            {(current.title || current.caption || description || hasMultiple) && (
              <div className="border-t border-border bg-background px-4 sm:px-6 py-3.5 flex flex-col gap-3">
                {(current.title || current.caption || description) && (
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p className="font-mona font-medium text-xs sm:text-sm text-title">
                      {current.title || current.alt}
                    </p>
                    {(current.caption || description) && (
                      <p className="font-archivo text-xs text-body line-clamp-2 sm:text-right max-w-lg">
                        {current.caption || description}
                      </p>
                    )}
                  </div>
                )}

                {hasMultiple && (
                  <div className="flex flex-col gap-1.5">
                    {thumbnailsHeading && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-body/70">
                        {thumbnailsHeading} ({items.length})
                      </span>
                    )}
                    <div
                      className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 touch-pan-x"
                      role="listbox"
                      aria-label={`${title} gallery items`}
                    >
                      {items.map((item, idx) => {
                        const isSelected = idx === safeIndex;
                        return (
                          <button
                            key={`${item.src}-${idx}`}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            aria-label={`Select ${item.title || item.alt}`}
                            onClick={() => onSelectIndex(idx)}
                            className={`relative w-14 h-16 sm:w-16 sm:h-20 shrink-0 rounded-xs overflow-hidden border transition-all cursor-pointer bg-neutral-100 ${
                              isSelected
                                ? "border-primary ring-2 ring-primary/40 scale-[1.03]"
                                : "border-border opacity-75 hover:opacity-100 hover:border-primary/40"
                            }`}
                          >
                            <Image
                              src={item.src}
                              alt={item.alt}
                              fill
                              unoptimized
                              sizes="64px"
                              className="object-cover object-top"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

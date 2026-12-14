"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CiGlobe } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Button } from "@/components/shared";
import { getHomeContent, getTestimonialsContent, type ReviewEntry } from "@/lib/content";

const REVIEWS = getTestimonialsContent().reviews;
const ratingCard = getHomeContent().businesses.ratingCard;
type ReviewItem = ReviewEntry;

const RECEIPT_MASK_PATH =
  "M100.707 2.57544C102.709 0.550593 102.71 -0.81518 104.712 0.550049C106.714 1.91536 106.714 2.4121 108.717 1.91626C110.719 1.42036 110.719 0.424374 112.722 1.42017C114.724 2.41591 114.725 3.33052 116.727 2.41626C118.729 1.50159 118.73 0.424128 120.732 1.50122C122.734 2.57825 122.735 3.89172 124.737 2.57837C126.74 1.26485 126.74 0.171263 128.742 1.26489C130.744 2.35845 130.745 3.36403 132.747 2.35864C134.75 1.35304 134.75 0.791236 136.752 1.35278C138.754 1.91437 138.755 2.73391 140.757 1.91431C141.36 1.66755 142.144 1.49687 143 1.65063V198.35C142.144 198.504 141.36 198.333 140.757 198.086C138.755 197.267 138.754 198.086 136.752 198.648C134.75 199.209 134.749 198.647 132.747 197.642C130.745 196.636 130.744 197.642 128.742 198.736C126.74 199.829 126.739 198.736 124.737 197.422C122.735 196.109 122.734 197.422 120.732 198.499C118.73 199.576 118.729 198.499 116.727 197.584C114.725 196.67 114.724 197.585 112.722 198.58C110.719 199.576 110.719 198.58 108.717 198.084C106.714 197.588 106.714 198.085 104.712 199.45C102.71 200.815 102.709 199.45 100.707 197.425C98.7046 195.4 98.7036 197.425 96.7012 198.767C94.6991 200.108 94.6986 198.767 92.6963 198.038C90.6942 197.31 90.6938 198.038 88.6914 198.884C86.6891 199.73 86.6889 198.884 84.6865 198.345C82.6842 197.806 82.6838 198.345 80.6816 199.038C78.6793 199.731 78.6789 199.038 76.6768 198.355C74.6743 197.671 74.6734 198.355 72.6709 199.462C72.4563 199.581 72.2643 199.674 72.0908 199.743V199.817C71.9108 199.894 71.7211 199.923 71.5 199.901C71.2789 199.923 71.0892 199.894 70.9092 199.817V199.743C70.7357 199.674 70.5437 199.581 70.3291 199.462C68.3266 198.355 68.3257 197.671 66.3232 198.355C64.3211 199.038 64.3207 199.731 62.3184 199.038C60.3162 198.345 60.3158 197.806 58.3135 198.345C56.3111 198.884 56.3109 199.73 54.3086 198.884C52.3062 198.038 52.3059 197.31 50.3037 198.038C48.3014 198.767 48.3009 200.108 46.2988 198.767C44.2964 197.425 44.2954 195.4 42.293 197.425C40.2909 199.45 40.2902 200.815 38.2881 199.45C36.2856 198.085 36.2856 197.588 34.2832 198.084C32.2808 198.58 32.2806 199.576 30.2783 198.58C28.276 197.585 28.2755 196.67 26.2734 197.584C24.2711 198.499 24.2699 199.576 22.2676 198.499C20.2655 197.422 20.265 196.109 18.2627 197.422C16.2606 198.736 16.2601 199.829 14.2578 198.736C12.2556 197.642 12.2552 196.636 10.2529 197.642C8.25064 198.647 8.25026 199.209 6.24805 198.648C4.24566 198.086 4.24536 197.267 2.24316 198.086C1.64049 198.333 0.856224 198.504 0 198.35V1.65063C0.856314 1.49687 1.64046 1.66755 2.24316 1.91431C4.24531 2.73392 4.24569 1.91437 6.24805 1.35278C8.25042 0.79123 8.25046 1.35304 10.2529 2.35864C12.2551 3.36404 12.2556 2.35845 14.2578 1.26489C16.2603 0.171265 16.2603 1.26486 18.2627 2.57837C20.265 3.89172 20.2656 2.57825 22.2676 1.50122C24.2701 0.424128 24.2709 1.50159 26.2734 2.41626C28.2754 3.33054 28.276 2.41591 30.2783 1.42017C32.2808 0.424364 32.2807 1.42036 34.2832 1.91626C36.2856 2.41211 36.2857 1.91536 38.2881 0.550049C40.2905 -0.81519 40.2907 0.550593 42.293 2.57544C44.2954 4.60023 44.2964 2.57568 46.2988 1.23364C48.3011 -0.108168 48.3013 1.23366 50.3037 1.96216C52.3058 2.69043 52.3063 1.96226 54.3086 1.11646C56.3111 0.270573 56.311 1.11648 58.3135 1.65552C60.3158 2.19448 60.3162 1.65535 62.3184 0.962158C64.3208 0.268925 64.3209 0.962279 66.3232 1.64575C68.3257 2.3292 68.3267 1.645 70.3291 0.53833C70.5437 0.419724 70.7356 0.326999 70.9092 0.25708V0.183838C71.0892 0.106925 71.2788 0.0773144 71.5 0.0998535C71.7212 0.0773151 71.9108 0.106928 72.0908 0.183838V0.25708C72.2644 0.326999 72.4563 0.419725 72.6709 0.53833C74.6733 1.645 74.6743 2.3292 76.6768 1.64575C78.6791 0.962278 78.6792 0.268924 80.6816 0.962158C82.6838 1.65535 82.6842 2.19447 84.6865 1.65552C86.689 1.11648 86.6889 0.270573 88.6914 1.11646C90.6937 1.96226 90.6942 2.69043 92.6963 1.96216C94.6987 1.23366 94.6989 -0.108156 96.7012 1.23364C98.7036 2.57568 98.7046 4.60022 100.707 2.57544Z";

const BARCODE_BARS = [
  [0, 3],
  [5, 1],
  [8, 4],
  [14, 2],
  [18, 1],
  [21, 5],
  [28, 2],
  [32, 1],
  [35, 3],
  [40, 2],
  [44, 4],
  [50, 1],
  [53, 2],
  [57, 5],
  [64, 1],
  [67, 3],
  [72, 2],
  [76, 4],
  [82, 1],
  [85, 5],
  [92, 2],
  [96, 1],
  [99, 3],
  [104, 4],
  [110, 1],
  [113, 2],
  [117, 5],
  [124, 1],
  [127, 3],
  [132, 2],
  [136, 4],
  [142, 2],
  [146, 1],
  [149, 3],
  [154, 4],
];

function ReceiptPaper({ maskId }: { maskId: string }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible group-hover:drop-shadow-[0_2px_3px_rgba(0,0,0,0.14)] transition-all duration-300"
      viewBox="0 0 143 200"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <mask id={maskId}>
          <path d={RECEIPT_MASK_PATH} fill="#FFFFFF" />
        </mask>
      </defs>
      <path
        d={RECEIPT_MASK_PATH}
        fill="#F6FAFF"
        stroke="rgba(0,0,0,0.06)"
        strokeWidth="0.8"
      />
      <image
        href="/paper-texture.webp"
        width="143"
        height="200"
        preserveAspectRatio="none"
        mask={`url(#${maskId})`}
        opacity="0.35"
        style={{ mixBlendMode: "multiply" }}
      />
    </svg>
  );
}

function ReviewReceiptCard({
  review,
  uid,
}: {
  review: ReviewItem;
  uid: string;
}) {
  return (
    <div className="group relative w-full p-3 sm:p-4 flex flex-col justify-between h-[420px] min-h-[420px] cursor-pointer">
      <ReceiptPaper maskId={`receiptMask-${uid}`} />
      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between font-mono text-xs sm:text-sm text-foreground-40 tracking-wider">
          <span>{review.code}</span>
          <span>CLIENT REVIEW</span>
        </div>

        <div className="mt-4 flex items-start gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-border/60 bg-white flex-shrink-0 flex items-center justify-center">
            <Image
              src={review.avatar}
              alt={review.name}
              fill
              unoptimized
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-mono text-xs sm:text-sm font-semibold text-foreground-90 truncate tracking-wide">
              {review.name}
            </span>
            <span className="font-mono text-[11px] sm:text-xs text-foreground-40 truncate tracking-tight">
              {review.role}
            </span>
          </div>
        </div>

        <div className="my-2 border-b border-dashed border-border/80" />

        <div className="flex items-center overflow-hidden">
          <p className="font-mono text-xs sm:text-sm text-foreground-90 leading-relaxed font-medium">
            {review.quote}
          </p>
        </div>

        <div className="my-2 border-b border-dashed border-border/80" />

        <div className="flex flex-col gap-1.5 font-mono text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <span className="text-foreground-40 text-[11px] sm:text-xs tracking-wider">
              RATING
            </span>
            <div className="flex items-center gap-0.5 text-foreground-90">
              {Array.from({ length: review.rating }).map((_, i) => (
                <FaStar key={i} className="w-3 h-3 text-foreground-90" />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-foreground-40 text-[11px] sm:text-xs tracking-wider">
              SECTOR
            </span>
            <span className="text-foreground-90 text-[11px] sm:text-xs font-semibold truncate max-w-[130px]">
              {review.sector}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-foreground-40 text-[11px] sm:text-xs tracking-wider">
              LOCATION
            </span>
            <span className="text-foreground-90 text-[11px] sm:text-xs font-semibold truncate max-w-[130px]">
              {review.location}
            </span>
          </div>
        </div>

        <div className="mt-3 flex flex-col items-center gap-1 pt-2 border-t border-dashed border-border/60">
          <svg
            className="w-full h-7 text-foreground-80"
            viewBox="0 0 160 30"
            fill="currentColor"
            aria-hidden="true"
          >
            {BARCODE_BARS.map(([x, w]) => (
              <rect key={x} x={x} y="0" width={w} height="30" />
            ))}
          </svg>
          <span className="font-mono text-[9px] sm:text-[10px] tracking-widest text-foreground-40 font-semibold uppercase">
            THANK YOU FOR YOUR TRUST
          </span>
        </div>
      </div>
    </div>
  );
}

const LOOPED_REVIEWS = [...REVIEWS, ...REVIEWS, ...REVIEWS];

export function ClientReviews({
  currentIndex: controlledIndex,
  onPrev: controlledPrev,
  onNext: controlledNext,
}: {
  currentIndex?: number;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const [internalIndex, setInternalIndex] = useState(4);
  const [instant, setInstant] = useState(false);
  const [paused, setPaused] = useState(false);
  const [isDesktopTwoUp, setIsDesktopTwoUp] = useState(true);

  const isControlled = controlledIndex !== undefined;
  const activeIndex = isControlled ? controlledIndex : internalIndex;

  useEffect(() => {
    const onResize = () => setIsDesktopTwoUp(window.innerWidth >= 640);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handlePrev = useCallback(() => {
    if (controlledPrev) controlledPrev();
    else {
      setInstant(false);
      setInternalIndex((prev) => prev - 1);
    }
  }, [controlledPrev]);

  const handleNext = useCallback(() => {
    if (controlledNext) controlledNext();
    else {
      setInstant(false);
      setInternalIndex((prev) => prev + 1);
    }
  }, [controlledNext]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(id);
  }, [paused, handleNext]);

  const touchStartXRef = useRef<number | null>(null);

  return (
    <div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-0 items-stretch">
        <div className="md:col-span-4 skh-lines bg-diagonal-pattern p-4 sm:p-5 flex flex-col justify-between">
          <div className="w-full bg-[var(--background)] border border-border rounded-2xl p-5 flex flex-col justify-between h-full">
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex items-baseline gap-1 justify-between">
                  <div>
                    <span className="font-mona text-2xl sm:text-3xl font-semibold text-title">
                      {ratingCard.rating}
                    </span>
                    <span className="font-mona text-xs sm:text-sm text-body font-normal">
                      {ratingCard.ratingScale}
                    </span>
                  </div>
                  <span className="font-script text-xs sm:text-sm text-body font-normal">
                    {ratingCard.note}
                  </span>
                </div>
                <p className="mt-3 font-archivo text-xs sm:text-sm text-body leading-relaxed">
                  {ratingCard.summary}
                </p>
                <div className="my-5 border-b border-dashed border-border/80" />
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-mona text-base sm:text-lg font-medium text-title">
                  {ratingCard.clientsHeading}
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center -space-x-2">
                    {ratingCard.avatars.map((avatar) => (
                      <div
                        key={avatar.alt}
                        className="relative w-9 h-9 rounded-full border-2 border-white overflow-hidden bg-white"
                      >
                        <Image
                          src={avatar.src}
                          alt={avatar.alt}
                          fill
                          unoptimized
                          sizes="36px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                    <div className="w-9 h-9 rounded-full border-2 border-white bg-foreground-90 text-white font-mono text-[11px] font-semibold flex items-center justify-center">
                      {ratingCard.extraCountLabel}
                    </div>
                  </div>
                </div>
                <span className="font-archivo text-sm text-body flex gap-1 items-center mt-2">
                  <CiGlobe className="w-3.5 h-3.5" />
                  {ratingCard.clientsSubtitle}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <Button href={ratingCard.ctaHref} variant="primary" className="w-full text-center">
                {ratingCard.ctaLabel}
              </Button>
            </div>
          </div>
        </div>

        <div
          className="group/carousel relative md:col-span-8 skh-lines p-4 sm:p-5 overflow-hidden min-h-[440px] flex flex-col justify-center items-center touch-pan-y select-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            setPaused(true);
            touchStartXRef.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            setPaused(false);
            if (touchStartXRef.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartXRef.current;
            touchStartXRef.current = null;
            if (delta > 35) handlePrev();
            else if (delta < -35) handleNext();
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full border border-border bg-white text-title hidden sm:flex items-center justify-center shadow-lg opacity-0 sm:group-hover/carousel:opacity-100 transition-opacity duration-200 hover:bg-gray-100 active:scale-95 cursor-pointer pointer-events-auto"
            aria-label="Previous review"
          >
            <FiChevronLeft className="w-5 h-5 text-title pointer-events-none" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full border border-border bg-white text-title hidden sm:flex items-center justify-center shadow-lg opacity-0 sm:group-hover/carousel:opacity-100 transition-opacity duration-200 hover:bg-gray-100 active:scale-95 cursor-pointer pointer-events-auto"
            aria-label="Next review"
          >
            <FiChevronRight className="w-5 h-5 text-title pointer-events-none" />
          </button>

          <div className="w-full overflow-hidden flex items-center">
            <motion.div
              animate={{
                x: isDesktopTwoUp
                  ? `calc(-${activeIndex} * (50% + 8px))`
                  : `calc(-${activeIndex} * (100% + 16px))`,
              }}
              transition={
                instant
                  ? { duration: 0 }
                  : { duration: 0.45, ease: [0.25, 1, 0.5, 1] }
              }
              onAnimationComplete={() => {
                if (isControlled) return;
                if (internalIndex >= 8) {
                  setInstant(true);
                  setInternalIndex(internalIndex - 4);
                } else if (internalIndex < 4) {
                  setInstant(true);
                  setInternalIndex(internalIndex + 4);
                }
              }}
              className="flex gap-4 w-full items-stretch"
            >
              {LOOPED_REVIEWS.map((review, idx) => (
                <div
                  key={`${review.id}-${idx}`}
                  aria-hidden={idx < 4 || idx >= 8 ? true : undefined}
                  className="w-full sm:w-[calc(50%-8px)] flex-shrink-0"
                >
                  <ReviewReceiptCard review={review} uid={`${review.id}-${idx}`} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

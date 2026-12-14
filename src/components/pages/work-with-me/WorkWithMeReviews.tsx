"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { REVIEWS, formatClientName } from "@/data/reviews";

function AmberStarBadge() {
  return (
    <div className="w-4 h-4 rounded-full bg-[#F59E0B] flex items-center justify-center border border-white">
      <svg
        className="w-2.5 h-2.5 text-white fill-current"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    </div>
  );
}

export function WorkWithMeReviews() {
  const [activeSlot, setActiveSlot] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const count = REVIEWS.length;

  const next = useCallback(() => {
    setActiveSlot((prev) => prev + 1);
  }, []);

  const prev = useCallback(() => {
    setActiveSlot((prev) => prev - 1);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    const timer = setTimeout(update, 0);
    mq.addEventListener("change", update);
    return () => {
      clearTimeout(timer);
      mq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const id = window.setInterval(next, 4500);
    return () => window.clearInterval(id);
  }, [isPaused, reducedMotion, next]);

  return (
    <section
      id="reviews"
      aria-label="Reviews"
      className="portfolio-section w-full border-b-1 border-border"
    >
      <div
        className="w-full flex justify-center px-4 py-6 select-none sm:px-6"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        role="region"
        aria-label="Client reviews carousel"
      >
        <div
          className="relative w-full max-w-[620px] h-[300px] overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
          }}
        >
          {[-2, -1, 0, 1, 2].map((offset) => {
            const slotIdx = activeSlot + offset;
            const review = REVIEWS[((slotIdx % count) + count) % count];
            const isCenter = offset === 0;
            const isVisible = offset === -1 || offset === 0 || offset === 1;
            const displayName = formatClientName(review.name);

            return (
              <article
                key={`slot-${slotIdx}`}
                className={`absolute left-0 right-0 top-1/2 flex items-start gap-3 sm:gap-4 transition-all duration-700 ease-out ${
                  isCenter
                    ? "z-20 opacity-100 filter-none pointer-events-auto"
                    : isVisible
                    ? "z-10 opacity-25 blur-[0.3px] pointer-events-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                    : "z-0 opacity-0 pointer-events-none"
                }`}
                style={{
                  transform: `translate3d(${isCenter ? 0 : 48}px, calc(-50% + ${
                    offset * 100
                  }px), 0)`,
                }}
                role={isVisible && !isCenter ? "button" : undefined}
                tabIndex={isVisible && !isCenter ? 0 : -1}
                aria-label={
                  isVisible && !isCenter
                    ? `${offset < 0 ? "Previous" : "Next"} review: ${displayName}`
                    : undefined
                }
                aria-hidden={!isVisible}
                onClick={() => {
                  if (offset < 0) prev();
                  if (offset > 0) next();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (offset < 0) prev();
                    if (offset > 0) next();
                  }
                }}
              >
                <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-2xl bg-foreground-5">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    unoptimized
                    sizes="56px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3
                      className={`font-mona text-base sm:text-[17px] font-semibold tracking-tight transition-colors duration-500 ${
                        isCenter ? "text-title" : "text-body"
                      }`}
                    >
                      {displayName}
                    </h3>
                    <div
                      className="flex items-center -space-x-1"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <AmberStarBadge key={i} />
                      ))}
                    </div>
                  </div>
                  <p
                    className={`mt-1 min-w-0 pr-2 font-archivo text-sm sm:text-[15px] leading-[1.5] transition-colors duration-500 ${
                      isCenter ? "text-body" : "text-foreground-40"
                    }`}
                  >
                    {review.quote.replace(/^"|"$/g, "")}
                  </p>
                </div>

                <span
                  className={`hidden shrink-0 self-start pt-0.5 font-serif text-3xl leading-none transition-opacity duration-500 sm:block sm:text-4xl ${
                    isCenter ? "text-title/70" : "text-transparent"
                  }`}
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { getWorkWithMeContent } from "@/lib/content";

interface MosaicItem {
  title: string;
  src: string;
}

const mosaicContent = getWorkWithMeContent().mosaic;
const [ROW_1 = [], ROW_2 = [], ROW_3 = []] = mosaicContent.rows;
const JOURNEY_WORDS = mosaicContent.journeyWords;

function MosaicTile({ project }: { project: MosaicItem }) {
  return (
    <div className="group relative w-[240px] sm:w-[280px] md:w-[310px] aspect-[16/10] shrink-0 overflow-hidden rounded-xl sm:rounded-2xl border border-border/80 bg-tinted shadow-xs">
      <Image
        src={project.src}
        alt={project.title}
        fill
        unoptimized
        loading="lazy"
        className="object-cover object-top opacity-35 saturate-[0.80] transition-[opacity,filter] duration-700 ease-out group-hover:opacity-100 group-hover:saturate-100"
      />
    </div>
  );
}

function ScrollWord({
  text,
  isBold,
  progress,
  range,
}: {
  text: string;
  isBold: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.28em] font-medium transition-colors duration-200 ${
        isBold ? "text-title" : "text-foreground-80"
      }`}
    >
      {text}
    </motion.span>
  );
}

export function WorkWithMeMosaic() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 65%", "center 40%"],
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Built for Real Businesses"
      className="portfolio-section relative w-full overflow-hidden select-none -mt-4 sm:-mt-2"
    >
      <div
        className="relative w-full overflow-hidden py-4 sm:py-6"
        style={{
          maskImage:
            "radial-gradient(ellipse 95% 85% at 50% 50%, black 50%, transparent 98%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 85% at 50% 50%, black 50%, transparent 98%)",
        }}
      >
        <div className="flex flex-col gap-3 sm:gap-3.5 w-full">
          <div className="flex gap-3 sm:gap-3.5 -ml-12 sm:-ml-20 w-[140%] shrink-0">
            {ROW_1.map((project, i) => (
              <MosaicTile key={`r1-${i}`} project={project} />
            ))}
          </div>
          <div className="flex gap-3 sm:gap-3.5 -ml-2 sm:-ml-4 w-[140%] shrink-0">
            {ROW_2.map((project, i) => (
              <MosaicTile key={`r2-${i}`} project={project} />
            ))}
          </div>
          <div className="flex gap-3 sm:gap-3.5 -ml-20 sm:-ml-32 w-[140%] shrink-0">
            {ROW_3.map((project, i) => (
              <MosaicTile key={`r3-${i}`} project={project} />
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 z-20">
        <div className="pointer-events-auto relative w-full max-w-[500px] overflow-hidden rounded-2xl border border-white/80 bg-background/90 p-7 text-center shadow-[0_18px_50px_-16px_rgba(15,23,42,0.28),0_4px_18px_-6px_rgba(15,23,42,0.10)] backdrop-blur-xl sm:rounded-xl sm:p-9">
          <div
            className="absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-foreground-60 bg-foreground/[0.06] py-1 pl-1.5 pr-2.5 font-mona text-[9px] font-semibold uppercase text-foreground-60 sm:text-[10px]">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center text-primary">
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path
                    d="m12 1.5 2.1 1.7 2.7-.5 1.1 2.5 2.5 1.1-.5 2.7 1.7 2.1-1.7 2.1.5 2.7-2.5 1.1-1.1 2.5-2.7-.5-2.1 1.7-2.1-1.7-2.7.5-1.1-2.5-2.5-1.1.5-2.7L2.5 12l1.7-2.1-.5-2.7 2.5-1.1 1.1-2.5 2.7.5L12 1.5Z"
                    fill="currentColor"
                  />
                  <path
                    d="m7.4 12.2 3 3 6.4-6.5"
                    fill="none"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  />
                </svg>
              </span>
              The journey so far
            </div>

            <p className="font-archivo text-[15px] leading-[1.7] sm:text-lg sm:leading-[1.75]">
              {JOURNEY_WORDS.map((word, idx) => {
                const start = (idx / JOURNEY_WORDS.length) * 0.85;
                const end = start + (1 / JOURNEY_WORDS.length) * 1.5;
                return (
                  <ScrollWord
                    key={idx}
                    text={word.text}
                    isBold={word.isBold}
                    progress={scrollYProgress}
                    range={[start, Math.min(end, 1)]}
                  />
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

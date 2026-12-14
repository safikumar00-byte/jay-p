"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LayoutGroup, motion } from "framer-motion";
import { Button, PixelShader } from "@/components/shared";
import { getWorkWithMeContent } from "@/lib/content";

const wwmHero = getWorkWithMeContent().hero;
const HERO_STATS = wwmHero.stats;
const CLIENT_AVATARS = wwmHero.clientAvatars;

function VectorSelectionBox() {
  return (
    <motion.span
      layoutId="vector-selection-box"
      className="absolute inset-0 pointer-events-none"
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
    >
      <span className="absolute inset-0 border border-primary" />
      <span className="absolute -top-[3px] -left-[3px] w-[5px] h-[5px] bg-white border border-primary" />
      <span className="absolute -top-[3px] -right-[3px] w-[5px] h-[5px] bg-white border border-primary" />
      <span className="absolute -bottom-[3px] -left-[3px] w-[5px] h-[5px] bg-white border border-primary" />
      <span className="absolute -bottom-[3px] -right-[3px] w-[5px] h-[5px] bg-white border border-primary" />
    </motion.span>
  );
}

export function WorkWithMeHero() {
  const [selectedWord, setSelectedWord] = useState<"attention" | "conversions">(
    "attention"
  );

  return (
    <section
      id="hero"
      aria-label="Work With Me Hero"
      className="portfolio-section flex flex-col items-center"
    >
      <div
        className="relative w-full h-[220px] sm:h-[240px] md:h-[260px] overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 100%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0.8, filter: "blur(20px)" }}
          animate={{ opacity: 0, filter: "blur(24px)" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <Image
            src={wwmHero.bannerImage}
            alt=""
            fill
            unoptimized
            priority
            className="object-cover object-top"
          />
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            filter: "blur(14px)",
            maskImage:
              "radial-gradient(circle 0px at 0% 0%, black 0%, transparent 100%)",
          }}
          animate={{
            opacity: 1,
            filter: "blur(0px)",
            maskImage:
              "radial-gradient(circle 1800px at 0% 0%, black 80%, transparent 100%)",
          }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full h-full [mask-composite:intersect]"
        >
          <PixelShader
            src={wwmHero.bannerImage}
            alt={wwmHero.bannerAlt}
            preserveBackground
            preserveColors
            disableMask
            pixelSize={2.5}
            contrast={1.18}
            className="h-full w-full"
          />
        </motion.div>
      </div>

      <div className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 flex flex-col items-center text-center px-4 w-full">
        <h1 className="font-mona font-semibold text-2xl sm:text-3xl md:text-[34px] lg:text-[36px] leading-[1.3] tracking-tight text-[#0F172A] text-center w-full max-w-3xl mx-auto">
          <span className="block">{wwmHero.line1}</span>
          <LayoutGroup id="headline-selection">
            <span className="inline-flex items-center justify-center flex-wrap sm:flex-nowrap gap-x-2 gap-y-1 mt-1 sm:mt-1.5 whitespace-nowrap">
              <span
                onMouseEnter={() => setSelectedWord("attention")}
                className="inline-block relative px-2.5 py-0.5 cursor-pointer select-none"
              >
                {selectedWord === "attention" && <VectorSelectionBox />}
                <span className="text-primary">{wwmHero.selectableWord1}</span>
              </span>
              <span>{wwmHero.middleWord}</span>
              <span
                onMouseEnter={() => setSelectedWord("conversions")}
                onMouseLeave={() => setSelectedWord("attention")}
                className="inline-block relative px-2.5 py-0.5 cursor-pointer select-none"
              >
                {selectedWord === "conversions" && <VectorSelectionBox />}
                <span className="text-primary">{wwmHero.selectableWord2}</span>
              </span>
            </span>
          </LayoutGroup>
        </h1>

        <p className="font-archivo text-base text-body font-normal max-w-xl sm:max-w-2xl leading-relaxed text-center mt-3 sm:mt-4">
          {wwmHero.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-5 sm:mt-6">
          <Button
            variant="primary"
            href={wwmHero.primaryCta.href}
            className="!h-9 sm:!h-10 !px-3 text-sm font-semibold"
          >
            <span>{wwmHero.primaryCta.label}</span>
            <Image
              src={wwmHero.primaryCta.avatar}
              alt={wwmHero.primaryCta.avatarAlt}
              width={20}
              height={20}
              unoptimized
              className="w-4 h-4 ml-2 sm:w-5 sm:h-5 rounded-md object-cover border border-background/80 shadow-2xs shrink-0"
            />
          </Button>
          <Button
            variant="secondary"
            href={wwmHero.secondaryCta.href}
            className="!h-9 sm:!h-10 !px-3.5 text-sm font-semibold"
          >
            <span>{wwmHero.secondaryCta.label}</span>
          </Button>
        </div>
      </div>

      <div className="w-full flex flex-col items-center mt-18 sm:mt-20">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 text-center pb-6 sm:pb-8">
          <div className="flex items-center -space-x-1">
            {[0, 1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="w-5 h-5 rounded-full bg-[#F59E0B] flex items-center justify-center border border-white"
              >
                <svg
                  className="w-3 h-3 text-white fill-current"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            ))}
          </div>

          <span className="font-archivo text-base text-body font-normal">
            {wwmHero.ratingPrefix}
          </span>

          <div className="flex items-center -space-x-1.5">
            {CLIENT_AVATARS.map((client) => (
              <Image
                key={client.alt}
                src={client.src}
                alt={client.alt}
                width={22}
                height={22}
                unoptimized
                className="w-5.5 h-5.5 rounded-full border border-white object-cover shadow-2xs"
              />
            ))}
          </div>

          <span className="font-archivo text-base text-body font-normal">
            {wwmHero.ratingSuffix}
          </span>
        </div>

        <div className="skh-lines grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border bg-background w-full">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-4 sm:p-5 flex flex-col items-start justify-center gap-1 transition-colors duration-200 hover:bg-diagonal-pattern cursor-default"
            >
              <span className="font-mona text-2xl sm:text-3xl font-medium text-title tracking-tight">
                {stat.value}
              </span>
              <span className="font-archivo text-xs sm:text-sm text-body font-normal">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

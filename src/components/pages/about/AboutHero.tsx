"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Breadcrumb, PixelShader, SectionTitle } from "@/components/shared";
import { getAboutContent, getSiteConfig } from "@/lib/content";

const aboutContent = getAboutContent().hero;
const siteConfig = getSiteConfig();

const HAS_BIRTH_DATE = Boolean(siteConfig.birthDate);
const BIRTH_TIMESTAMP = HAS_BIRTH_DATE ? new Date(siteConfig.birthDate).getTime() : 0;
const MS_PER_YEAR = 31556952000;

function computeExactAge(): string {
  if (!HAS_BIRTH_DATE || Number.isNaN(BIRTH_TIMESTAMP)) return "";
  return ((Date.now() - BIRTH_TIMESTAMP) / MS_PER_YEAR).toFixed(8);
}

export function AboutHero() {
  const [age, setAge] = useState<string>(aboutContent.fallbackAge);

  useEffect(() => {
    if (!HAS_BIRTH_DATE) return;
    const initialTimer = setTimeout(() => {
      setAge(computeExactAge());
    }, 0);
    const id = setInterval(() => {
      setAge(computeExactAge());
    }, 50);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(id);
    };
  }, []);

  return (
    <section
      id="about"
      className="portfolio-section"
      aria-label={`About ${siteConfig.ownerName}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="px-4 mb-6"
      >
        <div className="relative w-full h-[220px] sm:h-[320px] rounded-xs sm:rounded-sm overflow-hidden border border-border bg-tinted shadow-2xs">
          <PixelShader
            src={aboutContent.bannerImage}
            alt={aboutContent.bannerAlt}
            preserveBackground
            disableMask
            pixelSize={2}
            contrast={1.12}
            className="w-full h-full"
          />
        </div>
      </motion.div>

      <Breadcrumb items={[{ label: aboutContent.breadcrumbLabel }]} />

      <SectionTitle
        isH1
        title={aboutContent.title}
        subtitle={aboutContent.subtitle}
        rightContent={
          age ? (
            <span suppressHydrationWarning className="font-archivo tabular-nums">
              {age} y.o
            </span>
          ) : (
            siteConfig.locationShort
          )
        }
      />

      <div className="mt-6 px-4 flex flex-col gap-4 text-title text-base sm:text-lg leading-relaxed font-archivo">
        {aboutContent.paragraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className={idx === 0 ? undefined : "text-body text-sm sm:text-base"}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

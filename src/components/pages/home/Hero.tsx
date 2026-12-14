"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PixelShader, SectionTitle } from "@/components/shared";
import { getHomeContent, getSiteConfig } from "@/lib/content";
import { IntroList } from "./IntroList";

const heroContent = getHomeContent().hero;
const siteConfig = getSiteConfig();

function formatLocationTime(timezone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date());
}

export function Hero({ delhiTime }: { delhiTime?: string }) {
  const [liveTime, setLiveTime] = useState<string>(delhiTime || "");

  useEffect(() => {
    const init = setTimeout(() => {
      setLiveTime(formatLocationTime(siteConfig.timezone));
    }, 0);
    const id = setInterval(() => {
      setLiveTime(formatLocationTime(siteConfig.timezone));
    }, 1000);
    return () => {
      clearTimeout(init);
      clearInterval(id);
    };
  }, []);

  const displayTime = liveTime || delhiTime;

  return (
    <section className="portfolio-section" aria-label="Introduction">
      <motion.figure
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="px-4"
      >
        <div className="relative w-[160px] sm:w-[200px] h-[190px] sm:h-[230px] mb-4 sm:mb-6 mt-4">
          <PixelShader
            src={heroContent.portrait}
            alt={heroContent.portraitAlt}
            className="w-full h-full rounded-[18px] sm:rounded-[22px] overflow-hidden"
          />
        </div>
      </motion.figure>

      <SectionTitle
        isH1
        title={heroContent.title}
        subtitle={heroContent.subtitle}
        rightContent={
          displayTime
            ? `${displayTime} in ${siteConfig.locationShort}`
            : siteConfig.locationShort
        }
      />

      <p className="mt-6 px-4 font-archivo text-title text-base">
        {heroContent.bio}
      </p>

      <div className="px-4">
        <IntroList />
      </div>
    </section>
  );
}

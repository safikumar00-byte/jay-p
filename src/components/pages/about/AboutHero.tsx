"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Breadcrumb, PixelShader, SectionTitle } from "@/components/shared";
import { getAboutContent, getSiteConfig } from "@/lib/content";
import Topography from "@/components/react-bits/Topography";
import GradientASCII from "@/components/react-bits/GradientASCII";
import MicroSlats from "@/components/react-bits/MicroSlats";
import AeroShards from "@/components/react-bits/AeroShards";
import Balatro from "@/components/react-bits/Balatro";
import GridMotion from "@/components/react-bits/GridMotion";
import GridScan from "@/components/react-bits/GridScan";

const TopographyVisual = Topography as unknown as React.ComponentType<
  Record<string, unknown>
>;
const GradientASCIIVisual = GradientASCII as unknown as React.ComponentType<
  Record<string, unknown>
>;
const MicroSlatsVisual = MicroSlats as unknown as React.ComponentType<
  Record<string, unknown>
>;
const AeroShardsVisual = AeroShards as unknown as React.ComponentType<
  Record<string, unknown>
>;
const BalatroVisual = Balatro as unknown as React.ComponentType<
  Record<string, unknown>
>;
const GridMotionVisual = GridMotion as unknown as React.ComponentType<
  Record<string, unknown>
>;
const GridScanVisual = GridScan as unknown as React.ComponentType<
  Record<string, unknown>
>;

const aboutContent = getAboutContent().hero;
const siteConfig = getSiteConfig();

const HAS_BIRTH_DATE = Boolean(siteConfig.birthDate);
const BIRTH_TIMESTAMP = HAS_BIRTH_DATE
  ? new Date(siteConfig.birthDate).getTime()
  : 0;
const MS_PER_YEAR = 31556952000;

function computeExactAge(): string {
  if (!HAS_BIRTH_DATE || Number.isNaN(BIRTH_TIMESTAMP)) return "";
  return ((Date.now() - BIRTH_TIMESTAMP) / MS_PER_YEAR).toFixed(8);
}

export function AboutHero() {
  const [age, setAge] = useState<string>(aboutContent.fallbackAge);
  const [heroIndex, setHeroIndex] = useState(-1);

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

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHeroIndex(Math.floor(Math.random() * 7));
  }, []);

  const renderHeroVisual = () => {
    const visualClassName = "h-full w-full";

    switch (heroIndex) {
      case 0:
        return (
          <TopographyVisual
            color="#2554d8"
            lineCount={18}
            lineWidth={1.15}
            elevation={0.9}
            foreground={0.25}
            tilt={34}
            speed={0.22}
            direction="forward"
            glow={0.55}
            depthOfField={0.35}
            fog={0.32}
            hoverEffect="lift"
            clickEffect="pulse"
            lightMode
            className={visualClassName}
          />
        );
      case 1:
        return (
          <GradientASCIIVisual
            colors={["#0042ff", "#edf7ff", "#91b9ff", "#1941b1"]}
            shape="horizon"
            characters=" .:+xX8#@"
            cellSize={16}
            density={0.82}
            glyphOpacity={0.9}
            glow={0.25}
            flicker={0.18}
            flow={0.7}
            speed={0.8}
            lightMode
            className={visualClassName}
          />
        );
      case 2:
        return (
          <MicroSlatsVisual
            preset="swell"
            color="#0042ff"
            glintColor="#b8cff8"
            backgroundColor="transparent"
            slatWidth={8}
            slatHeight={24}
            gap={3}
            roundness={0.8}
            interactive
            cursorStrength={1}
            cursorSize={44}
            intro
            className={visualClassName}
          />
        );
      case 3:
        return (
          <AeroShardsVisual
            shardColor="#2554d8"
            accentColor="#91b9ff"
            backgroundColor="transparent"
            placement="full"
            material="glass"
            markers="plus"
            count={900}
            depthOfField={0.7}
            vignette={0.24}
            mouseInteraction
            pulseOnClick
            holdToGather
            lightMode
            onError={() => setHeroIndex(5)}
            className={visualClassName}
          />
        );
      case 4:
        return (
          <BalatroVisual
            color1="#0042ff"
            color2="#91b9ff"
            color3="#edf2f8"
            swirl={0.22}
            pixelSize={1.25}
            mouseInteraction
            lightMode
            className={visualClassName}
          />
        );
      default:
        return (
          <BalatroVisual
            color1="#0042ff"
            color2="#91b9ff"
            color3="#edf2f8"
            swirl={0.22}
            pixelSize={1.25}
            mouseInteraction
            lightMode
            className={visualClassName}
          />
        );
    }
  };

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
          {renderHeroVisual()}
        </div>
      </motion.div>

      <Breadcrumb items={[{ label: aboutContent.breadcrumbLabel }]} />

      <SectionTitle
        isH1
        title={aboutContent.title}
        subtitle={aboutContent.subtitle}
        rightContent={
          age ? (
            <span
              suppressHydrationWarning
              className="font-archivo tabular-nums"
            >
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

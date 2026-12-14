"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaAws } from "react-icons/fa";
import {
  SiCplusplus,
  SiCss,
  SiElementor,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiShopify,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiWix,
  SiWordpress,
} from "react-icons/si";
import { SectionTitle } from "@/components/shared";
import { getExperienceContent } from "@/lib/content";

const TECH_ICON_MAP: Record<string, React.ReactNode> = {
  "Next.js": <SiNextdotjs className="w-4 h-4 text-title" />,
  React: <SiReact className="w-4 h-4 text-[#61DAFB]" />,
  TypeScript: <SiTypescript className="w-4 h-4 text-[#3178C6]" />,
  "Tailwind CSS": <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" />,
  Supabase: <SiSupabase className="w-4 h-4 text-[#3ECF8E]" />,
  Vercel: <SiVercel className="w-4 h-4 text-title" />,
  Figma: <SiFigma className="w-4 h-4 text-[#F24E1E]" />,
  Redis: <SiRedis className="w-4 h-4 text-[#DC382C]" />,
  Wix: <SiWix className="w-4 h-4 text-title" />,
  Shopify: <SiShopify className="w-4 h-4 text-[#95BF47]" />,
  AWS: <FaAws className="w-4 h-4 text-[#FF9900]" />,
  Firebase: <SiFirebase className="w-4 h-4 text-[#FFCA28]" />,
  Framer: <SiFramer className="w-4 h-4 text-title" />,
  Redux: <SiRedux className="w-4 h-4 text-[#764ABC]" />,
  "Node.js": <SiNodedotjs className="w-4 h-4 text-[#5FA04E]" />,
  Express: <SiExpress className="w-4 h-4 text-title" />,
  Git: <SiGit className="w-4 h-4 text-[#F05032]" />,
  GitHub: <SiGithub className="w-4 h-4 text-title" />,
  Python: <SiPython className="w-4 h-4 text-[#3776AB]" />,
  WordPress: <SiWordpress className="w-4 h-4 text-[#21759B]" />,
  "Elementor / Divi": <SiElementor className="w-4 h-4 text-[#92003B]" />,
  HTML5: <SiHtml5 className="w-4 h-4 text-[#E34F26]" />,
  CSS3: <SiCss className="w-4 h-4 text-[#1572B6]" />,
  PHP: <SiPhp className="w-4 h-4 text-[#777BB4]" />,
  MySQL: <SiMysql className="w-4 h-4 text-[#4479A1]" />,
  "C++": <SiCplusplus className="w-4 h-4 text-[#00599C]" />,
};

const experienceContent = getExperienceContent();
const EXPERIENCES = experienceContent.timeline.map((item) => ({
  ...item,
  icons: item.technologies.map((techName) => ({
    name: techName,
    icon: TECH_ICON_MAP[techName] || null,
  })),
}));

function ExperienceVideo({ videoSrc }: { videoSrc: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldRenderVideo, setShouldRenderVideo] = useState(false);

  const encodedSrc = encodeURI(videoSrc);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldRenderVideo(true);
            videoRef.current?.play().catch(() => {});
          } else {
            videoRef.current?.pause();
          }
        });
      },
      { rootMargin: "200px 0px", threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [encodedSrc]);

  return (
    <div
      ref={wrapperRef}
      onClick={() => {
        if (!videoRef.current) return;
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      }}
      className="relative w-full aspect-[16/9] overflow-hidden bg-tinted border-b border-border cursor-pointer sm:cursor-default"
    >
      {shouldRenderVideo && (
        <video
          ref={videoRef}
          src={`${encodedSrc}#t=0.001`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-top"
        />
      )}
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience">
      <SectionTitle
        title={experienceContent.sectionTitle}
        subtitle={experienceContent.sectionSubtitle}
      />
      <div className="relative mt-6 flex flex-col gap-6">
        <div className="hidden md:block absolute left-0 top-0 bottom-0 w-[100%] bg-diagonal-pattern border-r border-border pointer-events-none z-0" />
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.id}
            className="skh-lines grid grid-cols-1 md:grid-cols-12 relative z-10"
          >
            <div className="md:col-span-4 bg-transparent p-4 flex flex-col justify-start">
              <p className="font-archivo text-md font-semibold text-title tracking-wider flex items-center gap-1 flex-wrap">
                <span>{exp.startDate}</span>
                <span className="font-normal text-foreground-40 text-md">
                  – {exp.endDate}
                </span>
              </p>
            </div>

            <div className="md:col-span-8 flex flex-col px-4 md:px-0">
              <div className="border border-border rounded-xs bg-background overflow-hidden flex flex-col shadow-2xs">
                <ExperienceVideo videoSrc={exp.videoSrc} />
                <div className="p-4 sm:p-5 flex flex-col gap-2">
                  <h3 className="font-mona text-lg sm:text-xl font-medium text-title flex items-baseline gap-2 flex-wrap">
                    <span className="font-medium text-title">{exp.title}</span>
                    <span className="text-title-by font-medium text-lg sm:text-xl">
                      {exp.subtitle}
                    </span>
                  </h3>
                  <p className="font-archivo text-xs sm:text-sm text-body leading-relaxed max-w-2xl">
                    {exp.description}
                  </p>
                </div>
                <div className="border-t border-border bg-background px-4 py-3 flex items-center gap-3 flex-wrap overflow-hidden">
                  {exp.icons.map((item, idx) => (
                    <motion.span
                      key={item.name}
                      title={item.name}
                      aria-label={item.name}
                      role="img"
                      initial={{
                        opacity: 0,
                        x: -15,
                        y: -18,
                        rotate: -12,
                        scale: 1.18,
                      }}
                      whileInView={{
                        opacity: 1,
                        x: 0,
                        y: 0,
                        rotate: 0,
                        scale: 1,
                        transition: {
                          type: "spring",
                          stiffness: 380,
                          damping: 22,
                          mass: 0.4,
                          delay: 0.035 * idx,
                        },
                      }}
                      viewport={{ once: true, margin: "-20px" }}
                      className="inline-flex items-center justify-center p-1 rounded-xs transition-all duration-200 ease-out transform hover:scale-125 hover:-translate-y-0.5 hover:rotate-6 hover:brightness-110 active:scale-95 cursor-default origin-bottom-left"
                    >
                      {item.icon}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

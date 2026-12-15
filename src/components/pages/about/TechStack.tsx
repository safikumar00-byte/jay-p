import React from "react";
import {
  SiAxios,
  SiBootstrap,
  SiCss,
  SiExpo,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFramer,
  SiGit,
  SiGithub,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiLottiefiles,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { SectionTitle } from "@/components/shared";
import { getAboutContent, getSkillsContent } from "@/lib/content";

function CursorIcon({ className = "w-4.5 h-4.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12.71 1.05a1.5 1.5 0 0 0-1.42 0l-8.5 4.91A1.5 1.5 0 0 0 2 7.26v9.48a1.5 1.5 0 0 0 .79 1.3l8.5 4.91a1.5 1.5 0 0 0 1.42 0l8.5-4.91a1.5 1.5 0 0 0 .79-1.3V7.26a1.5 1.5 0 0 0-.79-1.3l-8.5-4.91ZM11.25 3.1v7.65L4.62 14.58V7.84l6.63-4.74Zm1.5 0 6.63 4.74v6.74l-6.63-3.83V3.1Zm-6.63 13.06 5.88 3.4v-6.32l-5.88 2.92Zm13.26 0-5.88-2.92v6.32l5.88-3.4Z" />
    </svg>
  );
}

const STACK_ICON_MAP: Record<string, React.ReactNode> = {
  "REACT JS": <SiReact className="w-4.5 h-4.5 text-[#61DAFB] shrink-0" />,
  "REACT NATIVE": <SiReact className="w-4.5 h-4.5 text-[#61DAFB] shrink-0" />,
  EXPO: <SiExpo className="w-4.5 h-4.5 text-title shrink-0" />,
  NATIVEWIND: <SiTailwindcss className="w-4.5 h-4.5 text-[#06B6D4] shrink-0" />,
  "NEXT JS": <SiNextdotjs className="w-4.5 h-4.5 text-title shrink-0" />,
  "TAILWIND CSS": <SiTailwindcss className="w-4.5 h-4.5 text-[#06B6D4] shrink-0" />,
  BOOTSTRAP: <SiBootstrap className="w-4.5 h-4.5 text-[#7952B3] shrink-0" />,
  "SHADCN UI": <SiShadcnui className="w-4.5 h-4.5 text-title shrink-0" />,
  GSAP: <SiGreensock className="w-4.5 h-4.5 text-[#88CE02] shrink-0" />,
  "FRAMER MOTION": <SiFramer className="w-4.5 h-4.5 text-title shrink-0" />,
  FRAMER: <SiFramer className="w-4.5 h-4.5 text-title shrink-0" />,
  HTML5: <SiHtml5 className="w-4.5 h-4.5 text-[#E34F26] shrink-0" />,
  "CSS / SCSS": <SiCss className="w-4.5 h-4.5 text-[#1572B6] shrink-0" />,
  "NODE JS": <SiNodedotjs className="w-4.5 h-4.5 text-[#5FA04E] shrink-0" />,
  "EXPRESS JS": <SiExpress className="w-4.5 h-4.5 text-title shrink-0" />,
  AXIOS: <SiAxios className="w-4.5 h-4.5 text-[#5A29E4] shrink-0" />,
  MONGODB: <SiMongodb className="w-4.5 h-4.5 text-[#47A248] shrink-0" />,
  SUPABASE: <SiSupabase className="w-4.5 h-4.5 text-[#3ECF8E] shrink-0" />,
  FIREBASE: <SiFirebase className="w-4.5 h-4.5 text-[#FFCA28] shrink-0" />,
  MYSQL: <SiMysql className="w-4.5 h-4.5 text-[#4479A1] shrink-0" />,
  JAVASCRIPT: <SiJavascript className="w-4.5 h-4.5 text-[#F7DF1E] shrink-0" />,
  TYPESCRIPT: <SiTypescript className="w-4.5 h-4.5 text-[#3178C6] shrink-0" />,
  GIT: <SiGit className="w-4.5 h-4.5 text-[#F05032] shrink-0" />,
  GITHUB: <SiGithub className="w-4.5 h-4.5 text-title shrink-0" />,
  POSTMAN: <SiPostman className="w-4.5 h-4.5 text-[#FF6C37] shrink-0" />,
  CURSOR: <CursorIcon className="w-4.5 h-4.5 text-title shrink-0" />,
  FIGMA: <SiFigma className="w-4.5 h-4.5 text-[#F24E1E] shrink-0" />,
  FIGJAM: <SiFigma className="w-4.5 h-4.5 text-[#A259FF] shrink-0" />,
  CANVA: undefined,
  LOTTIEFILES: <SiLottiefiles className="w-4.5 h-4.5 text-[#00DDB3] shrink-0" />,
};

const aboutTechSection = getAboutContent().techStack;
const TECH_STACK = getSkillsContent().techStackCategories.map((cat) => ({
  title: cat.title,
  items: cat.items.map((name) => ({
    name,
    icon: STACK_ICON_MAP[name] || null,
  })),
}));

export function TechStack({
  id = "tech-stack",
  className = "",
}: {
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`portfolio-section ${className}`}>
      <SectionTitle
        title={aboutTechSection.title}
        subtitle={aboutTechSection.subtitle}
      />

      <div className="mt-6 w-full border-t border-b border-border/80 bg-background">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border/60">
          {TECH_STACK.slice(0, 3).map((cat) => (
            <div key={cat.title} className="p-5 sm:p-6 flex flex-col gap-4">
              <h3 className="font-archivo text-xs font-semibold text-foreground-40 tracking-wider uppercase select-none pb-2 border-b border-border/40">
                {cat.title}
              </h3>
              <div className="flex flex-col gap-2">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 px-1.5 py-1.5 opacity-60 hover:opacity-100 transition-opacity duration-200 cursor-default"
                  >
                    {item.icon || (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 ml-1.5 mr-1.5"
                        aria-hidden="true"
                      />
                    )}
                    <span className="font-archivo text-xs font-normal tracking-wide text-title">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border/60">
          {TECH_STACK.slice(3, 6).map((cat) => (
            <div key={cat.title} className="p-5 sm:p-6 flex flex-col gap-4">
              <h3 className="font-archivo text-xs font-semibold text-foreground-40 tracking-wider uppercase select-none pb-2 border-b border-border/40">
                {cat.title}
              </h3>
              <div className="flex flex-col gap-2">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 px-1.5 py-1.5 opacity-60 hover:opacity-100 transition-opacity duration-200 cursor-default"
                  >
                    {item.icon || (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 ml-1.5 mr-1.5"
                        aria-hidden="true"
                      />
                    )}
                    <span className="font-archivo text-xs font-normal tracking-wide text-title">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

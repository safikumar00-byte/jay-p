"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  SiBehance,
  SiDribbble,
  SiFiverr,
  SiGithub,
  SiInstagram,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { getHomeContent, getSocialLinks, type SocialLinkKey } from "@/lib/content";

const socialLinks = getSocialLinks();
const introBullets = getHomeContent().hero.introBullets;

const pillClasses =
  "inline-flex items-center justify-center p-1 rounded-[4px] shrink-0 text-white transition-all duration-200 ease-out transform hover:scale-125 hover:-translate-y-0.5 hover:rotate-6 hover:shadow-md hover:brightness-110 active:scale-95 cursor-pointer origin-bottom-left";

function getPopProps(idx: number) {
  return {
    initial: { opacity: 0, x: -15, y: -18, rotate: -12, scale: 1.18 },
    whileInView: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 380,
        damping: 22,
        mass: 0.4,
        delay: 0.035 * idx,
      },
    },
    viewport: { once: true, margin: "-20px" },
  };
}

function renderSocialIcon(key: SocialLinkKey) {
  switch (key) {
    case "behance":
      return <SiBehance className="w-3.5 h-3.5" aria-label="Behance icon" />;
    case "fiverr":
      return <SiFiverr className="w-3.5 h-3.5" aria-label="Fiverr icon" />;
    case "github":
      return <SiGithub className="w-3.5 h-3.5" aria-label="GitHub icon" />;
    case "dribbble":
      return <SiDribbble className="w-3.5 h-3.5" aria-label="Dribbble icon" />;
    case "linkedin":
      return <FaLinkedin className="w-3.5 h-3.5" aria-label="LinkedIn icon" />;
    case "instagram":
      return <SiInstagram className="w-3.5 h-3.5" aria-label="Instagram icon" />;
    default:
      return null;
  }
}

export function IntroList() {
  let badgeCounter = 0;

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-8 mt-6 sm:mt-8 font-archivo text-sm sm:text-base text-[#0F172A]">
      {introBullets.map((item) => {
        const underlinedUrl = item.underlinedHrefKey
          ? socialLinks[item.underlinedHrefKey]?.url ?? null
          : null;
        const trailingUrl = item.trailingLinkHrefKey
          ? socialLinks[item.trailingLinkHrefKey]?.url ?? null
          : null;
        const highlightUrl = item.highlightLinkHrefKey
          ? socialLinks[item.highlightLinkHrefKey]?.url ?? null
          : null;

        return (
          <li key={item.id} className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#0F172A] rounded-[1px] shrink-0" />
            <div className="flex items-center gap-2 flex-wrap">
              <span>
                {item.prefix}
                {item.highlightLinkText && highlightUrl && (
                  <>
                    <a
                      href={highlightUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#EA4C89] transition-colors cursor-pointer"
                    >
                      {item.highlightLinkText}
                    </a>
                    {item.middleText || ""}
                  </>
                )}
                {underlinedUrl ? (
                  <a
                    href={underlinedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dots-underline cursor-pointer"
                  >
                    {item.underlinedText}
                  </a>
                ) : (
                  <span className="dots-underline">{item.underlinedText}</span>
                )}
                {item.trailingLinkText && trailingUrl && (
                  <>
                    {" "}
                    <a
                      href={trailingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1DBF73] transition-colors cursor-pointer"
                    >
                      {item.trailingLinkText}
                    </a>
                  </>
                )}
                {item.suffix || ""}
              </span>

              {item.badges.length > 0 && (
                <div className="inline-flex items-center gap-1.5 shrink-0">
                  {item.badges.map((badge) => {
                    const idx = badgeCounter++;
                    const targetUrl = socialLinks[badge.socialKey]?.url;
                    if (!targetUrl) return null;
                    const bgClass = badge.gradient
                      ? `bg-gradient-to-tr ${badge.gradient}`
                      : "";

                    return (
                      <motion.a
                        key={`${item.id}-${badge.socialKey}`}
                        {...getPopProps(idx)}
                        href={targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={badge.title}
                        aria-label={badge.title}
                        className={`${pillClasses} ${bgClass}`}
                        style={
                          badge.bg ? { backgroundColor: badge.bg } : undefined
                        }
                      >
                        {renderSocialIcon(badge.socialKey)}
                      </motion.a>
                    );
                  })}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

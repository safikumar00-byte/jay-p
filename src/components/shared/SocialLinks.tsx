import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { getSocialLinks } from "@/lib/content";

export interface SocialLinkGridProps {
  variant?: "mobile" | "inline";
  className?: string;
}

const rawLinks = getSocialLinks();
const MOBILE_ITEMS = [
  rawLinks.twitter,
  rawLinks.linkedin,
  rawLinks.github,
  rawLinks.instagram,
  rawLinks.dribbble,
  rawLinks.discord,
].map((item) => ({ label: item.name, url: item.url }));

export function SocialLinks({
  variant = "mobile",
  className = "",
}: SocialLinkGridProps) {
  if (variant === "inline") {
    return (
      <div className={`flex flex-wrap items-center gap-3 ${className}`}>
        {MOBILE_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-body hover:text-title transition-colors duration-200 dots-underline inline-flex items-center gap-1 text-xs sm:text-sm font-archivo"
          >
            <span>{item.label}</span>
            <FiArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-2 gap-2 text-xs font-archivo text-body ${className}`}
    >
      {MOBILE_ITEMS.map((item) => (
        <a
          key={item.label}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-title flex items-center gap-1 transition-colors py-1"
        >
          <span>{item.label}</span>
          <FiArrowUpRight className="w-3 h-3" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

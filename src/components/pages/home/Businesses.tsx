"use client";

import React from "react";
import Image from "next/image";
import { SectionTitle } from "@/components/shared";
import { getHomeContent } from "@/lib/content";
import { ClientReviews } from "./ClientReviews";

const businessesContent = getHomeContent().businesses;
const MARQUEE_LOGOS = [
  ...businessesContent.logos,
  ...businessesContent.logos,
  ...businessesContent.logos,
];

export function Businesses() {
  return (
    <section id="businesses" className="portfolio-section">
      <SectionTitle
        title={businessesContent.title}
        subtitle={businessesContent.subtitle}
      />

      <div className="group relative mt-6 skh-lines py-6 overflow-hidden select-none">
        <div
          className="absolute left-0 top-0 bottom-0 w-20 sm:w-28 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, var(--background) 0%, var(--background) 25%, transparent 100%)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-20 sm:w-28 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(270deg, var(--background) 0%, var(--background) 25%, transparent 100%)",
          }}
        />

        <div className="flex w-max items-center animate-marquee group-hover:[animation-play-state:paused]">
          {MARQUEE_LOGOS.map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="flex-shrink-0 px-8 sm:px-12 flex items-center justify-center transition-transform duration-300 hover:scale-105"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={160}
                height={80}
                unoptimized
                className="max-h-10 sm:max-h-20 w-auto object-contain transition-opacity duration-300 opacity-85 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>

      <ClientReviews />
    </section>
  );
}

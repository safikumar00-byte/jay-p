"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PixelShader } from "@/components/shared";

interface NoteThumbnailProps {
  src: string;
  alt: string;
  className?: string;
}

export function NoteThumbnail({ src, alt, className = "" }: NoteThumbnailProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-xs sm:rounded-sm border border-border bg-tinted shadow-2xs select-none cursor-pointer ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes="(max-width: 640px) 160px, 768px"
        className={`object-cover transition-all duration-500 z-0 ${
          isHovered ? "opacity-100 scale-105" : "opacity-25 scale-100"
        }`}
      />
      <div
        className={`absolute inset-0 w-full h-full z-10 pointer-events-none transition-opacity duration-300 ${
          isHovered ? "opacity-15" : "opacity-100"
        }`}
      >
        <PixelShader
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          pixelSize={2}
          contrast={1.15}
          preserveBackground
          disableMask
        />
      </div>
    </div>
  );
}

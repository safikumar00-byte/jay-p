"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { PlaylistTrack } from "@/data/playlist";

const FALLBACK_COVER = "/playlist/fallback-cover.jpg";

export function AlbumCard({
  track,
  isActive,
  isPlaying,
  onSelect,
}: {
  index: number;
  track: PlaylistTrack;
  isActive: boolean;
  isPlaying: boolean;
  onSelect: () => void;
}) {
  const [imgSrc, setImgSrc] = useState(track.albumArt || FALLBACK_COVER);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setImgSrc(track.albumArt || FALLBACK_COVER);
    }, 0);
    return () => clearTimeout(t);
  }, [track.albumArt]);

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group cursor-pointer flex flex-col gap-2 w-full transition-all duration-200 select-none"
    >
      <div className="relative w-full aspect-square flex items-center justify-start">
        <motion.div
          className="absolute top-[4%] bottom-[4%] right-[-10px] sm:right-[-14px] w-[88%] h-[92%] rounded-full shadow-sm flex items-center justify-center z-0 pointer-events-none"
          animate={!isActive && hovered ? { x: 16, opacity: 1 } : { x: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Image
            src="/record.webp"
            alt="Vinyl Record"
            fill
            unoptimized
            draggable={false}
            className="object-contain pointer-events-none drop-shadow select-none"
          />
        </motion.div>

        <div
          className={`relative z-10 w-full h-full rounded-[14px] sm:rounded-[18px] overflow-hidden shadow-sm border transition-all duration-200 bg-slate-100 ${
            isActive
              ? "border-blue-500/60 ring-2 ring-blue-500/20 shadow-md"
              : "border-black/10 group-hover:shadow-md group-hover:-translate-y-0.5"
          }`}
        >
          <Image
            src={imgSrc}
            alt={track.title}
            fill
            unoptimized
            draggable={false}
            onError={() => setImgSrc(FALLBACK_COVER)}
            className="object-cover group-hover:scale-105 transition-transform duration-300 pointer-events-none select-none"
          />
          {isActive && (
            <div className="absolute inset-0 bg-black/10 transition-opacity pointer-events-none" />
          )}
        </div>
      </div>

      <div className="flex items-center justify-between w-full px-1 pt-0.5">
        <div className="flex flex-col max-w-[80%]">
          <span
            className={`text-xs sm:text-sm font-semibold truncate font-mona transition-colors ${
              isActive
                ? "text-blue-600"
                : "text-title group-hover:text-blue-600"
            }`}
          >
            {track.title}
          </span>
        </div>

        {isActive && isPlaying && (
          <div className="flex items-end gap-[2px] h-3 px-0.5">
            <motion.span
              className="w-[2.5px] bg-blue-600 rounded-full"
              animate={{ height: ["20%", "100%", "40%"] }}
              transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
            />
            <motion.span
              className="w-[2.5px] bg-blue-600 rounded-full"
              animate={{ height: ["60%", "20%", "90%"] }}
              transition={{
                repeat: Infinity,
                duration: 0.5,
                ease: "easeInOut",
                delay: 0.1,
              }}
            />
            <motion.span
              className="w-[2.5px] bg-blue-600 rounded-full"
              animate={{ height: ["40%", "85%", "25%"] }}
              transition={{
                repeat: Infinity,
                duration: 0.55,
                ease: "easeInOut",
                delay: 0.2,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

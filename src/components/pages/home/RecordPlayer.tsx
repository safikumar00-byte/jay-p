"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { PlaylistTrack } from "@/data/playlist";

export function RecordPlayer({
  track,
  isPlaying,
  volume,
  onVolumeChange,
}: {
  track: PlaylistTrack | null;
  isPlaying: boolean;
  volume: number;
  onVolumeChange: (next: number) => void;
}) {
  const knobRef = useRef<HTMLDivElement>(null);
  const [artLoaded, setArtLoaded] = useState(false);

  const updateAngleFromPointer = (clientX: number, clientY: number) => {
    if (!knobRef.current) return;
    const rect = knobRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let deg = (180 / Math.PI) * Math.atan2(clientY - cy, clientX - cx) + 90;
    if (deg < -180) deg += 360;
    if (deg > 180) deg -= 360;
    const clamped = Math.max(-135, Math.min(135, deg));
    onVolumeChange(Math.max(0, Math.min(1, (clamped + 135) / 270)));
  };

  const title = track?.title
    ? track.title.length > 12
      ? `${track.title.slice(0, 12)}...`
      : track.title
    : "";
  const artist = track?.artist
    ? track.artist.length > 12
      ? `${track.artist.slice(0, 12)}...`
      : track.artist
    : "";

  return (
    <div className="relative w-full aspect-[221/141] rounded-[14px] overflow-hidden select-none border border-border">
      <Image
        src="/wooden-texture.webp"
        alt="Wooden Cabinet Texture"
        fill
        sizes="(max-width: 640px) 100vw, 640px"
        className="object-cover pointer-events-none rounded-[14px] opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/2 via-transparent to-black/5 pointer-events-none rounded-[14px]" />

      <div className="absolute bottom-[7%] left-[17.4%] -translate-x-1/2 w-[18.1%] aspect-square pointer-events-none select-none drop-shadow-md">
        <Image
          src="/speaker.svg"
          alt="Left Speaker Grille"
          fill
          unoptimized
          sizes="90px"
          className="object-contain"
        />
      </div>

      <div className="absolute bottom-[7%] left-[83%] -translate-x-1/2 w-[18.1%] aspect-square pointer-events-none select-none drop-shadow-md">
        <Image
          src="/speaker.svg"
          alt="Right Speaker Grille"
          fill
          unoptimized
          sizes="90px"
          className="object-contain"
        />
      </div>

      <div className="absolute top-[8%] left-[6%] max-w-[40%] flex flex-col justify-start z-10 pointer-events-none">
        <span className="text-[9px] sm:text-[10px] font-semibold text-title-by tracking-wider uppercase font-mona leading-tight">
          NOW PLAYING
        </span>
        <h4 className="text-xs sm:text-sm md:text-base font-semibold text-title tracking-tight font-mona truncate mt-0.5 leading-snug">
          {title}
        </h4>
        <span className="text-[9px] sm:text-[11px] font-medium text-title-by uppercase font-mona truncate mt-0.5 leading-tight">
          {artist}
        </span>
      </div>

      <div className="absolute top-[35%] sm:top-[40%] left-[12%] -translate-x-1/2 z-10 pointer-events-none font-mona font-extrabold text-base sm:text-xl text-title">
        SKR
      </div>

      <div className="absolute top-[39.36%] left-[50.9%] -translate-x-1/2 -translate-y-1/2 w-[46.6%] aspect-square z-10 pointer-events-none flex items-center justify-center">
        <motion.div
          className="relative w-full h-full rounded-full shadow-2xl flex items-center justify-center overflow-hidden"
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={
            isPlaying
              ? { repeat: Infinity, duration: 3, ease: "linear" }
              : { duration: 0.5 }
          }
        >
          <Image
            src="/record.webp"
            alt="Record"
            fill
            sizes="(max-width: 640px) 36vw, 220px"
            className="object-contain pointer-events-none"
          />
          <div className="relative w-[36%] h-[36%] rounded-full overflow-hidden border border-slate-900/40 shadow-inner flex items-center justify-center bg-transparent">
            {track?.albumArt && (
              <Image
                src={track.albumArt}
                alt={track.title || "Album Art"}
                fill
                sizes="(max-width: 640px) 18vw, 110px"
                onLoad={() => setArtLoaded(true)}
                onError={() => setArtLoaded(false)}
                className={`object-cover transition-opacity duration-300 ${
                  artLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            )}
            <div className="relative w-1.5 h-1.5 bg-slate-950 rounded-full border border-slate-700/60 z-10" />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute top-[12%] left-[78%] w-[10%] aspect-[20/64] pointer-events-none z-20 origin-[50%_10%]"
        animate={isPlaying ? { rotate: 45 } : { rotate: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 16 }}
      >
        <Image
          src="/player-cord.svg"
          alt="Record Player Cord"
          fill
          unoptimized
          sizes="160px"
          className="object-contain pointer-events-none drop-shadow-md"
        />
      </motion.div>

      <div
        ref={knobRef}
        onMouseDown={(e) => {
          e.preventDefault();
          const onMove = (ev: MouseEvent) =>
            updateAngleFromPointer(ev.clientX, ev.clientY);
          const onUp = () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
          };
          window.addEventListener("mousemove", onMove);
          window.addEventListener("mouseup", onUp);
        }}
        onTouchStart={(e) => {
          const onMove = (ev: TouchEvent) => {
            if (ev.touches.length > 0) {
              updateAngleFromPointer(
                ev.touches[0].clientX,
                ev.touches[0].clientY
              );
            }
          };
          const onEnd = () => {
            window.removeEventListener("touchmove", onMove);
            window.removeEventListener("touchend", onEnd);
          };
          window.addEventListener("touchmove", onMove, { passive: true });
          window.addEventListener("touchend", onEnd);
          if (e.touches.length > 0) {
            updateAngleFromPointer(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        className="absolute bottom-[8.5%] left-[50%] -translate-x-1/2 w-[7.7%] aspect-square rounded-full cursor-grab active:cursor-grabbing z-30 flex items-center justify-center touch-none"
        title="Volume Control"
      >
        <div
          className="w-full h-full rounded-full bg-gradient-to-b from-slate-200 via-slate-300 to-slate-500 border border-slate-600 shadow-md relative flex items-center justify-center transition-transform duration-75"
          style={{ transform: `rotate(${(volume - 0.5) * 270}deg)` }}
        >
          <div className="w-[70%] h-[70%] rounded-full bg-slate-200 border border-slate-300 relative flex items-center justify-center">
            <div className="absolute top-0.5 w-0.5 h-1.5 bg-slate-900 rounded-full" />
          </div>
        </div>
      </div>

      <span className="absolute bottom-[2%] left-[50%] -translate-x-1/2 text-[7px] sm:text-[8px] font-semibold text-body uppercase tracking-wider font-mona pointer-events-none">
        VOLUME
      </span>
    </div>
  );
}

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionTitle } from "@/components/shared";
import { PLAYLIST_TRACKS, type PlaylistTrack } from "@/data/playlist";
import { createTrackAudioPreviewUrl } from "@/lib/audioPreview";
import { getHomeContent } from "@/lib/content";
import { AlbumCard } from "./AlbumCard";
import { DotMatrixVisualizer } from "./DotMatrixVisualizer";
import { RecordPlayer } from "./RecordPlayer";

const playlistContent = getHomeContent().playlist;

export function Playlist() {
  const [tracks] = useState<PlaylistTrack[]>(PLAYLIST_TRACKS);
  const loading = false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerExpanded, setPlayerExpanded] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(24);
  const [isGrabbing, setIsGrabbing] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startScroll, setStartScroll] = useState(0);

  const manualPauseRef = useRef(false);
  const hoveredRef = useRef(false);
  const draggedRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const activeBlobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    let rafId: number;
    if (tracks.length === 0) return;
    const step = () => {
      if (stripRef.current && !manualPauseRef.current && !hoveredRef.current) {
        stripRef.current.scrollLeft += 1;
        const half = stripRef.current.scrollWidth / 2;
        if (half > 0 && stripRef.current.scrollLeft >= half) {
          stripRef.current.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [tracks.length]);

  const currentTrack = tracks[activeIndex] || null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack || !playerExpanded) return;

    const previewUrl = createTrackAudioPreviewUrl(
      `${currentTrack.youtubeId}:${currentTrack.title}:${currentTrack.artist}`,
      24
    );
    if (activeBlobUrlRef.current) {
      URL.revokeObjectURL(activeBlobUrlRef.current);
    }
    activeBlobUrlRef.current = previewUrl;
    audio.src = previewUrl;
    audio.volume = volume;
    if (isPlaying) {
      audio.play().catch((err) => console.warn("Audio play error:", err));
    }

    return () => {
      if (activeBlobUrlRef.current === previewUrl) {
        URL.revokeObjectURL(previewUrl);
        activeBlobUrlRef.current = null;
      }
    };
  }, [
    activeIndex,
    currentTrack,
    playerExpanded,
    isPlaying,
    volume,
  ]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!playerExpanded) setPlayerExpanded(true);
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((err) => console.warn("Audio play error:", err));
    }
    setIsPlaying((prev) => !prev);
  }, [playerExpanded, isPlaying]);

  const handleSelectTrack = useCallback(
    (realIdx: number) => {
      if (draggedRef.current) return;
      setPlayerExpanded(true);
      const chosen = tracks[realIdx];
      const audio = audioRef.current;
      if (!chosen || !audio) return;
      if (realIdx !== activeIndex) {
        const previewUrl = createTrackAudioPreviewUrl(
          `${chosen.youtubeId}:${chosen.title}:${chosen.artist}`,
          24
        );
        if (activeBlobUrlRef.current) {
          URL.revokeObjectURL(activeBlobUrlRef.current);
        }
        activeBlobUrlRef.current = previewUrl;
        audio.src = previewUrl;
        audio.volume = volume;
        audio.play().catch((err) => console.warn("Audio play error:", err));
        setActiveIndex(realIdx);
        setIsPlaying(true);
        setCurrentTime(0);
      } else {
        togglePlay();
      }
    },
    [tracks, activeIndex, volume, togglePlay]
  );

  const nextTrack = useCallback(() => {
    if (!playerExpanded) setPlayerExpanded(true);
    setActiveIndex((prev) => (prev < tracks.length - 1 ? prev + 1 : 0));
    setCurrentTime(0);
    setIsPlaying(true);
  }, [playerExpanded, tracks.length]);

  const prevTrack = useCallback(() => {
    if (!playerExpanded) setPlayerExpanded(true);
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : tracks.length - 1));
    setCurrentTime(0);
    setIsPlaying(true);
  }, [playerExpanded, tracks.length]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration && !Number.isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    const onEnded = () => nextTrack();
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
    };
  }, [activeIndex, playerExpanded, nextTrack]);

  const loopedTracks = tracks.length > 0 ? [...tracks, ...tracks] : [];

  return (
    <section className="portfolio-section w-full flex flex-col gap-5">
      <audio
        ref={audioRef}
        crossOrigin="anonymous"
        preload="none"
        className="hidden"
      />
      <SectionTitle
        title={playlistContent.title}
        subtitle={playlistContent.subtitle}
      />

      <AnimatePresence>
        {playerExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.97 }}
            animate={{ opacity: 1, height: "auto", scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden w-full"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full px-4 pt-1 pb-2">
              <DotMatrixVisualizer
                isPlaying={isPlaying}
                onTogglePlay={togglePlay}
                onPrevTrack={prevTrack}
                onNextTrack={nextTrack}
                currentTime={currentTime}
                duration={duration}
                volume={volume}
                onSeek={(time) => {
                  setCurrentTime(time);
                  if (audioRef.current) audioRef.current.currentTime = time;
                }}
                audioRef={audioRef}
              />
              <RecordPlayer
                track={currentTrack}
                isPlaying={isPlaying}
                volume={volume}
                onVolumeChange={(nextVol) => {
                  setVolume(nextVol);
                  if (audioRef.current) audioRef.current.volume = nextVol;
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full flex flex-col gap-3 pt-2 px-4">
        <div className="flex items-center justify-between w-full px-1">
          <span className="text-xs sm:text-sm font-mona font-semibold text-body">
            {playlistContent.listPrefix} ({loading ? "..." : `${tracks.length} Songs`}) :
          </span>
        </div>

        <div
          ref={stripRef}
          onMouseDown={(e) => {
            if (!stripRef.current) return;
            e.preventDefault();
            manualPauseRef.current = true;
            setIsGrabbing(true);
            draggedRef.current = false;
            setStartX(e.pageX - stripRef.current.offsetLeft);
            setStartScroll(stripRef.current.scrollLeft);
          }}
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            setIsGrabbing(false);
            manualPauseRef.current = false;
            hoveredRef.current = false;
          }}
          onMouseUp={() => {
            setIsGrabbing(false);
            setTimeout(() => {
              manualPauseRef.current = false;
            }, 50);
          }}
          onMouseMove={(e) => {
            if (!isGrabbing || !stripRef.current) return;
            e.preventDefault();
            const walk = (e.pageX - stripRef.current.offsetLeft - startX) * 1.5;
            if (Math.abs(walk) > 5) draggedRef.current = true;
            let nextLeft = startScroll - walk;
            const half = stripRef.current.scrollWidth / 2;
            if (half > 0) {
              if (nextLeft >= half) {
                nextLeft -= half;
                setStartScroll((prev) => prev - half);
              } else if (nextLeft < 0) {
                nextLeft += half;
                setStartScroll((prev) => prev + half);
              }
            }
            stripRef.current.scrollLeft = nextLeft;
          }}
          onTouchStart={(e) => {
            if (!stripRef.current) return;
            manualPauseRef.current = true;
            draggedRef.current = false;
            setStartX(e.touches[0].pageX - stripRef.current.offsetLeft);
            setStartScroll(stripRef.current.scrollLeft);
          }}
          onTouchMove={(e) => {
            if (!stripRef.current) return;
            const walk =
              (e.touches[0].pageX - stripRef.current.offsetLeft - startX) * 1.5;
            if (Math.abs(walk) > 12) draggedRef.current = true;
            let nextLeft = startScroll - walk;
            const half = stripRef.current.scrollWidth / 2;
            if (half > 0) {
              if (nextLeft >= half) {
                nextLeft -= half;
                setStartScroll((prev) => prev - half);
              } else if (nextLeft < 0) {
                nextLeft += half;
                setStartScroll((prev) => prev + half);
              }
            }
            stripRef.current.scrollLeft = nextLeft;
          }}
          onTouchEnd={() => {
            setTimeout(() => {
              manualPauseRef.current = false;
              draggedRef.current = false;
            }, 80);
          }}
          className={`w-full flex gap-2 sm:gap-2.5 overflow-x-auto pb-4 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden select-none ${
            isGrabbing ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-[90px] sm:w-[96px] md:w-[102px] lg:w-[106px] flex-shrink-0 flex flex-col gap-2 select-none animate-pulse"
                >
                  <div className="w-full aspect-square rounded-[14px] sm:rounded-[18px] bg-tinted border border-border" />
                  <div className="h-3.5 w-16 bg-tinted rounded mt-1" />
                </div>
              ))
            : loopedTracks.map((track, idx) => {
                const realIdx = idx % tracks.length;
                return (
                  <div
                    key={`${track.id || realIdx}-${idx}`}
                    className="w-[90px] sm:w-[96px] md:w-[102px] lg:w-[106px] flex-shrink-0"
                  >
                    <AlbumCard
                      index={realIdx}
                      track={track}
                      isActive={realIdx === activeIndex}
                      isPlaying={isPlaying}
                      onSelect={() => handleSelectTrack(realIdx)}
                    />
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay, FiSkipBack, FiSkipForward } from "react-icons/fi";

function formatClock(sec: number): string {
  if (!sec || Number.isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export function DotMatrixVisualizer({
  isPlaying,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  currentTime,
  duration,
  volume = 0.4,
  onSeek,
  audioRef,
}: {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  currentTime: number;
  duration: number;
  volume?: number;
  onSeek: (time: number) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}) {
  const [levels, setLevels] = useState<number[]>(() => Array(30).fill(0));
  const smoothRef = useRef<number[]>(Array(30).fill(0));
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    try {
      audioEl.crossOrigin = "anonymous";
    } catch {
      // Ignore CORS assignment errors
    }

    const ensureAudioGraph = () => {
      if (!ctxRef.current) {
        try {
          const AC =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext?: typeof AudioContext })
              .webkitAudioContext;
          if (AC) {
            const ctx = new AC();
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 128;
            analyser.smoothingTimeConstant = 0.75;
            const source = ctx.createMediaElementSource(audioEl);
            source.connect(analyser);
            analyser.connect(ctx.destination);
            ctxRef.current = ctx;
            analyserRef.current = analyser;
            sourceRef.current = source;
          }
        } catch (err) {
          console.warn("Web Audio API init notice:", err);
        }
      }
      if (ctxRef.current?.state === "suspended") {
        void ctxRef.current.resume();
      }
    };

    audioEl.addEventListener("play", ensureAudioGraph);
    audioEl.addEventListener("playing", ensureAudioGraph);
    if (isPlaying) ensureAudioGraph();

    return () => {
      audioEl.removeEventListener("play", ensureAudioGraph);
      audioEl.removeEventListener("playing", ensureAudioGraph);
    };
  }, [audioRef, isPlaying]);

  useEffect(() => {
    let rafId: number | undefined;
    if (!isPlaying) {
      const idle = Array(30).fill(1.2 / 11);
      smoothRef.current = idle;
      const t = setTimeout(() => setLevels(idle), 0);
      return () => clearTimeout(t);
    }

    const loop = () => {
      const next = Array(30).fill(0);
      let hasLiveFft = false;

      if (analyserRef.current) {
        const binCount = analyserRef.current.frequencyBinCount;
        const bins = new Uint8Array(binCount);
        analyserRef.current.getByteFrequencyData(bins);
        if (bins.reduce((acc, v) => acc + v, 0) > 0) {
          hasLiveFft = true;
          for (let col = 0; col < 30; col++) {
            const start = Math.floor((col / 30) * binCount);
            const end = Math.floor(((col + 1) / 30) * binCount);
            let sum = 0;
            for (let j = start; j < end; j++) sum += bins[j];
            const avg = sum / Math.max(1, end - start);
            next[col] = (avg / 255) * Math.min(1.5, 1.5 * volume);
          }
        }
      }

      if (!hasLiveFft) {
        const now = Date.now();
        const tSec = currentTime > 0 ? currentTime : now / 1000;
        const kick = 0.35 * Math.pow(Math.sin(tSec * Math.PI * 4), 4);
        const harm = 0.15 * Math.sin(tSec * Math.PI * 8);
        const volGain = Math.max(0.35, Math.min(1, 1.6 * volume));

        for (let col = 0; col < 30; col++) {
          let level = 0.15;
          if (col < 5) {
            level = Math.min(
              1,
              (0.8 * (kick * (1 - 0.12 * col) + harm) +
                (0.2 * Math.sin(now / 180 + 0.4 * col) + 0.35)) *
                volGain
            );
          } else if (col < 18) {
            level = Math.min(
              1,
              (0.3 * Math.sin(3.5 * tSec + 0.35 * col) +
                0.45 +
                0.25 * Math.cos(2.1 * tSec - 0.25 * col) +
                0.3 * kick) *
                volGain
            );
          } else {
            level = Math.min(
              1,
              (0.35 * Math.abs(Math.sin(now / 80 + 0.7 * col)) +
                (0.2 * Math.sin(now / 220 - 0.3 * col) + 0.25)) *
                volGain
            );
          }
          next[col] = Math.min(1, Math.max(0, level));
        }
      }

      const smoothed = smoothRef.current.map((prev, idx) => {
        const target = next[idx] || 0;
        return prev + (target - prev) * (target > prev ? 0.3 : 0.15);
      });
      smoothRef.current = smoothed;
      setLevels(smoothed);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      if (rafId !== undefined) cancelAnimationFrame(rafId);
    };
  }, [isPlaying, currentTime, volume]);

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative w-full aspect-[221/141] rounded-[14px] flex flex-col justify-between select-none p-3 border border-border">
      <div className="w-full flex-1 flex items-center justify-center pb-6 overflow-hidden">
        <div
          className="grid gap-1 sm:gap-1.5 w-full h-full items-end justify-between"
          style={{ gridTemplateColumns: "repeat(30, minmax(5px, 1fr))" }}
        >
          {Array.from({ length: 30 }).map((_, colIdx) => {
            const litRows = 11 * (levels[colIdx] || 0);
            return (
              <div
                key={colIdx}
                className="flex flex-col-reverse justify-start gap-1 sm:gap-1.5 h-full"
              >
                {Array.from({ length: 11 }).map((__, rowIdx) => {
                  const diff = litRows - rowIdx;
                  return (
                    <div
                      key={rowIdx}
                      className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-150 ease-out ${
                        diff > 0.3
                          ? "bg-[#2563EB] shadow-[0_0_4px_rgba(37,99,235,0.4)]"
                          : diff > 0
                          ? "bg-[#2563EB]/60"
                          : "bg-slate-300/60"
                      }`}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      <div className="w-full flex flex-col gap-2 pt-1">
        <div className="w-full flex items-center gap-2">
          <div
            className="relative flex-1 h-1.5 bg-slate-200 rounded-full cursor-pointer overflow-hidden group"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(
                0,
                Math.min(1, (e.clientX - rect.left) / rect.width)
              );
              onSeek(ratio * duration);
            }}
          >
            <div
              className="h-full bg-[#2563EB] rounded-full transition-all duration-100 relative"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mona font-medium text-slate-600">
            <span>{formatClock(currentTime)}</span>
            <span>/</span>
            <span>{formatClock(duration)}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onPrevTrack}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
              title="Previous Track"
              aria-label="Previous Track"
            >
              <FiSkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#2563EB] text-white flex items-center justify-center hover:bg-blue-700 active:scale-95 transition-all cursor-pointer"
              title={isPlaying ? "Pause" : "Play"}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <FiPause className="w-4 h-4 fill-white" />
              ) : (
                <FiPlay className="w-4 h-4 fill-white ml-0.5" />
              )}
            </button>
            <button
              type="button"
              onClick={onNextTrack}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
              title="Next Track"
              aria-label="Next Track"
            >
              <FiSkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

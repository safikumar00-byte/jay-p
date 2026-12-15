"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { getFooterContent, getSiteConfig } from "@/lib/content";

function playFusionSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-24, now);
    comp.knee.setValueAtTime(18, now);
    comp.ratio.setValueAtTime(4, now);
    comp.attack.setValueAtTime(0.003, now);
    comp.release.setValueAtTime(0.12, now);
    comp.connect(ctx.destination);

    const playNote = (
      freq: number,
      start: number,
      dur: number,
      peak: number
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(3200, start);
      filter.Q.setValueAtTime(0.4, start);
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(comp);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    };

    playNote(1046.5, now, 0.24, 0.2);
    playNote(1568, now + 0.085, 0.3, 0.17);
    playNote(3136, now + 0.085, 0.18, 0.035);

    const baseOsc = ctx.createOscillator();
    const baseGain = ctx.createGain();
    baseOsc.type = "sine";
    baseOsc.frequency.setValueAtTime(261.63, now);
    baseOsc.frequency.exponentialRampToValueAtTime(329.63, now + 0.14);
    baseGain.gain.setValueAtTime(1e-4, now);
    baseGain.gain.exponentialRampToValueAtTime(0.045, now + 0.015);
    baseGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.22);
    baseOsc.connect(baseGain);
    baseGain.connect(comp);
    baseOsc.start(now);
    baseOsc.stop(now + 0.25);

    setTimeout(() => {
      void ctx.close();
    }, 500);
  } catch {
    // Ignore audio errors when autoplay/audio context is blocked
  }
}

export function GoatFusionAvatar() {
  const [mixed, setMixed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (mixed) {
      setMixed(false);
      return;
    }
    playFusionSound();
    setMixed(true);
    timerRef.current = setTimeout(() => setMixed(false), 4500);
  };

  const avatarCfg = getFooterContent().goatAvatar;
  const ownerName = getSiteConfig().ownerName;

  return (
    <div className="relative inline-flex items-center select-none">
      <button
        type="button"
        onClick={handleClick}
        className="relative group flex items-center justify-center p-0.5 rounded-full cursor-pointer focus:outline-none select-none h-8 sm:h-9"
        title={mixed ? "The G.O.A.T. 🐐" : `${avatarCfg.title} ✨`}
        aria-label={avatarCfg.ariaLabel}
        aria-pressed={mixed}
      >
        <div className="relative flex items-center gap-1.5 sm:gap-2">
          <motion.div
            animate={
              mixed
                ? { x: 19, scale: 0.85, opacity: 0 }
                : { x: 0, scale: 1, opacity: 1 }
            }
            whileHover={mixed ? undefined : { scale: 1.06 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border border-border bg-tinted shrink-0 z-10"
          >
            <Image
              src="/avatar-default.svg"
              alt="You"
              fill
              unoptimized
              sizes="32px"
              className="object-cover"
            />
          </motion.div>

          <motion.span
            animate={mixed ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="font-mona font-semibold text-slate-400 text-xs sm:text-sm group-hover:text-primary transition-colors select-none z-0"
          >
            +
          </motion.span>

          <motion.div
            animate={
              mixed
                ? { x: -19, scale: 0.85, opacity: 0 }
                : { x: 0, scale: 1, opacity: 1 }
            }
            whileHover={mixed ? undefined : { scale: 1.06 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border border-border shrink-0 z-10"
          >
            <Image
              src={avatarCfg.ownerImage}
              alt={ownerName}
              fill
              sizes="32px"
              className="object-cover"
            />
          </motion.div>
        </div>

        <AnimatePresence>
          {mixed && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="absolute inset-0 flex items-center justify-center z-20"
            >
              <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-tinted border border-primary flex items-center justify-center overflow-hidden shadow-xs">
                <Image
                  src={avatarCfg.goatImage}
                  alt="G.O.A.T."
                  fill
                  sizes="32px"
                  className="object-contain p-0.5"
                />
              </div>
              <motion.span
                initial={{ opacity: 0, y: 3, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.16, duration: 0.2 }}
                className="absolute -bottom-3 whitespace-nowrap rounded-full bg-primary px-1.5 py-0.5 text-[8px] font-mona font-semibold text-white shadow-xs"
              >
                G.O.A.T.
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}

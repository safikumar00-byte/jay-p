"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useActiveVisitors } from "@/context/ActiveVisitorsContext";
import { getCountryName } from "@/lib/countries";

const AVATAR_BG_COLORS = [
  "#b6e3f4",
  "#c0aede",
  "#d1d4f9",
  "#ffd5dc",
  "#ffdfbf",
];

/**
 * ActiveVisitorAvatars
 * Displays active visitor sessions synced with /api/active-visitors via ActiveVisitorsContext.
 */
export function ActiveVisitorAvatars() {
  const { visitors, visitorId } = useActiveVisitors();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [boopedId, setBoopedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const boopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedId) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setSelectedId(null);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [selectedId]);

  useEffect(() => {
    return () => {
      if (boopTimerRef.current) clearTimeout(boopTimerRef.current);
    };
  }, []);

  const handleVisitorClick = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
    setBoopedId(id);

    if (boopTimerRef.current) clearTimeout(boopTimerRef.current);
    boopTimerRef.current = setTimeout(() => setBoopedId(null), 850);
  };

  const visibleVisitors = visitors.slice(0, 5);
  const selectedVisitor =
    visibleVisitors.find((v) => v.id === selectedId) || null;
  const maxWidth = Math.max(28, visibleVisitors.length * 22 + 8);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center select-none justify-center"
    >
      <div
        className="flex items-center -space-x-2 overflow-hidden"
        style={{ maxWidth }}
      >
        {visibleVisitors.map((visitor, idx) => {
          const isMe = visitor.id === visitorId;
          const isOpen = selectedId === visitor.id;
          const isBooped = boopedId === visitor.id;
          const bgColor = AVATAR_BG_COLORS[idx % AVATAR_BG_COLORS.length];

          return (
            <motion.button
              key={visitor.id}
              type="button"
              data-visitor-id={visitor.id}
              onClick={() => handleVisitorClick(visitor.id)}
              animate={
                isBooped && !reduceMotion
                  ? { y: [0, -5, 0], rotate: [0, -5, 5, 0] }
                  : { y: 0, rotate: 0 }
              }
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.9 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative shrink-0 outline-none select-none cursor-pointer"
              aria-label={
                isMe
                  ? "You (Active session)"
                  : `Visitor from ${visitor.country || getCountryName(visitor.countryCode || "US")}`
              }
              aria-expanded={isOpen}
              style={{ zIndex: 30 - idx }}
            >
              <motion.div
                className="relative h-7 w-7 rounded-sm overflow-hidden border border-border shadow-2xs shrink-0 select-none"
                style={{ backgroundColor: bgColor }}
                animate={
                  isBooped && !reduceMotion
                    ? { scale: [1, 1.12, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.32 }}
              >
                <Image
                  alt={isMe ? "Your visitor avatar" : "Active visitor avatar"}
                  draggable={false}
                  fill
                  unoptimized
                  sizes="28px"
                  className="pointer-events-none block object-cover"
                  src="/avatar-default.svg"
                />
                <span
                  className="absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full border-[1.5px] border-white shadow-xs transition-colors duration-200 bg-emerald-500"
                  title="Active now"
                />
              </motion.div>

              <AnimatePresence>
                {isBooped && (
                  <motion.span
                    initial={{ opacity: 0, y: 4, scale: 0.7 }}
                    animate={{ opacity: 1, y: -5, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 -top-4 -translate-x-1/2 rounded-full border border-primary/20 bg-white px-1.5 py-0.5 font-archivo text-[8px] font-semibold text-primary shadow-sm pointer-events-none"
                    aria-hidden="true"
                  >
                    hi!
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedVisitor && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-full mt-2.5 w-60 rounded-xl border border-border/80 bg-white/95 backdrop-blur-md p-3 shadow-lg z-50 text-left"
          >
            <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
              <div className="relative h-8 w-8 rounded-sm overflow-hidden border border-border bg-[#b6e3f4] shrink-0">
                <Image
                  src="/avatar-default.svg"
                  alt="Visitor avatar"
                  fill
                  unoptimized
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mona text-xs font-semibold text-title truncate">
                  {selectedVisitor.id === visitorId ? "You" : "Visitor"}
                </p>
                <p className="font-archivo text-[11px] text-body truncate">
                  {selectedVisitor.timezone || "Local"} •{" "}
                  {selectedVisitor.country ||
                    getCountryName(selectedVisitor.countryCode || "US")}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-archivo font-medium text-emerald-600 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-2 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Live
              </span>
            </div>
            <p className="pt-2 font-archivo text-[11px] text-body leading-snug">
              You&apos;re not alone — even your browser brought a friend.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

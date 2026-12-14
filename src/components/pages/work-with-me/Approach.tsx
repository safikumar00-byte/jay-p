"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiBell,
  FiHelpCircle,
  FiLogOut,
  FiMoon,
  FiMoreVertical,
  FiSettings,
} from "react-icons/fi";
import { SectionTitle } from "@/components/shared";
import { getWorkWithMeContent } from "@/lib/content";

const wwmApproach = getWorkWithMeContent().approach;
const RESEARCH_TOPICS = wwmApproach.researchTopics;
const APPROACH_ITEMS = wwmApproach.steps;

function NoiseOverlay({ id }: { id: string }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-20 group-hover:opacity-60 pointer-events-none mix-blend-multiply z-20 contrast-125 transition-opacity duration-300"
      aria-hidden="true"
    >
      <filter id={id}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.5"
          numOctaves={2}
          stitchTiles="stitch"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.5 0"
        />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

function ResearchVisual({
  activeTopic,
}: {
  activeTopic: "audience" | "business" | "competitors";
}) {
  return (
    <div className="relative w-full h-full flex items-center justify-center px-2 py-1">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-175 -66 350 132"
        className="w-full h-full max-w-[320px] max-h-[140px] overflow-visible select-none"
      >
        <g>
          <g transform="translate(-168, -46.71)">
            <path
              d="M34.93 40.94v-9.41h31.71c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C15.96 68.88 0 53.42 0 34.44 0 15.46 15.96 0 34.94 0c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65z"
              fill="#4285F4"
            />
            <path
              d="M115.39 46.71c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.86 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
              fill="#EA4335"
            />
          </g>
        </g>

        <g>
          <circle cx="0" cy="0" r="72" fill="none" opacity="0" pointerEvents="none" />
          <path
            d="M 21.86 21.79 L 41.86 41.79 C 44.86 44.79 44.86 49.79 41.86 52.79 C 38.86 55.79 33.86 55.79 30.86 52.79 L 10.86 32.79 Z"
            fill="#FBBC05"
          />
          <circle cx="0" cy="0" r="32.5" stroke="#FBBC05" strokeWidth="11" fill="#FFFFFF" />
          <AnimatePresence mode="wait">
            <motion.g
              key={activeTopic}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.22 }}
              style={{ transformOrigin: "0px 0px" }}
            >
              {activeTopic === "audience" && (
                <g>
                  <circle cx="0" cy="-8.71" r="6.2" fill="#0052FF" />
                  <path
                    d="M -13.14 8.29 C -13.14 0.79 -8.14 -0.71 0 -0.71 C 8.14 -0.71 13.14 0.79 13.14 8.29 Z"
                    fill="#0052FF"
                  />
                </g>
              )}
              {activeTopic === "business" && (
                <g>
                  <circle
                    cx="0"
                    cy="0"
                    r="11.5"
                    stroke="#0052FF"
                    strokeWidth="2.2"
                    fill="none"
                  />
                  <circle cx="0" cy="0" r="4.2" fill="#0052FF" />
                  <path
                    d="M -8.14 4.29 L -2.64 -2.71 L 1.86 0.79 L 7.86 -5.21"
                    stroke="#0052FF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              )}
              {activeTopic === "competitors" && (
                <g>
                  <circle
                    cx="-6.14"
                    cy="0"
                    r="5.5"
                    stroke="#0052FF"
                    strokeWidth="2.2"
                    fill="none"
                  />
                  <circle
                    cx="6.14"
                    cy="0"
                    r="5.5"
                    stroke="#0052FF"
                    strokeWidth="2.2"
                    fill="none"
                  />
                  <line
                    x1="-0.64"
                    y1="0"
                    x2="0.64"
                    y2="0"
                    stroke="#0052FF"
                    strokeWidth="2.2"
                  />
                </g>
              )}
            </motion.g>
          </AnimatePresence>
          <path
            d="M -15.14 -8.71 A 16 16 0 0 1 12.86 -8.71"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
            fill="none"
          />
        </g>

        <g>
          <g transform="translate(-116, -46.71)">
            <path
              d="M209.39 25.87v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"
              fill="#4285F4"
            />
            <path d="M224.64 2.53v65h-9.5v-65z" fill="#34A853" />
            <path
              d="M261.66 54.01l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"
              fill="#EA4335"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

const SIDEBAR_ITEMS = [
  { id: 0, y: 28 },
  { id: 1, y: 48 },
  { id: 2, y: 68 },
  { id: 3, y: 88 },
  { id: 4, y: 108 },
  { id: 5, y: 128 },
];

function StructureVisual({
  activeTopicIndex,
  onSelectTopic,
}: {
  activeTopicIndex: number;
  onSelectTopic: (idx: number) => void;
}) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-0 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 176"
        className="w-full h-full overflow-visible select-none drop-shadow-xs"
      >
        <rect
          x="3"
          y="3"
          width="250"
          height="170"
          rx="10"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.2"
        />
        <circle cx="15" cy="14" r="3" fill="#EF4444" />
        <circle cx="24" cy="14" r="3" fill="#F59E0B" />
        <circle cx="33" cy="14" r="3" fill="#10B981" />
        <line x1="60" y1="24" x2="60" y2="173" stroke="#F1F5F9" strokeWidth="1" />

        <g>
          {SIDEBAR_ITEMS.map((item) => {
            const active = activeTopicIndex === item.id;
            return (
              <g
                key={item.id}
                className={item.id <= 2 ? "cursor-pointer" : ""}
                onClick={(e) => {
                  if (item.id <= 2) {
                    e.stopPropagation();
                    onSelectTopic(item.id);
                  }
                }}
              >
                {active ? (
                  <motion.g
                    layoutId="activeSidebarPill"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  >
                    <rect
                      x="9"
                      y={item.y}
                      width="44"
                      height="17"
                      rx="5.5"
                      fill="#0052FF"
                    />
                    <circle cx="16" cy={item.y + 8.5} r="3" fill="#FFFFFF" />
                    <rect
                      x="23"
                      y={item.y + 6.5}
                      width="23"
                      height="4"
                      rx="2"
                      fill="#FFFFFF"
                    />
                  </motion.g>
                ) : (
                  <g opacity="0.6" className="hover:opacity-100 transition-opacity">
                    <circle cx="16" cy={item.y + 8.5} r="3" fill="#CBD5E1" />
                    <rect
                      x="23"
                      y={item.y + 6.5}
                      width={item.id % 2 === 0 ? 23 : 19}
                      height="4"
                      rx="2"
                      fill="#E2E8F0"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </g>

        <AnimatePresence mode="wait">
          {activeTopicIndex === 0 && (
            <motion.g
              key="structure-view-0"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <rect x="70" y="27" width="28" height="5" rx="2.5" fill="#CBD5E1" />
              <rect x="102" y="27" width="18" height="5" rx="2.5" fill="#E2E8F0" />
              <rect x="70" y="38" width="56" height="48" rx="7" fill="#EEF2FF" />
              <rect x="77" y="64" width="7" height="16" rx="2" fill="#A5B4FC" />
              <rect x="88" y="52" width="7" height="28" rx="2" fill="#0052FF" />
              <rect x="99" y="60" width="7" height="20" rx="2" fill="#818CF8" />
              <rect x="110" y="56" width="7" height="24" rx="2" fill="#C7D2FE" />
              <rect
                x="132"
                y="38"
                width="56"
                height="48"
                rx="7"
                fill="#F8FAFC"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <rect x="139" y="46" width="22" height="5" rx="2.5" fill="#CBD5E1" />
              <rect x="165" y="45" width="17" height="7" rx="3.5" fill="#DCFCE7" />
              <circle cx="169" cy="48.5" r="1.5" fill="#16A34A" />
              <rect x="172.5" y="47.5" width="6" height="2" rx="1" fill="#16A34A" />
              <path
                d="M 139 74 Q 150 62, 160 68 T 180 56"
                fill="none"
                stroke="#0052FF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <g>
                <circle cx="76" cy="101" r="3" fill="#CBD5E1" />
                <rect x="84" y="99" width="58" height="4" rx="2" fill="#E2E8F0" />
                <rect x="160" y="98" width="28" height="6" rx="3" fill="#EEF2FF" />
                <circle cx="76" cy="117" r="3" fill="#CBD5E1" />
                <rect x="84" y="115" width="72" height="4" rx="2" fill="#E2E8F0" />
                <rect x="164" y="114" width="24" height="6" rx="3" fill="#EEF2FF" />
                <circle cx="76" cy="133" r="3" fill="#CBD5E1" />
                <rect x="84" y="131" width="50" height="4" rx="2" fill="#E2E8F0" />
                <rect x="156" y="130" width="32" height="6" rx="3" fill="#EEF2FF" />
                <circle cx="76" cy="149" r="3" fill="#CBD5E1" />
                <rect x="84" y="147" width="64" height="4" rx="2" fill="#E2E8F0" />
                <rect x="162" y="146" width="26" height="6" rx="3" fill="#EEF2FF" />
              </g>
            </motion.g>
          )}

          {activeTopicIndex === 1 && (
            <motion.g
              key="structure-view-1"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <rect x="70" y="27" width="22" height="5" rx="2.5" fill="#CBD5E1" />
              <rect x="70" y="38" width="118" height="82" rx="8" fill="#EEF2FF" />
              <g clipPath="url(#imageCardClipStructure256)">
                <clipPath id="imageCardClipStructure256">
                  <rect x="70" y="38" width="118" height="82" rx="8" />
                </clipPath>
                <circle cx="155" cy="58" r="8.5" fill="#C7D2FE" />
                <polygon
                  points="126,120 156,78 194,120"
                  fill="#C7D2FE"
                  opacity="0.9"
                />
                <polygon points="74,120 120,64 168,120" fill="#A5B4FC" />
              </g>
              <rect x="70" y="130" width="74" height="4.5" rx="2.25" fill="#E2E8F0" />
              <rect x="70" y="140" width="108" height="4.5" rx="2.25" fill="#E2E8F0" />
              <rect x="70" y="150" width="60" height="4.5" rx="2.25" fill="#E2E8F0" />
            </motion.g>
          )}

          {activeTopicIndex === 2 && (
            <motion.g
              key="structure-view-2"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <rect x="70" y="27" width="28" height="5" rx="2.5" fill="#CBD5E1" />
              <rect
                x="102"
                y="27"
                width="14"
                height="5"
                rx="2.5"
                fill="#0052FF"
                opacity="0.18"
              />
              <rect x="70" y="38" width="118" height="24" rx="6" fill="#EEF2FF" />
              <circle cx="81" cy="50" r="4" fill="#0052FF" />
              <rect x="91" y="48" width="60" height="4" rx="2" fill="#A5B4FC" />
              <rect
                x="70"
                y="68"
                width="36"
                height="60"
                rx="6"
                fill="#F8FAFC"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <rect x="74.5" y="73" width="27" height="22" rx="4" fill="#EEF2FF" />
              <rect x="74.5" y="101" width="27" height="3.5" rx="1.75" fill="#CBD5E1" />
              <rect x="74.5" y="109" width="18" height="3" rx="1.5" fill="#E2E8F0" />
              <rect x="74.5" y="117" width="22" height="3" rx="1.5" fill="#E2E8F0" />
              <rect
                x="111"
                y="68"
                width="36"
                height="60"
                rx="6"
                fill="#F8FAFC"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <rect x="115.5" y="73" width="27" height="22" rx="4" fill="#EEF2FF" />
              <rect x="115.5" y="101" width="27" height="3.5" rx="1.75" fill="#CBD5E1" />
              <rect x="115.5" y="109" width="22" height="3" rx="1.5" fill="#E2E8F0" />
              <rect x="115.5" y="117" width="16" height="3" rx="1.5" fill="#E2E8F0" />
              <rect
                x="152"
                y="68"
                width="36"
                height="60"
                rx="6"
                fill="#F8FAFC"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <rect x="156.5" y="73" width="27" height="22" rx="4" fill="#EEF2FF" />
              <rect x="156.5" y="101" width="27" height="3.5" rx="1.75" fill="#CBD5E1" />
              <rect x="156.5" y="109" width="20" height="3" rx="1.5" fill="#E2E8F0" />
              <rect x="156.5" y="117" width="24" height="3" rx="1.5" fill="#E2E8F0" />
              <rect x="70" y="134" width="118" height="18" rx="5" fill="#EEF2FF" />
              <rect x="76" y="140" width="34" height="6" rx="3" fill="#A5B4FC" />
              <rect x="116" y="141" width="66" height="4" rx="2" fill="#CBD5E1" />
            </motion.g>
          )}
        </AnimatePresence>

        <g>
          <rect
            x="196"
            y="20"
            width="53"
            height="145"
            rx="8"
            fill="#FFFFFF"
            stroke="#F1F5F9"
            strokeWidth="1.2"
          />
          <AnimatePresence mode="wait">
            {activeTopicIndex === 0 && (
              <motion.g
                key="inspector-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <rect x="203" y="30" width="32" height="4" rx="2" fill="#CBD5E1" />
                <rect x="203" y="40" width="39" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="48" width="28" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="56" width="35" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="72" width="20" height="4" rx="2" fill="#CBD5E1" />
                <rect x="203" y="82" width="39" height="8" rx="3" fill="#EEF2FF" />
                <rect x="203" y="95" width="28" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="103" width="34" height="3" rx="1.5" fill="#E2E8F0" />
              </motion.g>
            )}
            {activeTopicIndex === 1 && (
              <motion.g
                key="inspector-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <rect x="203" y="30" width="28" height="4" rx="2" fill="#CBD5E1" />
                <rect x="203" y="40" width="39" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="48" width="32" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="56" width="36" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="72" width="16" height="4" rx="2" fill="#CBD5E1" />
                <rect x="203" y="82" width="39" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="90" width="30" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="98" width="35" height="3" rx="1.5" fill="#E2E8F0" />
              </motion.g>
            )}
            {activeTopicIndex === 2 && (
              <motion.g
                key="inspector-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <rect x="203" y="30" width="32" height="4" rx="2" fill="#CBD5E1" />
                <rect x="203" y="40" width="26" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="233" y="38.5" width="8" height="5" rx="2.5" fill="#0052FF" />
                <rect x="203" y="50" width="24" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="233" y="48.5" width="8" height="5" rx="2.5" fill="#CBD5E1" />
                <rect x="203" y="60" width="28" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="233" y="58.5" width="8" height="5" rx="2.5" fill="#0052FF" />
                <rect x="203" y="76" width="22" height="4" rx="2" fill="#CBD5E1" />
                <rect x="203" y="86" width="39" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="203" y="94" width="32" height="3" rx="1.5" fill="#E2E8F0" />
              </motion.g>
            )}
          </AnimatePresence>
          <motion.rect
            whileHover={{ scale: 1.05 }}
            x="219"
            y="138"
            width="25"
            height="14"
            rx="5"
            fill="#0052FF"
          />
        </g>
      </svg>
    </div>
  );
}

const DESIGN_CALLOUTS = [
  {
    x: 6,
    y: 24,
    label: "Online status",
    color: "#087F5B",
    path: "M30 31V55H60",
  },
  {
    x: 6,
    y: 66,
    label: "Attention cue",
    color: "#C73737",
    path: "M78 73H194",
  },
  {
    x: 158,
    y: 38,
    label: "Contrast hierarchy",
    color: "#667085",
    path: "M158 45H145V51H132",
  },
];

function DesignVisual({ activeTopicIndex }: { activeTopicIndex: number }) {
  const active = DESIGN_CALLOUTS[activeTopicIndex % 3];

  return (
    <div className="relative h-full w-full min-w-0 max-w-full -translate-y-3 overflow-visible bg-transparent select-none">
      <svg
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        viewBox="0 0 256 176"
        aria-hidden="true"
      >
        <motion.path
          key={active.label}
          d={active.path}
          fill="none"
          stroke="#AAB4C5"
          strokeWidth="0.75"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.25 }}
        />
      </svg>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.label}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          transition={{ duration: 0.2 }}
          className="absolute z-20 flex w-max items-center gap-1 whitespace-nowrap rounded-full border border-[#D0D5DD] bg-white px-[clamp(4px,0.6vw,6px)] py-0.5 font-mona text-[clamp(5px,1.7vw,7px)] leading-none text-[#475467] shadow-[0_1px_3px_rgba(15,23,42,0.06)]"
          style={{
            left: `${(active.x / 256) * 100}%`,
            top: `${(active.y / 176) * 100}%`,
          }}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: active.color }}
          />
          {active.label}
        </motion.div>
      </AnimatePresence>

      <div className="absolute left-[16%] top-[16%] z-0 w-[68%] overflow-hidden rounded-lg border border-[#E4E7EC] bg-white shadow-[0_5px_14px_rgba(15,23,42,0.10)]">
        <div className="flex items-center gap-2 border-b border-[#EAECF0] px-2.5 py-2">
          <div className="relative h-7 w-7 shrink-0">
            <div className="absolute inset-0 overflow-hidden rounded-full bg-[#D7E3F4]">
              <Image
                src="/Client/images/quintin.webp"
                alt="Quintin"
                fill
                unoptimized
                sizes="28px"
                className="object-cover"
              />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white bg-[#087F5B]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-archivo text-[clamp(6px,2vw,8px)] font-medium leading-tight text-[#344054]">
              Quintin Gibbes
            </div>
            <div className="truncate font-archivo text-[clamp(5px,1.6vw,6.5px)] leading-tight text-[#98A2B3]">
              q.smith@practical-ui.com
            </div>
          </div>
          <FiMoreVertical className="h-3 w-3 text-[#98A2B3]" />
        </div>

        <div className="divide-y divide-[#EAECF0] font-archivo text-[clamp(6px,2vw,8px)] text-[#344054]">
          <div className="flex h-7 items-center gap-2 px-2.5">
            <FiBell className="h-3 w-3 text-[#8B95AD]" />
            <span>Notifications</span>
            <span className="ml-auto flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#C73737] px-1 text-[6px] text-white">
              8
            </span>
          </div>
          <div className="flex h-7 items-center gap-2 bg-[#F8FAFC] px-2.5">
            <FiSettings className="h-3 w-3 text-[#8B95AD]" />
            <span>Settings</span>
          </div>
          <div className="flex h-7 items-center gap-2 px-2.5">
            <FiHelpCircle className="h-3 w-3 text-[#8B95AD]" />
            <span>Help</span>
          </div>
          <div className="flex h-7 items-center gap-2 px-2.5">
            <FiMoon className="h-3 w-3 text-[#8B95AD]" />
            <span>Dark mode</span>
            <span className="ml-auto flex h-3.5 w-6 items-center rounded-full border border-[#98A2B3] bg-white p-0.5">
              <span className="h-2 w-2 rounded-full bg-[#98A2B3]" />
            </span>
          </div>
          <div className="flex h-7 items-center gap-2 px-2.5">
            <FiLogOut className="h-3 w-3 text-[#8B95AD]" />
            <span>Sign out</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DevelopVisual({ activeTopicIndex }: { activeTopicIndex: number }) {
  const [selectedChip, setSelectedChip] = useState(0);

  return (
    <div className="w-full h-full rounded-xl border border-border/80 bg-white shadow-2xs overflow-hidden select-none relative">
      <AnimatePresence mode="wait">
        {activeTopicIndex === 2 ? (
          <motion.svg
            key="component-askme-svg"
            viewBox="0 0 256 176"
            className="w-full h-full block"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <defs>
              <radialGradient id="askMeTopGlow" cx="50%" cy="0%" r="75%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="bookCallGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0D62FF" />
                <stop offset="100%" stopColor="#0047E0" />
              </linearGradient>
              <filter
                id="buttonShadow"
                x="-20%"
                y="-20%"
                width="140%"
                height="160%"
              >
                <feDropShadow
                  dx="0"
                  dy="3.5"
                  stdDeviation="3.5"
                  floodColor="#0052FF"
                  floodOpacity="0.28"
                />
              </filter>
              <filter
                id="searchShadow"
                x="-5%"
                y="-10%"
                width="110%"
                height="130%"
              >
                <feDropShadow
                  dx="0"
                  dy="1"
                  stdDeviation="1.5"
                  floodColor="#0F172A"
                  floodOpacity="0.04"
                />
              </filter>
              <linearGradient id="chipsFadeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="84%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <mask id="chipsMask">
                <rect
                  x="0"
                  y="74"
                  width="256"
                  height="24"
                  fill="url(#chipsFadeGrad)"
                />
              </mask>
            </defs>

            <rect width="256" height="176" fill="#FFFFFF" />
            <rect width="256" height="110" fill="url(#askMeTopGlow)" />
            <image
              href="/ask-me-bg.webp"
              x="0"
              y="0"
              width="256"
              height="110"
              opacity="0.22"
              preserveAspectRatio="xMidYMin slice"
            />
            <text
              x="128"
              y="26"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
              letterSpacing="-0.2"
            >
              Ask me your question
            </text>

            <g filter="url(#searchShadow)">
              <rect
                x="14"
                y="38"
                width="228"
                height="30"
                rx="8"
                fill="#F8FAFC"
                stroke="#E2E8F0"
                strokeWidth="0.9"
              />
              <path
                d="M 23 53 H 31 M 27 49 V 57"
                stroke="#94A3B8"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <text
                x="37"
                y="55.2"
                fill="#94A3B8"
                fontSize="6.6"
                fontWeight="400"
                fontFamily="var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
              >
                Type your query or use your lovely voice
              </text>
              <g transform="translate(205, 47.5)">
                <rect x="2" y="1" width="3.2" height="5.5" rx="1.6" fill="#64748B" />
                <path
                  d="M 0.6 4.5 C 0.6 7.2, 6.6 7.2, 6.6 4.5"
                  fill="none"
                  stroke="#64748B"
                  strokeWidth="0.85"
                  strokeLinecap="round"
                />
                <line
                  x1="3.6"
                  y1="7.2"
                  x2="3.6"
                  y2="9.2"
                  stroke="#64748B"
                  strokeWidth="0.85"
                />
                <line
                  x1="1.8"
                  y1="9.2"
                  x2="5.4"
                  y2="9.2"
                  stroke="#64748B"
                  strokeWidth="0.85"
                  strokeLinecap="round"
                />
              </g>
              <rect
                x="218.5"
                y="43.5"
                width="19"
                height="19"
                rx="4.5"
                fill="#F1F5F9"
                stroke="#E2E8F0"
                strokeWidth="0.8"
              />
              <path
                d="M 224 53 L 232.5 49.5 L 228.5 56.5 L 226.8 54 Z"
                fill="#94A3B8"
              />
            </g>

            <g mask="url(#chipsMask)">
              {[
                { x: 14, w: 74, tx: 51, label: "What are the easter eggs?" },
                {
                  x: 92,
                  w: 102,
                  tx: 143,
                  label: "What tech stack do you specialize in?",
                },
                { x: 198, w: 92, tx: 244, label: "Tell me about your top projects" },
              ].map((chip, idx) => (
                <g
                  key={chip.label}
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedChip(idx);
                  }}
                >
                  <rect
                    x={chip.x}
                    y="78"
                    width={chip.w}
                    height="16"
                    rx="8"
                    fill={selectedChip === idx ? "#EFF6FF" : "#F8FAFC"}
                    stroke={selectedChip === idx ? "#93C5FD" : "#E2E8F0"}
                    strokeWidth="0.85"
                  />
                  <text
                    x={chip.tx}
                    y="88.5"
                    textAnchor="middle"
                    fill={selectedChip === idx ? "#0052FF" : "#475569"}
                    fontSize="5.6"
                    fontWeight={selectedChip === idx ? "600" : "500"}
                    fontFamily="var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
                  >
                    {chip.label}
                  </text>
                </g>
              ))}
            </g>

            <g
              filter="url(#buttonShadow)"
              className="cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            >
              <rect
                x="50"
                y="112"
                width="156"
                height="28"
                rx="8"
                fill="url(#bookCallGrad)"
              />
              <text
                x="128"
                y="129.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="7.8"
                fontWeight="600"
                fontFamily="var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
                letterSpacing="0.1"
              >
                or you can book a call with me
              </text>
            </g>
          </motion.svg>
        ) : (
          <motion.svg
            key="code-editor-svg"
            viewBox="0 0 256 176"
            className="w-full h-full block"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <rect width="256" height="176" fill="#FFFFFF" />
            <g
              fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
              fontSize="7.4"
              fontWeight="500"
            >
              <text x="14" y="24" fill="#2563EB" fontWeight="600">
                {"<AskMe"}
              </text>
              <text x="14" y="36">
                <tspan dx="10" fill="#0284C7">
                  title
                </tspan>
                <tspan fill="#334155">=&quot;Ask me your question&quot;</tspan>
              </text>
              <text x="14" y="48">
                <tspan dx="10" fill="#0284C7">
                  placeholder
                </tspan>
                <tspan fill="#334155">=&quot;Type your query...&quot;</tspan>
              </text>
              <text x="14" y="60" fill="#475569">
                {">"}
              </text>
              <text x="14" y="72">
                <tspan dx="10" fill="#2563EB" fontWeight="600">
                  {"<InputBar"}
                </tspan>
              </text>
              <text x="14" y="84">
                <tspan dx="20" fill="#0284C7">
                  attach
                </tspan>
                <tspan fill="#334155">={"{<PlusIcon />}"}</tspan>
              </text>
              <text x="14" y="96">
                <tspan dx="20" fill="#0284C7">
                  voice
                </tspan>
                <tspan fill="#334155">={"{<MicIcon />}"}</tspan>
              </text>
              <text x="14" y="108">
                <tspan dx="20" fill="#0284C7">
                  action
                </tspan>
                <tspan fill="#334155">={"{<SendButton />}"}</tspan>
              </text>
              <text x="14" y="120">
                <tspan dx="10" fill="#475569">
                  {"/>"}
                </tspan>
              </text>
              {activeTopicIndex === 1 && (
                <motion.g
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <text x="14" y="132">
                    <tspan dx="10" fill="#2563EB" fontWeight="600">
                      {"<SuggestionChips"}
                    </tspan>
                    <tspan fill="#0284C7"> items</tspan>
                    <tspan fill="#334155">={"{CHIPS} />"}</tspan>
                  </text>
                  <text x="14" y="144">
                    <tspan dx="10" fill="#2563EB" fontWeight="600">
                      {"<Button"}
                    </tspan>
                    <tspan fill="#0284C7"> variant</tspan>
                    <tspan fill="#334155">=&quot;primary&quot;&gt;</tspan>
                  </text>
                  <text x="14" y="156">
                    <tspan dx="20" fill="#0F172A" fontWeight="600">
                      or you can book a call with me
                    </tspan>
                  </text>
                  <text x="14" y="168">
                    <tspan dx="10" fill="#2563EB" fontWeight="600">
                      {"</Button>"}
                    </tspan>
                    <tspan dx="6" fill="#2563EB" fontWeight="600">
                      {"</AskMe>"}
                    </tspan>
                  </text>
                </motion.g>
              )}
            </g>
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
}

const CURSOR_POSITIONS = [
  { x: 194, y: 126 },
  { x: 174, y: 78 },
  { x: 184, y: 122 },
];

function PolishVisual({
  activeTopicIndex,
  isHovered,
}: {
  activeTopicIndex: number;
  isHovered: boolean;
}) {
  const step = activeTopicIndex % 3;
  const cursorTarget = CURSOR_POSITIONS[step];

  return (
    <div className="relative h-full w-full overflow-hidden bg-transparent select-none">
      <svg viewBox="0 0 256 176" className="block h-full w-full">
        <defs>
          <filter
            id="checkoutCardShadow"
            x="-15%"
            y="-15%"
            width="130%"
            height="140%"
          >
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="3"
              floodColor="#64748B"
              floodOpacity="0.12"
            />
          </filter>
          <filter
            id="checkoutButtonShadow"
            x="-20%"
            y="-25%"
            width="140%"
            height="160%"
          >
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="2.5"
              floodColor="#0052FF"
              floodOpacity="0.24"
            />
          </filter>
        </defs>

        <rect width="256" height="176" fill="#F8FAFC" />

        <g transform="translate(-10 -8) scale(1.1)">
          <g transform="translate(24, 22)">
            <rect width="8" height="8" rx="2" fill="#0052FF" />
            <path
              d="M1.5 2h1l.7 3h2.5l.7-2.2H3.2M4.1 6.2h.1M6 6.2h.1"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="0.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="14"
              y="4"
              fontFamily="Arial, sans-serif"
              fontSize="5.5"
              fontWeight="700"
              fill="#344054"
            >
              Checkout
            </text>
            <text
              x="14"
              y="9"
              fontFamily="Arial, sans-serif"
              fontSize="4"
              fill="#98A2B3"
            >
              Secure checkout
            </text>
          </g>

          <g transform="translate(24, 42)">
            {[0, 1, 2].map((idx) => {
              const completed = idx < step;
              const current = idx === step;
              return (
                <g key={idx} transform={`translate(${92 * idx}, 0)`}>
                  <circle
                    cx="6"
                    cy="6"
                    r="5"
                    fill={completed || current ? "#0052FF" : "#F8FAFC"}
                    stroke={completed || current ? "#0052FF" : "#CBD5E1"}
                    strokeWidth="1"
                  />
                  {completed ? (
                    <path
                      d="m3.5 6 1.6 1.6L8.8 4"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : current ? (
                    <circle cx="6" cy="6" r="1.6" fill="#FFFFFF" />
                  ) : null}
                  {idx < 2 && (
                    <line
                      x1="13"
                      y1="6"
                      x2="93"
                      y2="6"
                      stroke={idx < step ? "#0052FF" : "#E2E8F0"}
                      strokeWidth="1.5"
                    />
                  )}
                  <text
                    x="0"
                    y="18"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fontWeight={current ? "600" : "400"}
                    fill={current ? "#475469" : "#98A2B3"}
                  >
                    {idx === 0 ? "Cart" : idx === 1 ? "Details" : "Done"}
                  </text>
                </g>
              );
            })}
          </g>

          <AnimatePresence mode="wait">
            <motion.g
              key={step}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2 }}
            >
              {step === 0 && (
                <g>
                  <rect
                    x="24"
                    y="82"
                    width="106"
                    height="62"
                    rx="6"
                    fill="#F8FAFC"
                    stroke="#E2E8F0"
                  />
                  <rect x="34" y="92" width="25" height="20" rx="3" fill="#E5E7EB" />
                  <text
                    x="66"
                    y="95"
                    fontFamily="Arial, sans-serif"
                    fontSize="5.5"
                    fontWeight="600"
                    fill="#344054"
                  >
                    Your order
                  </text>
                  <text
                    x="66"
                    y="103"
                    fontFamily="Arial, sans-serif"
                    fontSize="5"
                    fill="#667085"
                  >
                    Studio lamp
                  </text>
                  <line x1="34" y1="120" x2="120" y2="120" stroke="#E2E8F0" />
                  <text
                    x="34"
                    y="130"
                    fontFamily="Arial, sans-serif"
                    fontSize="5"
                    fill="#667085"
                  >
                    Subtotal
                  </text>
                  <text
                    x="87"
                    y="130"
                    fontFamily="Arial, sans-serif"
                    fontSize="5.5"
                    fontWeight="600"
                    fill="#344054"
                  >
                    $84.00
                  </text>

                  <rect
                    x="140"
                    y="82"
                    width="92"
                    height="62"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#E2E8F0"
                  />
                  <text
                    x="150"
                    y="95"
                    fontFamily="Arial, sans-serif"
                    fontSize="5.5"
                    fontWeight="600"
                    fill="#344054"
                  >
                    Checkout
                  </text>
                  <text
                    x="150"
                    y="103"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fill="#667085"
                  >
                    Email
                  </text>
                  <rect
                    x="150"
                    y="106"
                    width="72"
                    height="13"
                    rx="4"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                  />
                  <text
                    x="156"
                    y="114"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fill="#667085"
                  >
                    you@example.com
                  </text>
                  <rect
                    x="150"
                    y="127"
                    width="72"
                    height="9"
                    rx="4.5"
                    fill="#0052FF"
                  />
                  <text
                    x="175"
                    y="133"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fontWeight="600"
                    fill="#FFFFFF"
                  >
                    Continue
                  </text>
                </g>
              )}

              {step === 1 && (
                <g>
                  <rect
                    x="24"
                    y="82"
                    width="132"
                    height="62"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#E2E8F0"
                  />
                  <text
                    x="34"
                    y="92"
                    fontFamily="Arial, sans-serif"
                    fontSize="5.5"
                    fontWeight="600"
                    fill="#344054"
                  >
                    Shipping address
                  </text>
                  <rect
                    x="34"
                    y="97"
                    width="112"
                    height="13"
                    rx="4"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                  />
                  <text
                    x="41"
                    y="105"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fill="#344054"
                  >
                    Quintin Gibbes · 12 Market Street
                  </text>
                  <text
                    x="34"
                    y="118"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fill="#667085"
                  >
                    Payment method
                  </text>
                  <rect
                    x="34"
                    y="123"
                    width="52"
                    height="14"
                    rx="4"
                    fill="#F8FAFC"
                    stroke="#CBD5E1"
                  />
                  <text
                    x="41"
                    y="132"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fill="#344054"
                  >
                    •••• 4242
                  </text>
                  <rect
                    x="94"
                    y="123"
                    width="52"
                    height="14"
                    rx="4"
                    fill="#EEF4FF"
                    stroke="#0052FF"
                  />
                  <text
                    x="103"
                    y="132"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fontWeight="600"
                    fill="#0052FF"
                  >
                    Edit
                  </text>

                  <rect
                    x="168"
                    y="82"
                    width="64"
                    height="62"
                    rx="6"
                    fill="#F8FAFC"
                    stroke="#E2E8F0"
                  />
                  <text
                    x="178"
                    y="94"
                    fontFamily="Arial, sans-serif"
                    fontSize="5"
                    fontWeight="600"
                    fill="#344054"
                  >
                    Order total
                  </text>
                  <text
                    x="178"
                    y="104"
                    fontFamily="Arial, sans-serif"
                    fontSize="7"
                    fontWeight="700"
                    fill="#101828"
                  >
                    $84.00
                  </text>
                  <text
                    x="178"
                    y="113"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fill="#667085"
                  >
                    Ready to place
                  </text>
                  <rect
                    x="178"
                    y="127"
                    width="44"
                    height="9"
                    rx="4.5"
                    fill="#0052FF"
                  />
                  <text
                    x="187"
                    y="133"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.2"
                    fontWeight="600"
                    fill="#FFFFFF"
                  >
                    Place order
                  </text>
                </g>
              )}

              {step === 2 && (
                <g>
                  <rect
                    x="48"
                    y="80"
                    width="160"
                    height="70"
                    rx="8"
                    fill="#F8FAFC"
                    stroke="#E2E8F0"
                  />
                  <circle cx="128" cy="99" r="8" fill="#0052FF" />
                  <path
                    d="m123.5 99 3 3 6-6"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text
                    x="100"
                    y="119"
                    fontFamily="Arial, sans-serif"
                    fontSize="6"
                    fontWeight="700"
                    fill="#344054"
                  >
                    Order confirmed
                  </text>
                  <text
                    x="106"
                    y="128"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fill="#667085"
                  >
                    Thanks, Quintin
                  </text>
                  <rect
                    x="86"
                    y="132"
                    width="84"
                    height="9"
                    rx="4.5"
                    fill="#FFFFFF"
                    stroke="#0052FF"
                    strokeWidth="0.8"
                  />
                  <text
                    x="111"
                    y="138"
                    fontFamily="Arial, sans-serif"
                    fontSize="4.5"
                    fontWeight="600"
                    fill="#0052FF"
                  >
                    View order
                  </text>
                </g>
              )}
            </motion.g>
          </AnimatePresence>

          <motion.g
            animate={{ x: cursorTarget.x, y: cursorTarget.y }}
            transition={{ type: "spring", stiffness: 120, damping: 18, mass: 0.8 }}
            pointerEvents="none"
          >
            <motion.g
              animate={{
                x: isHovered ? [0, 2, 0] : [0, 3, 0],
                y: isHovered ? [0, -2, 0] : [0, -3, 0],
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M 0 0 L 0 11.5 L 3.2 8.5 L 5.8 14.2 L 8 13.2 L 5.2 7.8 L 9.8 7.8 Z"
                fill="#0052FF"
                stroke="#FFFFFF"
                strokeWidth="1"
                strokeLinejoin="round"
              />
            </motion.g>
          </motion.g>
        </g>
      </svg>
    </div>
  );
}

const SLACK_MESSAGES = [
  {
    author: "Jay",
    time: "1:53 AM",
    side: "me" as const,
    text: "I softened the hero motion on mobile. It should land more gently now.",
  },
  {
    author: "Alex",
    time: "1:58 AM",
    side: "client" as const,
    text: "Perfect. This is the cadence we wanted.",
  },
  {
    author: "Jay",
    time: "2:05 AM",
    side: "me" as const,
    text: "Could we make the first action feel clearer too?",
  },
  {
    author: "Alex",
    time: "2:17 AM",
    side: "client" as const,
    text: "Yes - bring that reassurance closer to the action.",
  },
];

function StayCuriousVisual({ activeTopicIndex }: { activeTopicIndex: number }) {
  const step = activeTopicIndex % 3;
  const visibleCount = step === 0 ? 2 : step === 1 ? 3 : 4;
  const visibleMessages = SLACK_MESSAGES.slice(0, visibleCount);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-border/80 bg-background shadow-2xs select-none">
      <div className="flex h-7 items-center justify-between border-b border-border/70 px-2.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="font-mona text-[9px] font-semibold text-title">
            #jay-updates
          </span>
          <span className="truncate rounded bg-[#F1F5F9] px-1.5 py-0.5 font-mona text-[7px] text-foreground-40">
            Jay&apos;s workspace
          </span>
        </div>
        <span className="flex items-center gap-1 font-mona text-[7px] text-foreground-40">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Online
        </span>
      </div>

      <div className="flex h-[calc(100%-27px)] flex-col bg-background">
        <div className="flex justify-center py-1.5">
          <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 font-mona text-[7px] text-foreground-40">
            Tonight
          </span>
        </div>

        <motion.div
          initial={false}
          animate={{ y: step === 2 ? -16 : 0 }}
          transition={{ duration: 0.24 }}
          className="flex min-h-0 flex-1 flex-col justify-start gap-0.5 overflow-hidden px-2 pb-1"
        >
          {visibleMessages.map((msg, idx) => {
            const isMe = msg.side === "me";
            return (
              <motion.div
                key={msg.time}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * idx, duration: 0.2 }}
                className={`flex flex-none items-end gap-1.5 ${
                  isMe ? "flex-row-reverse" : ""
                }`}
              >
                <div className="relative h-4 w-4 shrink-0 overflow-hidden rounded-full border border-white shadow-sm">
                  {isMe ? (
                    <Image
                      src="/footer-me.webp"
                      alt=""
                      fill
                      unoptimized
                      sizes="16px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center bg-[#E9D5FF] font-mona text-[7px] font-semibold text-[#7E22CE]">
                      A
                    </span>
                  )}
                </div>
                <div
                  className={`min-w-0 max-w-[84%] ${
                    isMe ? "items-end text-right" : "items-start"
                  }`}
                >
                  <div
                    className={`mb-0.5 flex items-center gap-1 font-mona text-[7px] text-foreground-40 ${
                      isMe ? "justify-end" : ""
                    }`}
                  >
                    <span className="font-semibold text-title">{msg.author}</span>
                    <span>{msg.time}</span>
                  </div>
                  <div
                    className={`rounded-lg px-2 py-1 font-archivo text-[9px] leading-tight ${
                      isMe
                        ? "rounded-br-sm text-white"
                        : "rounded-bl-sm border border-border/70 bg-white text-title shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                    }`}
                    style={
                      isMe ? { backgroundColor: "var(--primary)" } : undefined
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {step === 1 && (
            <div className="flex items-center gap-1.5 pl-5 font-mona text-[7px] text-foreground-40">
              <span className="flex gap-0.5 rounded-full bg-[#F1F5F9] px-1.5 py-1">
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    className="h-1 w-1 rounded-full bg-slate-400"
                    animate={{ opacity: [0.35, 1, 0.35] }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: 0.15 * dot,
                    }}
                  />
                ))}
              </span>
              Alex is typing
            </div>
          )}
        </motion.div>

        <div className="mx-2 mb-2 flex items-center gap-1.5 rounded-md border border-border/70 bg-white px-2 py-1.5">
          <span className="min-w-0 flex-1 truncate font-archivo text-[8px] text-foreground-40">
            Message #jay-updates
          </span>
          <span className="font-mona text-[10px] text-foreground-40">
            &#8599;
          </span>
        </div>
      </div>
    </div>
  );
}

function ApproachCard({
  item,
  borderClasses,
}: {
  item: (typeof APPROACH_ITEMS)[number];
  borderClasses: string;
}) {
  const isSixth = item.id === "approach-6";
  const [topicIdx, setTopicIdx] = useState(isSixth ? 0 : 1);
  const [isHovered, setIsHovered] = useState(false);

  const activeResearchTopic = RESEARCH_TOPICS[topicIdx % RESEARCH_TOPICS.length];

  useEffect(() => {
    if (isHovered && !isSixth) return;
    const timer = setInterval(() => {
      setTopicIdx((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(timer);
  }, [isHovered, isSixth]);

  return (
    <div
      className={`p-3 flex flex-col justify-between ${borderClasses}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setTopicIdx((prev) => (prev + 1) % 3)}
    >
      <div className="relative w-full aspect-[16/11] rounded-2xl border border-border/60 bg-tinted group-hover:bg-[#B9C6D4] pt-2.5 px-2.5 pb-0 sm:pt-3 sm:px-3 sm:pb-0 flex flex-col overflow-hidden transition-colors duration-300 ease-in-out cursor-pointer group">
        <NoiseOverlay id={`monoNoiseFilter-${item.id}`} />
        <div className="relative w-full flex-1 rounded-t-xl bg-background border-t border-x border-border/60 shadow-2xs z-30 flex items-center justify-center p-1.5 sm:p-2 overflow-hidden">
          <div className="w-full h-full flex items-center justify-center relative">
            {item.id === "approach-1" && (
              <ResearchVisual activeTopic={activeResearchTopic.id} />
            )}
            {item.id === "approach-2" && (
              <StructureVisual
                activeTopicIndex={topicIdx % 3}
                onSelectTopic={(idx) => setTopicIdx(idx)}
              />
            )}
            {item.id === "approach-3" && (
              <DesignVisual activeTopicIndex={topicIdx % 3} />
            )}
            {item.id === "approach-4" && (
              <DevelopVisual activeTopicIndex={topicIdx % 3} />
            )}
            {item.id === "approach-5" && (
              <PolishVisual
                activeTopicIndex={topicIdx % 3}
                isHovered={isHovered}
              />
            )}
            {item.id === "approach-6" && (
              <StayCuriousVisual activeTopicIndex={topicIdx % 3} />
            )}
          </div>
        </div>
      </div>

      <div className="mt-3.5 sm:mt-4 font-archivo text-sm font-semibold leading-snug text-body sm:text-lg sm:leading-relaxed">
        <span className="font-mona text-sm font-semibold text-title mr-1 sm:text-lg">
          {item.number}
        </span>{" "}
        <span className="dots-underline !text-primary font-medium cursor-pointer">
          {item.highlight}
        </span>{" "}
        <span className="text-foreground-40">{item.description}</span>
      </div>
    </div>
  );
}

export function Approach() {
  return (
    <section id="approach" className="portfolio-section" aria-label="Approach">
      <SectionTitle title={wwmApproach.title} subtitle={wwmApproach.subtitle} />
      <div className="mt-6 grid grid-cols-1 border-t border-b border-border bg-background sm:grid-cols-2">
        {APPROACH_ITEMS.map((item, idx) => {
          const borderClasses = [
            "border-r-0",
            idx < APPROACH_ITEMS.length - 1
              ? "border-b border-border"
              : "border-b-0",
            idx % 2 === 0 ? "sm:border-r sm:border-border" : "sm:border-r-0",
            idx < 4 ? "sm:border-b sm:border-border" : "sm:border-b-0",
          ].join(" ");

          return (
            <ApproachCard
              key={item.id}
              item={item}
              borderClasses={borderClasses}
            />
          );
        })}
      </div>
    </section>
  );
}

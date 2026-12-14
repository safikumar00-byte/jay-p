"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import { getGlobalDogPos, setGlobalDogPos } from "@/context/DogStateContext";

function PixelGridLayer({
  rows,
  palette,
  x = 0,
  y = 0,
}: {
  rows: string[];
  palette: Record<string, string>;
  x?: number;
  y?: number;
}) {
  const rects = useMemo(() => {
    const out: { key: string; x: number; y: number; w: number; fill: string }[] = [];
    rows.forEach((row, rIdx) => {
      let cIdx = 0;
      while (cIdx < row.length) {
        const ch = row[cIdx];
        if (ch === "." || !palette[ch]) {
          cIdx++;
          continue;
        }
        let end = cIdx;
        while (end + 1 < row.length && row[end + 1] === ch) {
          end++;
        }
        out.push({
          key: `${rIdx}-${cIdx}`,
          x: cIdx,
          y: rIdx,
          w: end - cIdx + 1,
          fill: palette[ch],
        });
        cIdx = end + 1;
      }
    });
    return out;
  }, [rows, palette]);

  return (
    <g transform={`translate(${x} ${y})`}>
      {rects.map((r) => (
        <rect key={r.key} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </g>
  );
}

const BONE_ROWS = [
  ".XX........XX.",
  "XXXX......XXXX",
  ".XXXXXXXXXXXX.",
  ".SSSSSSSSSSSS.",
  "XXSS......SSXX",
  ".SS........SS.",
];

function computeOutline(rows: string[]): string[] {
  const h = rows.length;
  const w = rows[0].length;
  const filled = (cx: number, cy: number) =>
    cy >= 0 && cy < h && cx >= 0 && cx < w && rows[cy][cx] !== ".";
  const out: string[] = [];
  for (let y = -1; y <= h; y++) {
    let line = "";
    for (let x = -1; x <= w; x++) {
      const hasNeighbor =
        !filled(x, y) &&
        (filled(x + 1, y) ||
          filled(x - 1, y) ||
          filled(x, y + 1) ||
          filled(x, y - 1));
      line += hasNeighbor ? "O" : ".";
    }
    out.push(line);
  }
  return out;
}

function PixelBone({ size = 32 }: { size?: number }) {
  const outlineRows = useMemo(() => computeOutline(BONE_ROWS), []);
  const vw = BONE_ROWS[0].length + 2;
  const vh = BONE_ROWS.length + 2;

  return (
    <svg
      width={size}
      height={(vh / vw) * size}
      viewBox={`0 0 ${vw} ${vh}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ shapeRendering: "crispEdges" }}
    >
      <PixelGridLayer rows={outlineRows} palette={{ O: "#6B4423" }} />
      <PixelGridLayer
        rows={BONE_ROWS}
        palette={{ X: "#FFF6E0", S: "#E9D3A6" }}
        x={1}
        y={1}
      />
    </svg>
  );
}

const LEFT_PAW_ROWS = [
  ".XX...",
  "XXXXX.",
  ".XXXXX",
  ".SSSSX",
  "XXSS..",
  ".SS...",
];

const RIGHT_PAW_ROWS = [
  "...XX.",
  ".XXXXX",
  "XXXXX.",
  "XSSSS.",
  "..SSXX",
  "...SS.",
];

function PixelPaw({ side, size = 11 }: { side: "left" | "right"; size?: number }) {
  const rows = side === "left" ? LEFT_PAW_ROWS : RIGHT_PAW_ROWS;
  const outlineRows = useMemo(() => computeOutline(rows), [rows]);
  const vw = rows[0].length + 2;
  const vh = rows.length + 2;

  return (
    <svg
      width={size}
      height={(vh / vw) * size}
      viewBox={`0 0 ${vw} ${vh}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ shapeRendering: "crispEdges" }}
    >
      <PixelGridLayer rows={outlineRows} palette={{ O: "#6B4423" }} />
      <PixelGridLayer
        rows={rows}
        palette={{ X: "#FFF6E0", S: "#E9D3A6" }}
        x={1}
        y={1}
      />
    </svg>
  );
}

function PixelHeart({ size = 10 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 5 5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ shapeRendering: "crispEdges" }}
    >
      <PixelGridLayer
        rows={[".X.X.", "XXXXX", "XXXXX", ".XXX.", "..X.."]}
        palette={{ X: "#EF4B6C" }}
      />
    </svg>
  );
}

function DustPuff({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 0.8}
      viewBox="0 0 10 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ shapeRendering: "crispEdges" }}
    >
      <rect x="2" y="2" width="6" height="4" fill="currentColor" opacity="0.6" />
      <rect x="0" y="3" width="10" height="2" fill="currentColor" opacity="0.4" />
      <rect x="3" y="0" width="4" height="8" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

function AlertExclamation({ color }: { color: string }) {
  return (
    <svg
      width="14"
      height="18"
      viewBox="0 0 5 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ shapeRendering: "crispEdges" }}
    >
      <rect x="1" y="0" width="3" height="1" fill={color} />
      <rect x="0" y="1" width="1" height="2" fill={color} />
      <rect x="4" y="1" width="1" height="2" fill={color} />
      <rect x="3" y="3" width="1" height="1" fill={color} />
      <rect x="2" y="4" width="1" height="1" fill={color} />
      <rect x="2" y="6" width="1" height="1" fill={color} />
    </svg>
  );
}

const DOG_PALETTES = {
  golden: {
    body: "#EDAA45",
    bodyDark: "#C98426",
    cream: "#EBD5AB",
    creamDark: "#E2C48C",
    eye: "#2B1A0E",
    nose: "#2B1A0E",
    tongue: "#F2778A",
    collar: "#D64545",
    tag: "#FFD84D",
    tail: "#EDAA45",
  },
  shiba: {
    body: "#FFA845",
    bodyDark: "#D9782A",
    cream: "#FFF6E8",
    creamDark: "#EAD7B8",
    eye: "#1A1108",
    nose: "#1A1108",
    tongue: "#F2778A",
    collar: "#2F6DB5",
    tag: "#FFD84D",
    tail: "#FFA845",
  },
  cream: {
    body: "#F3DDB0",
    bodyDark: "#D9BC86",
    cream: "#FFFBF0",
    creamDark: "#EADFC4",
    eye: "#2B1A0E",
    nose: "#2B1A0E",
    tongue: "#F2778A",
    collar: "#3E9B6B",
    tag: "#FFD84D",
    tail: "#F3DDB0",
  },
  brown: {
    body: "#9A6238",
    bodyDark: "#744523",
    cream: "#F1DFC0",
    creamDark: "#D7BF98",
    eye: "#150C05",
    nose: "#150C05",
    tongue: "#F2778A",
    collar: "#D64545",
    tag: "#FFD84D",
    tail: "#9A6238",
  },
} as const;

type DogVariant = keyof typeof DOG_PALETTES;
type DogState = "SITTING" | "RUNNING" | "WATCHING" | "EATING" | "JUMPING" | "SLEEPING";

function PixelDogSprite({
  state,
  isAngry = false,
  variant = "golden",
}: {
  state: DogState;
  isAngry?: boolean;
  variant?: DogVariant;
}) {
  const pal = DOG_PALETTES[variant];
  const colorMap = useMemo(
    () => ({
      Y: pal.body,
      D: pal.bodyDark,
      C: pal.cream,
      c: pal.creamDark,
      E: pal.eye,
      K: pal.nose,
      T: pal.tongue,
    }),
    [pal]
  );

  const sleeping = state === "SLEEPING";
  const headRows = [
    ".YYYYY.",
    "DYYYYYD",
    sleeping ? "DYYYYYD" : "DYEYEYD",
    "DYCCCYD",
    ".YCKCY.",
    state === "RUNNING" || state === "SITTING" || state === "JUMPING"
      ? "..CTC.."
      : "..CCC..",
  ];

  const legVariants = {
    running: (leg: number) => ({
      y: leg === 0 ? [0, -1, 0] : [-1, 0, -1],
      transition: { duration: 0.15, repeat: Infinity, ease: "linear" as const },
    }),
    jumping: (leg: number) => ({
      y: leg === 0 ? -1.5 : -1,
      transition: { duration: 0.2 },
    }),
    idle: { y: 0 },
  };

  const tailAnim =
    state === "JUMPING"
      ? {
          rotate: [0, -28, 28, 0],
          transition: { repeat: Infinity, duration: 0.25, ease: "linear" as const },
        }
      : state === "RUNNING"
      ? {
          rotate: [0, -12, 12, 0],
          transition: { repeat: Infinity, duration: 0.6, ease: "linear" as const },
        }
      : state === "EATING"
      ? {
          rotate: [0, -22, 22, 0],
          transition: { repeat: Infinity, duration: 0.8, ease: "easeInOut" as const },
        }
      : state === "SLEEPING"
      ? {
          rotate: [4, 1, 4],
          transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" as const },
        }
      : {
          rotate: [0, -12, 12, 0],
          transition: { repeat: Infinity, duration: 1.8, ease: "easeInOut" as const },
        };

  const headAnim =
    state === "JUMPING"
      ? { y: -1, rotate: -4, transition: { duration: 0.2 } }
      : state === "EATING"
      ? {
          y: [0, 1, 0],
          transition: { repeat: Infinity, duration: 0.4 },
        }
      : state === "WATCHING"
      ? {
          rotate: [0, 8, 0, -8, 0],
          transition: { repeat: Infinity, duration: 2.2 },
        }
      : state === "SLEEPING"
      ? { y: 1.2, rotate: 5, transition: { duration: 0.45, ease: "easeOut" as const } }
      : { y: 0, rotate: 0, transition: { duration: 0.25 } };

  return (
    <motion.div
      className="relative"
      animate={
        state === "RUNNING"
          ? "running"
          : state === "JUMPING"
          ? "jumping"
          : state === "SLEEPING"
          ? "sleeping"
          : "idle"
      }
      variants={{
        running: {
          y: [0, -0.6, 0],
          rotate: 0,
          transition: { duration: 0.15, repeat: Infinity, ease: "linear" },
        },
        jumping: {
          y: -3,
          rotate: -6,
          transition: { duration: 0.2, ease: "easeOut" },
        },
        sleeping: {
          y: [0, 0.4, 0],
          rotate: 0,
          transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
        },
        idle: { y: 0, rotate: 0, transition: { duration: 0.3 } },
      }}
      style={{ width: 44, height: 36 }}
    >
      <AnimatePresence>
        {sleeping && (
          <motion.div
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="absolute -top-4 left-1 pointer-events-none z-30 flex gap-0.5 font-mona font-bold text-[8px] text-amber-600/90 leading-none select-none"
          >
            <motion.span
              animate={{ opacity: [0, 1, 0], y: [0, -4, -8], scale: [0.7, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut", delay: 0 }}
            >
              z
            </motion.span>
            <motion.span
              animate={{
                opacity: [0, 1, 0],
                y: [0, -5, -9],
                scale: [0.7, 1.1, 0.8],
              }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut", delay: 0.7 }}
            >
              Z
            </motion.span>
            <motion.span
              animate={{
                opacity: [0, 1, 0],
                y: [0, -6, -10],
                scale: [0.8, 1.2, 0.9],
              }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut", delay: 1.4 }}
            >
              Z
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      <svg
        width="44"
        height="36"
        viewBox="0 0 11 9"
        className="overflow-visible"
        style={{ shapeRendering: "crispEdges" }}
      >
        <motion.g style={{ originX: 0.5, originY: 1 }} animate={tailAnim}>
          <rect x="9" y="3" width="1" height="2" fill={pal.tail} />
          <rect x="9" y="2" width="1" height="1" fill={pal.tail} />
          <rect x="9" y="1" width="2" height="1" fill={pal.cream} />
          <rect x="10" y="2" width="1" height="1" fill={pal.cream} />
        </motion.g>

        {sleeping ? (
          <g>
            <rect x="3" y="6" width="6" height="1" fill={pal.body} />
            <rect x="3" y="7" width="6" height="1" fill={pal.cream} />
          </g>
        ) : (
          <>
            <motion.g custom={1} variants={legVariants}>
              <rect x="8" y="7" width="2" height="1" fill={pal.body} />
              <rect x="8" y="8" width="2" height="1" fill={pal.cream} />
            </motion.g>
            <motion.g custom={0} variants={legVariants}>
              <rect x="4" y="7" width="2" height="1" fill={pal.body} />
              <rect x="4" y="8" width="2" height="1" fill={pal.cream} />
            </motion.g>
          </>
        )}

        <PixelGridLayer
          rows={[
            "...........",
            "...........",
            "...........",
            "......YYY..",
            ".....YYYYY.",
            "....CCYYYY.",
            "....ccDDDD.",
          ]}
          palette={colorMap}
        />

        <rect x="3" y="5" width="3" height="1" fill={pal.collar} />
        <rect x="4" y="6" width="1" height="1" fill={pal.tag} />

        <motion.g style={{ originX: 0.5, originY: 1 }} animate={headAnim}>
          <PixelGridLayer rows={headRows} palette={colorMap} />
          {sleeping && (
            <motion.g
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 0.9, scaleY: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <rect x="2" y="2.5" width="1.2" height="0.5" fill={pal.eye} opacity="0.9" />
              <rect x="4" y="2.5" width="1.2" height="0.5" fill={pal.eye} opacity="0.9" />
            </motion.g>
          )}
          {isAngry && !sleeping && (
            <>
              <rect x="2" y="1" width="1" height="0.5" fill={pal.eye} opacity="0.5" />
              <rect x="4" y="1" width="1" height="0.5" fill={pal.eye} opacity="0.5" />
              <rect x="2" y="2" width="0.4" height="0.4" fill="#FFFFFF" />
              <rect x="4" y="2" width="0.4" height="0.4" fill="#FFFFFF" />
            </>
          )}
          {!isAngry && !sleeping && (
            <>
              <rect x="2" y="2" width="0.4" height="0.4" fill="#FFFFFF" />
              <rect x="4" y="2" width="0.4" height="0.4" fill="#FFFFFF" />
            </>
          )}
        </motion.g>
      </svg>
    </motion.div>
  );
}

const BARK_PHRASES = [
  "bark bark!",
  "prr prr~",
  "woof woof!",
  "arf arf!",
  "ruff ruff!",
];
const FEED_PHRASES = [
  "feed me",
  "feed me!",
  "feed me please!",
  "treat please?",
  "feed me~",
];
const STEAL_PHRASES = [
  "give me that",
  "give me that!",
  "hey! my bone!",
  "give it back!",
  "give me that~",
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function playSynthWoof() {
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    if (ctx.state === "suspended") void ctx.resume();

    const triggerBark = (offset: number) => {
      const t = ctx.currentTime + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.exponentialRampToValueAtTime(160, t + 0.09);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    };

    triggerBark(0);
    triggerBark(0.16);
    setTimeout(() => void ctx.close().catch(() => {}), 450);
  } catch {
    // Ignore audio errors
  }
}

export function DogCursor({
  variant = "golden",
  contained = false,
  isDogActive = false,
  isDogDocked = false,
  hasBeenActivated = false,
  onDockedChange,
}: {
  variant?: DogVariant;
  contained?: boolean;
  isDogActive?: boolean;
  isDogDocked?: boolean;
  hasBeenActivated?: boolean;
  onDockedChange?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dogState, setDogState] = useState<DogState>("SITTING");
  const [hasBone, setHasBone] = useState(isDogActive);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [dogPos, setDogPos] = useState({ x: 200, y: 1000 });
  const [isAngry, setIsAngry] = useState(false);
  const [isLinkHovered, setIsLinkHovered] = useState(false);
  const [dogVariant] = useState<DogVariant>(variant);
  const [facingLeft, setFacingLeft] = useState(true);
  const [dusts, setDusts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);
  const [speech, setSpeech] = useState<{ id: number; text: string } | null>(null);

  const isMovingRef = useRef(false);
  const moveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const speechTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const speechIdRef = useRef(0);
  const speechCategoryRef = useRef<string | null>(null);
  const dustIdRef = useRef(0);
  const heartIdRef = useRef(0);
  const prevDistRef = useRef(1000);
  const approachingRef = useRef(false);
  const stolenRef = useRef(false);
  const dockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentSpeechRef = useRef<{ id: number; text: string } | null>(null);

  const triggerSpeech = useCallback(
    (text: string, duration = 2000, category?: string) => {
      if (category && speechCategoryRef.current === category && currentSpeechRef.current) {
        return;
      }
      if (category) speechCategoryRef.current = category;
      if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
      const next = { id: speechIdRef.current++, text };
      currentSpeechRef.current = next;
      setSpeech(next);
      speechTimerRef.current = setTimeout(() => {
        currentSpeechRef.current = null;
        setSpeech(null);
        speechCategoryRef.current = null;
      }, duration);
    },
    []
  );

  const textColor = dogVariant === "brown" ? "#F1DFC0" : "#2B1A0E";

  const getHeaderAnchor = useCallback(() => {
    if (typeof document === "undefined") return null;
    const btn = document.getElementById("header-bone-button");
    if (!btn) return null;
    const rect = btn.getBoundingClientRect();
    return { x: rect.right + 36, y: rect.top + rect.height / 2 };
  }, []);

  const springX = useSpring(dogPos.x, { damping: 30, stiffness: 200 });
  const springY = useSpring(dogPos.y, { damping: 30, stiffness: 200 });
  const firstMountRef = useRef(true);
  const prevActiveRef = useRef(isDogActive);

  useEffect(() => {
    if (dockTimerRef.current) {
      clearTimeout(dockTimerRef.current);
      dockTimerRef.current = null;
    }
    const justActivated = !firstMountRef.current && !prevActiveRef.current && isDogActive;
    prevActiveRef.current = isDogActive;
    firstMountRef.current = false;

    const timer = setTimeout(() => {
      if (isDogActive) {
        const anchor = getHeaderAnchor();
        if (anchor && isDogDocked) {
          setDogPos(anchor);
          springX.set(anchor.x);
          springY.set(anchor.y);
        }
        setHasBone(true);
        setDogState("RUNNING");
        setIsAngry(true);
        onDockedChange?.(false);
        if (justActivated) {
          playSynthWoof();
          triggerSpeech(pickRandom(BARK_PHRASES), 2200, "activation");
        }
      } else {
        setHasBone(false);
        setIsAngry(false);
        setDogState("RUNNING");
        currentSpeechRef.current = null;
        setSpeech(null);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [isDogActive, isDogDocked, onDockedChange, springX, springY, triggerSpeech, getHeaderAnchor]);

  useEffect(() => {
    requestAnimationFrame(() => {
      const parentEl = containerRef.current?.parentElement;
      const saved = getGlobalDogPos();
      const anchor = getHeaderAnchor();
      let ix = saved ? saved.x : anchor ? anchor.x : window.innerWidth / 2;
      let iy = saved ? saved.y : anchor ? anchor.y : window.innerHeight + 100;
      if (contained && parentEl) {
        const rect = parentEl.getBoundingClientRect();
        ix = rect.width / 2;
        iy = rect.height + 100;
      }
      setDogPos({ x: ix, y: iy });
      springX.set(ix);
      springY.set(iy);
      if (isDogActive) {
        setDogState("RUNNING");
        setIsAngry(true);
      }
    });
  }, [springX, springY, contained, isDogActive, getHeaderAnchor]);

  useEffect(() => {
    setGlobalDogPos(dogPos);
  }, [dogPos]);

  useEffect(() => {
    const parentEl = containerRef.current?.parentElement;
    const onMove = (ev: MouseEvent) => {
      if (!isDogActive) return;
      let cx = ev.clientX;
      let cy = ev.clientY;
      if (contained && parentEl) {
        const rect = parentEl.getBoundingClientRect();
        cx = ev.clientX - rect.left;
        cy = ev.clientY - rect.top;
      }
      setMousePos({ x: cx, y: cy });
      const dist = Math.hypot(cx - dogPos.x, cy - dogPos.y);
      const near = dist <= 90;
      if (near && dist < prevDistRef.current - 1.5) {
        approachingRef.current = true;
      } else if (dist > prevDistRef.current + 1.5 || !near) {
        approachingRef.current = false;
      }
      prevDistRef.current = dist;
      if (stolenRef.current && dist > 90) stolenRef.current = false;

      isMovingRef.current = true;
      if (moveTimerRef.current) clearTimeout(moveTimerRef.current);
      moveTimerRef.current = setTimeout(() => {
        isMovingRef.current = false;
        approachingRef.current = false;
      }, 160);

      if (isLinkHovered && dogState !== "EATING") {
        setDogState("SITTING");
        setIsAngry(false);
        return;
      }

      if (cx < dogPos.x - 14) setFacingLeft(true);
      else if (cx > dogPos.x + 14) setFacingLeft(false);

      if (hasBone && dogState !== "EATING" && dogState !== "JUMPING") {
        if (stolenRef.current && dist <= 90) {
          setDogState("WATCHING");
          setIsAngry(false);
        } else if (dist <= 90) {
          setDogState("WATCHING");
          setIsAngry(false);
          triggerSpeech(pickRandom(FEED_PHRASES), 2200, "feeding");
        } else {
          setDogState("RUNNING");
          setIsAngry(true);
        }
      }
    };

    const onOver = (ev: MouseEvent) => {
      if ((ev.target as HTMLElement | null)?.closest?.("a")) setIsLinkHovered(true);
    };
    const onOut = (ev: MouseEvent) => {
      if ((ev.target as HTMLElement | null)?.closest?.("a")) setIsLinkHovered(false);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      if (moveTimerRef.current) clearTimeout(moveTimerRef.current);
    };
  }, [
    dogPos.x,
    dogPos.y,
    hasBone,
    dogState,
    isLinkHovered,
    contained,
    isDogActive,
    triggerSpeech,
  ]);

  useEffect(() => {
    if ((!isDogActive && !hasBeenActivated) || (isDogDocked && !isDogActive)) return;

    const timer = setInterval(() => {
      if (isDogActive) {
        if (mousePos.x < dogPos.x - 14) setFacingLeft(true);
        else if (mousePos.x > dogPos.x + 14) setFacingLeft(false);

        if (
          hasBone &&
          dogState !== "EATING" &&
          dogState !== "JUMPING" &&
          !isLinkHovered
        ) {
          const dx = mousePos.x - dogPos.x;
          const dy = mousePos.y - dogPos.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (stolenRef.current) {
            if (dist > 90) stolenRef.current = false;
            else {
              if (dogState !== "WATCHING") {
                setDogState("WATCHING");
                setIsAngry(false);
              }
              return;
            }
          }
          if (dist <= 90) {
            if (dogState !== "WATCHING") {
              setDogState("WATCHING");
              setIsAngry(false);
            }
            triggerSpeech(pickRandom(FEED_PHRASES), 2200, "feeding");
            return;
          }
          if (dogState !== "RUNNING") {
            setDogState("RUNNING");
            setIsAngry(true);
          }
          const step = Math.min(Math.max(0.12 * dist, 5.5), 11);
          if (Math.random() > 0.82) {
            const sx = springX.get();
            const sy = springY.get();
            const left = dx < 0;
            setDusts((prev) => [
              ...prev.slice(-10),
              { id: dustIdRef.current++, x: sx + (left ? 14 : -14), y: sy + 16 },
            ]);
          }
          setDogPos((prev) => ({
            x: prev.x + (dx / dist) * step,
            y: prev.y + (dy / dist) * step,
          }));
        }
      } else if (hasBeenActivated && !isDogDocked) {
        const anchor = getHeaderAnchor();
        if (anchor) {
          const dx = anchor.x - dogPos.x;
          const dy = anchor.y - dogPos.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 5) {
            if (anchor.x < dogPos.x - 14) setFacingLeft(true);
            else if (anchor.x > dogPos.x + 14) setFacingLeft(false);
            setDogState("RUNNING");
            setIsAngry(false);
            const step = Math.min(Math.max(0.15 * dist, 2.5), 11);
            setDogPos((prev) => ({
              x: prev.x + (dx / (dist || 1)) * step,
              y: prev.y + (dy / (dist || 1)) * step,
            }));
          } else {
            setDogPos(anchor);
            setFacingLeft(true);
            setDogState("SLEEPING");
            setSpeech(null);
            if (!dockTimerRef.current) {
              dockTimerRef.current = setTimeout(() => {
                onDockedChange?.(true);
                dockTimerRef.current = null;
              }, 450);
            }
          }
        }
      }
    }, 16);

    return () => clearInterval(timer);
  }, [
    mousePos,
    hasBone,
    dogState,
    isLinkHovered,
    springX,
    springY,
    isDogActive,
    isDogDocked,
    hasBeenActivated,
    dogPos.x,
    dogPos.y,
    onDockedChange,
    triggerSpeech,
    getHeaderAnchor,
  ]);

  useEffect(() => {
    if (isDogActive || isDogDocked) return;
    const sync = () => {
      const anchor = getHeaderAnchor();
      if (anchor && dogState === "SLEEPING") setDogPos(anchor);
    };
    window.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [isDogActive, isDogDocked, dogState, getHeaderAnchor]);

  useEffect(() => {
    if (dusts.length === 0) return;
    const t = setTimeout(() => setDusts((prev) => prev.slice(1)), 800);
    return () => clearTimeout(t);
  }, [dusts]);

  useEffect(() => {
    if (dogState !== "EATING") return;
    const spawn = () => {
      setHearts((prev) => [
        ...prev.slice(-3),
        { id: heartIdRef.current++, x: (Math.random() - 0.5) * 24 },
      ]);
    };
    const init = setTimeout(spawn, 0);
    const id = setInterval(spawn, 900);
    return () => {
      clearTimeout(init);
      clearInterval(id);
    };
  }, [dogState]);

  useEffect(() => {
    if (hearts.length === 0) return;
    const t = setTimeout(() => setHearts((prev) => prev.slice(1)), 1200);
    return () => clearTimeout(t);
  }, [hearts]);

  useEffect(() => {
    springX.set(dogPos.x);
    springY.set(dogPos.y);
  }, [dogPos, springX, springY]);

  const hidden = !isDogActive && (isDogDocked || !hasBeenActivated);
  const positionMode = contained ? "absolute" : "fixed";

  return (
    <div
      ref={containerRef}
      className={
        contained
          ? `absolute inset-0 pointer-events-none z-10 overflow-hidden ${hidden ? "hidden" : ""}`
          : `fixed inset-0 pointer-events-none z-[9999] ${hidden ? "hidden" : ""}`
      }
    >
      <AnimatePresence>
        {dusts.map((d) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0.8, scale: 0.5, x: d.x, y: d.y }}
            animate={{ opacity: 0, scale: 1.5, y: d.y - 5, x: d.x }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-foreground/20"
            style={{ position: positionMode, x: "-50%", y: "-50%" }}
          >
            <DustPuff />
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {hasBone && isDogActive && !isLinkHovered && (
          <motion.div
            style={{
              position: positionMode,
              left: mousePos.x,
              top: mousePos.y,
              x: "-50%",
              y: "-50%",
            }}
            className="drop-shadow-md pointer-events-none"
          >
            <PixelBone size={36} />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={{
          position: positionMode,
          left: springX,
          top: springY,
          x: "-50%",
          y: "-50%",
        }}
        className="cursor-pointer pointer-events-auto group"
        onClick={() => {
          if (!isDogActive) return;
          if (dogState === "SLEEPING") {
            setHearts((prev) => [
              ...prev.slice(-3),
              { id: heartIdRef.current++, x: (Math.random() - 0.5) * 24 },
            ]);
            return;
          }
          if (hasBone) {
            setDogState("EATING");
            setHasBone(false);
            setIsAngry(false);
            setSpeech(null);
            setHearts((prev) => [
              ...prev.slice(-3),
              { id: heartIdRef.current++, x: -8 },
              { id: heartIdRef.current++, x: 8 },
            ]);
            setDogPos((prev) => ({ ...prev, y: prev.y - 8 }));
            setTimeout(() => setDogPos((prev) => ({ ...prev, y: prev.y + 8 })), 150);
          } else {
            stolenRef.current = true;
            setHasBone(true);
            setDogState("WATCHING");
            setIsAngry(false);
            triggerSpeech(pickRandom(STEAL_PHRASES), 2000, "steal");
          }
        }}
      >
        <AnimatePresence mode="wait">
          {speech && dogState !== "SLEEPING" && !isLinkHovered && (
            <motion.div
              key={speech.id}
              initial={{ opacity: 0, y: -4, scale: 0.8 }}
              animate={{ opacity: 1, y: [-16, -19, -16], scale: 1 }}
              exit={{ opacity: 0, y: -26, scale: 0.8 }}
              transition={{
                y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" },
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 },
              }}
              style={{ color: textColor }}
              className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-30 font-mona font-bold text-[9px] tracking-wide leading-none select-none whitespace-nowrap"
            >
              {speech.text}
            </motion.div>
          )}
        </AnimatePresence>

        {isLinkHovered && dogState !== "EATING" && isDogActive && (
          <motion.div
            initial={{ opacity: 0, y: 0, x: 0 }}
            animate={{
              opacity: 1,
              y: -18,
              x: mousePos.x < dogPos.x ? -12 : 12,
            }}
            className="absolute left-1/2 -translate-x-1/2"
          >
            <AlertExclamation color={textColor} />
          </motion.div>
        )}

        <AnimatePresence>
          {hearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: -4, x: h.x, scale: 0.6 }}
              animate={{ opacity: [0, 1, 1, 0], y: -34, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute left-1/2 -translate-x-1/2 top-0"
            >
              <PixelHeart />
            </motion.div>
          ))}
        </AnimatePresence>

        <motion.div
          animate={{ scaleX: facingLeft ? 1 : -1 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-[-20px] rounded-full z-0" />
          <div className="relative z-10 transition-transform group-hover:scale-110 active:scale-95 duration-200">
            <PixelDogSprite
              state={dogState}
              isAngry={isAngry}
              variant={dogVariant}
            />
            {!hasBone && dogState === "EATING" && (
              <div className="absolute inset-0 pointer-events-none z-20">
                <motion.div
                  animate={{ y: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.4 }}
                  className="absolute drop-shadow-md"
                  style={{ left: -4, top: 16, transform: "rotate(-10deg)" }}
                >
                  <PixelPaw side="left" size={11} />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.4 }}
                  className="absolute drop-shadow-md"
                  style={{ left: 14, top: 16, transform: "rotate(10deg)" }}
                >
                  <PixelPaw side="right" size={11} />
                </motion.div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

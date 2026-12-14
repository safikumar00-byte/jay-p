"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { useDogState } from "@/context/DogStateContext";

interface TrailCell {
  key: string;
  col: number;
  row: number;
  x: number;
  y: number;
  color: string;
  textColor: string;
  symbol: string;
  createdAt: number;
  scale: number;
  opacity: number;
}

const TRAIL_PALETTE = [
  { background: "#EEF2FF", text: "#1E1B4B" },
  { background: "#E0E7FF", text: "#1E1B4B" },
  { background: "#C7D2FE", text: "#1E1B4B" },
  { background: "#A5B4FC", text: "#1E1B4B" },
  { background: "#818CF8", text: "#FFFFFF" },
  { background: "#6366F1", text: "#FFFFFF" },
  { background: "var(--primary)", text: "#FFFFFF" },
];

const TRAIL_SYMBOLS = [
  "/",
  "+",
  "=",
  "-",
  "&",
  "(",
  ")",
  "{",
  "}",
  "*",
  "!",
  ">",
  "<",
  ";",
  ":",
  "~",
  "%",
  "$",
  "_",
  "^",
  "",
  "",
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function traceGridLine(x0: number, y0: number, x1: number, y1: number) {
  const cells: { col: number; row: number }[] = [];
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;
  let cx = x0;
  let cy = y0;
  let steps = 0;

  while (steps < 50) {
    cells.push({ col: cx, row: cy });
    if (cx === x1 && cy === y1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      cx += sx;
    }
    if (e2 < dx) {
      err += dx;
      cy += sy;
    }
    steps++;
  }
  return cells;
}

const emptySubscribe = () => () => {};

export function GutterCursorFollower() {
  const { isDogActive } = useDogState();
  const isDogActiveRef = useRef(isDogActive);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const poolRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cellsRef = useRef<TrailCell[]>([]);
  const prevGridRef = useRef<{ col: number; row: number; side: string } | null>(
    null
  );
  const activeSideRef = useRef<string | null>(null);
  const rafRef = useRef<number | null>(null);
  const boundsRef = useRef({
    left: 0,
    right: 0,
    top: 110,
    active: false,
  });

  useEffect(() => {
    isDogActiveRef.current = isDogActive;
    if (isDogActive) {
      cellsRef.current = [];
      prevGridRef.current = null;
      poolRefs.current.forEach((el) => {
        if (el) el.style.display = "none";
      });
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    }
  }, [isDogActive]);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || reduced) return;

    const updateBounds = () => {
      const main =
        document.querySelector("main") || document.querySelector(".main-grid");
      const header = document.querySelector("header");
      let topLimit = 110;
      if (header) {
        topLimit = Math.max(topLimit, header.getBoundingClientRect().bottom + 8);
      }
      if (main) {
        const rect = main.getBoundingClientRect();
        if (rect.top > 0) topLimit = Math.max(topLimit, rect.top);
        const leftSpace = rect.left;
        const rightSpace = window.innerWidth - rect.right;
        boundsRef.current = {
          left: rect.left,
          right: rect.right,
          top: topLimit,
          active: leftSpace >= 25 && rightSpace >= 25,
        };
      } else {
        const rem =
          parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        const margin = Math.max(0, (window.innerWidth - 52 * rem) / 2);
        boundsRef.current = {
          left: margin,
          right: window.innerWidth - margin,
          top: topLimit,
          active: margin >= 25,
        };
      }
    };

    updateBounds();
    window.addEventListener("resize", updateBounds, { passive: true });
    window.addEventListener("scroll", updateBounds, { passive: true });

    const tick = () => {
      if (isDogActiveRef.current) {
        cellsRef.current = [];
        prevGridRef.current = null;
        poolRefs.current.forEach((el) => {
          if (el) el.style.display = "none";
        });
        rafRef.current = null;
        return;
      }

      const now = performance.now();
      for (let i = cellsRef.current.length - 1; i >= 0; i--) {
        const cell = cellsRef.current[i];
        const age = now - cell.createdAt;
        if (age < 200) {
          cell.scale += (1 - cell.scale) * 0.45;
          cell.opacity = 1;
        } else {
          const fade = (age - 200) / 150;
          if (fade >= 1) {
            cellsRef.current.splice(i, 1);
          } else {
            cell.scale = Math.max(0, 1 - fade);
            cell.opacity = Math.max(0, 1 - fade);
          }
        }
      }

      for (let i = 0; i < 20; i++) {
        const el = poolRefs.current[i];
        if (!el) continue;
        const cell = cellsRef.current[i];
        if (cell && cell.scale > 0.02) {
          el.style.display = "flex";
          el.style.backgroundColor = cell.color;
          el.style.color = cell.textColor;
          el.textContent = cell.symbol;
          el.style.opacity = `${Math.min(1, cell.opacity)}`;
          el.style.transform = `translate3d(${cell.x}px, ${cell.y}px, 0) scale(${cell.scale.toFixed(
            3
          )})`;
        } else {
          el.style.display = "none";
        }
      }

      if (cellsRef.current.length === 0) {
        poolRefs.current.forEach((el) => {
          if (el) el.style.display = "none";
        });
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const onMouseMove = (ev: MouseEvent) => {
      if (isDogActiveRef.current) {
        activeSideRef.current = null;
        prevGridRef.current = null;
        return;
      }

      const { clientX, clientY } = ev;
      if (!boundsRef.current.active) {
        activeSideRef.current = null;
        prevGridRef.current = null;
        return;
      }

      const inLeft = clientX < boundsRef.current.left;
      const inRight = clientX > boundsRef.current.right;
      const inY =
        clientY >= boundsRef.current.top && clientY <= window.innerHeight;
      const insideGutter = (inLeft || inRight) && inY;

      if (insideGutter) {
        const side = inLeft ? "left" : "right";
        if (activeSideRef.current !== side) prevGridRef.current = null;
        activeSideRef.current = side;

        const col =
          side === "left"
            ? Math.floor((clientX - boundsRef.current.left) / 22)
            : Math.floor((clientX - boundsRef.current.right) / 22);
        const row = Math.floor((clientY - boundsRef.current.top) / 22);
        const now = performance.now();

        const startCol =
          prevGridRef.current?.side === side ? prevGridRef.current.col : col;
        const startRow =
          prevGridRef.current?.side === side ? prevGridRef.current.row : row;

        traceGridLine(startCol, startRow, col, row).forEach(
          ({ col: c, row: r }) => {
            const key = `${side}:${c}:${r}`;
            const existingIdx = cellsRef.current.findIndex((x) => x.key === key);
            const xPos =
              side === "left"
                ? boundsRef.current.left + 22 * c
                : boundsRef.current.right + 22 * c;
            const yPos = boundsRef.current.top + 22 * r;
            const validX =
              (side === "left" && xPos + 22 <= boundsRef.current.left + 1) ||
              (side === "right" && xPos >= boundsRef.current.right - 1);
            const validY =
              yPos >= boundsRef.current.top - 1 && yPos <= window.innerHeight;

            if (validX && validY) {
              if (existingIdx !== -1) {
                const existing = cellsRef.current[existingIdx];
                existing.createdAt = now;
                existing.scale = 1;
                existing.opacity = 1;
              } else {
                const prevColor =
                  cellsRef.current.length > 0
                    ? cellsRef.current[cellsRef.current.length - 1].color
                    : undefined;
                let chosen = pickRandom(TRAIL_PALETTE);
                while (chosen.background === prevColor && TRAIL_PALETTE.length > 1) {
                  chosen = pickRandom(TRAIL_PALETTE);
                }
                cellsRef.current.push({
                  key,
                  col: c,
                  row: r,
                  x: xPos,
                  y: yPos,
                  color: chosen.background,
                  textColor: chosen.text,
                  symbol: pickRandom(TRAIL_SYMBOLS),
                  createdAt: now,
                  scale: 0.3,
                  opacity: 1,
                });
                if (cellsRef.current.length > 20) cellsRef.current.shift();
              }
            }
          }
        );

        prevGridRef.current = { col, row, side };
      } else {
        activeSideRef.current = null;
        prevGridRef.current = null;
      }

      if (rafRef.current === null && cellsRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      activeSideRef.current = null;
      prevGridRef.current = null;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.removeEventListener("resize", updateBounds);
      window.removeEventListener("scroll", updateBounds);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!isMounted) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
    >
      {Array.from({ length: 20 }).map((_, idx) => (
        <div
          key={idx}
          ref={(el) => {
            poolRefs.current[idx] = el;
          }}
          className="absolute top-0 left-0 will-change-transform pointer-events-none items-center justify-center font-mono font-bold text-xs select-none"
          style={{
            width: 22,
            height: 22,
            color: "#09090b",
            borderRadius: "1px",
            lineHeight: 1,
            display: "none",
          }}
        />
      ))}
    </div>
  );
}

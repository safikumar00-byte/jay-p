"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const DEFAULT_PALETTE = ["#000000", "#555555", "#575757", "#AEAEAE", "#F6FAFF"];
const PALETTE_STOPS = [0, 85, 87, 174, 250];

export interface PixelShaderProps {
  src: string;
  alt: string;
  className?: string;
  pixelSize?: number;
  contrast?: number;
  gamma?: number;
  palette?: string[];
  preserveBackground?: boolean;
  preserveColors?: boolean;
  disableMask?: boolean;
}

interface Impulse {
  normX: number;
  normY: number;
  strength: number;
  radius: number;
}

export function PixelShader({
  src,
  alt,
  className = "",
  pixelSize = 1.5,
  contrast = 1.12,
  gamma = 1,
  palette = DEFAULT_PALETTE,
  preserveBackground = false,
  preserveColors = false,
  disableMask = false,
}: PixelShaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const wakeRef = useRef<(() => void) | null>(null);
  const pointerRef = useRef({
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    active: false,
    isPressed: false,
    lastMovedTime: 0,
  });
  const impulsesRef = useRef<Impulse[]>([]);

  const addImpulse = (clientX: number, clientY: number, strength = 1.6) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    const normX = Math.max(0, Math.min(1, (clientX - rect.left) / w));
    const normY = Math.max(0, Math.min(1, (clientY - rect.top) / h));
    impulsesRef.current.push({ normX, normY, strength, radius: 0.22 });
    wakeRef.current?.();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      setTimeout(() => setHasError(true), 0);
      return;
    }

    const parsedPalette = palette.map((hex) => {
      const val = parseInt(hex.replace("#", ""), 16);
      return [(val >> 16) & 255, (val >> 8) & 255, val & 255] as const;
    });

    const img = new window.Image();
    if (src.startsWith("http://") || src.startsWith("https://")) {
      img.crossOrigin = "anonymous";
    }

    let rafId: number | null = null;
    let isAnimating = false;

    const setupSimulation = () => {
      if (!container || !canvas || !img.complete || img.naturalWidth === 0) {
        return;
      }

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        isAnimating = false;
      }

      const width = container.clientWidth || 200;
      const height = container.clientHeight || 230;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      const step = Math.max(window.innerWidth < 640 ? 2 : 1.25, pixelSize);
      const cols = Math.floor(width / step);
      const rows = Math.floor(height / step);
      if (cols <= 0 || rows <= 0) return;

      const offscreen = document.createElement("canvas");
      offscreen.width = cols;
      offscreen.height = rows;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) {
        setHasError(true);
        return;
      }

      const imgAspect = (img.naturalWidth || 1) / (img.naturalHeight || 1);
      const gridAspect = cols / rows;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;

      if (imgAspect > gridAspect) {
        sw = img.naturalHeight * gridAspect;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = img.naturalWidth / gridAspect;
        sy = (img.naturalHeight - sh) / 2;
      }

      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const srcData = offCtx.getImageData(0, 0, cols, rows).data;

      const total = cols * rows;
      const mask = new Uint8Array(total);
      const luma = new Float32Array(total);

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const p = idx * 4;
          const r = srcData[p];
          const g = srcData[p + 1];
          const b = srcData[p + 2];
          const a = srcData[p + 3] / 255;
          const isBg = !preserveBackground && r > 236 && g > 236 && b > 236;
          if (a < 0.05 || isBg) {
            mask[idx] = 1;
            luma[idx] = 0;
            continue;
          }
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const normalized = (Math.pow(lum / 255, gamma) - 0.5) * contrast + 0.5;
          luma[idx] = Math.max(0, Math.min(255, 255 * normalized));
        }
      }

      setIsReady(true);

      const paletteLen = palette.length;
      const vxField = new Float32Array(total);
      const vyField = new Float32Array(total);
      const vxNext = new Float32Array(total);
      const vyNext = new Float32Array(total);
      const energy = new Float32Array(total);
      const energyNext = new Float32Array(total);
      const work = new Float32Array(total);
      const outImage = offCtx.createImageData(cols, rows);
      const outData = outImage.data;
      let frame = 0;

      const tick = () => {
        frame += 1;
        const ptr = pointerRef.current;
        const recentlyMoved = performance.now() - ptr.lastMovedTime < 140;

        if (ptr.active && recentlyMoved && ptr.x >= -50 && ptr.y >= -50) {
          const gx = (ptr.x / width) * cols;
          const gy = (ptr.y / height) * rows;
          const speed = Math.hypot(ptr.vx, ptr.vy);
          const rad = ptr.isPressed ? 20 : Math.min(24, 11 + 0.4 * speed);
          const radSq = rad * rad;
          const pushX = (ptr.vx / width) * cols * (ptr.isPressed ? 1.6 : 1.2);
          const pushY =
            (ptr.vy / height) * rows * (ptr.isPressed ? 1.6 : 1.2) - 0.4;
          const boost = ptr.isPressed
            ? 1.2
            : Math.min(1, 0.45 + 0.08 * speed);

          const x0 = Math.max(0, Math.floor(gx - rad));
          const x1 = Math.min(cols - 1, Math.ceil(gx + rad));
          const y0 = Math.max(0, Math.floor(gy - rad));
          const y1 = Math.min(rows - 1, Math.ceil(gy + rad));

          for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
              const idx = y * cols + x;
              if (mask[idx]) continue;
              const dx = x - gx;
              const dy = y - gy;
              const distSq = dx * dx + dy * dy;
              if (distSq < radSq) {
                const dist = Math.sqrt(distSq);
                const w = Math.pow(1 - dist / rad, 2);
                vxField[idx] += pushX * w * 0.55;
                vyField[idx] += pushY * w * 0.55;
                const tx = -dy / (dist + 0.001);
                const ty = dx / (dist + 0.001);
                const swirl = (ptr.vx * tx + ptr.vy * ty) * 0.3 * w;
                vxField[idx] += tx * swirl;
                vyField[idx] += ty * swirl;
                energy[idx] = Math.min(1, energy[idx] + boost * w * 0.85);
              }
            }
          }
        }

        ptr.vx *= 0.6;
        ptr.vy *= 0.6;

        while (impulsesRef.current.length > 0) {
          const imp = impulsesRef.current.shift()!;
          const gx = imp.normX * cols;
          const gy = imp.normY * rows;
          const rad = imp.radius * Math.min(cols, rows);
          const radSq = rad * rad;
          const x0 = Math.max(0, Math.floor(gx - rad));
          const x1 = Math.min(cols - 1, Math.ceil(gx + rad));
          const y0 = Math.max(0, Math.floor(gy - rad));
          const y1 = Math.min(rows - 1, Math.ceil(gy + rad));

          for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
              const idx = y * cols + x;
              if (mask[idx]) continue;
              const dx = x - gx;
              const dy = y - gy;
              const distSq = dx * dx + dy * dy;
              if (distSq < radSq && distSq > 0.001) {
                const dist = Math.sqrt(distSq);
                const falloff = Math.sin((1 - dist / rad) * Math.PI * 0.5);
                const nx = dx / dist;
                const ny = dy / dist;
                const tx = -ny;
                const ty = nx;
                vxField[idx] += (2.2 * nx + 2.8 * tx) * falloff * imp.strength;
                vyField[idx] +=
                  (2 * ny + 2.8 * ty - 0.8) * falloff * imp.strength;
                energy[idx] = Math.min(
                  1,
                  energy[idx] + falloff * imp.strength * 0.95
                );
              }
            }
          }
        }

        let maxActivity = 0;
        const tWave = 0.04 * frame;
        for (let y = 1; y < rows - 1; y++) {
          for (let x = 1; x < cols - 1; x++) {
            const idx = y * cols + x;
            if (mask[idx]) {
              vxNext[idx] = 0;
              vyNext[idx] = 0;
              energyNext[idx] = 0;
              continue;
            }
            const lapVx =
              vxField[idx + 1] +
              vxField[idx - 1] +
              vxField[idx + cols] +
              vxField[idx - cols] -
              4 * vxField[idx];
            const lapVy =
              vyField[idx + 1] +
              vyField[idx - 1] +
              vyField[idx + cols] +
              vyField[idx - cols] -
              4 * vyField[idx];
            const lapE =
              energy[idx + 1] +
              energy[idx - 1] +
              energy[idx + cols] +
              energy[idx - cols] -
              4 * energy[idx];

            let nvx = (vxField[idx] + 0.2 * lapVx) * 0.93;
            let nvy = (vyField[idx] + 0.2 * lapVy) * 0.93;
            const ne = (energy[idx] + 0.2 * lapE * 0.55) * 0.915;

            if (ne > 0.03) {
              const px = 0.09 * x;
              const py = 0.09 * y;
              nvx += Math.cos(py + tWave) * Math.sin(px - tWave) * ne * 0.18;
              nvy += Math.sin(px + tWave) * Math.cos(py + tWave) * ne * 0.18;
            }

            vxNext[idx] = nvx;
            vyNext[idx] = nvy;
            energyNext[idx] = ne;

            const mag = nvx * nvx + nvy * nvy + ne * ne;
            if (mag > maxActivity) maxActivity = mag;
          }
        }

        vxField.set(vxNext);
        vyField.set(vyNext);
        energy.set(energyNext);

        const curGx = (ptr.x / width) * cols;
        const curGy = (ptr.y / height) * rows;
        const glowRad = ptr.isPressed ? 24 : 17;
        const glowRadSq = glowRad * glowRad;

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const idx = y * cols + x;
            if (mask[idx]) {
              work[idx] = 0;
              continue;
            }
            const vx = vxField[idx];
            const vy = vyField[idx];
            const en = energy[idx];
            const sxPos = Math.max(0, Math.min(cols - 1, x - 1.5 * vx));
            const syPos = Math.max(0, Math.min(rows - 1, y - 1.5 * vy));
            const ix0 = Math.floor(sxPos);
            const ix1 = Math.min(cols - 1, ix0 + 1);
            const iy0 = Math.floor(syPos);
            const iy1 = Math.min(rows - 1, iy0 + 1);
            const fx = sxPos - ix0;
            const fy = syPos - iy0;

            const i00 = iy0 * cols + ix0;
            const i10 = iy0 * cols + ix1;
            const i01 = iy1 * cols + ix0;
            const i11 = iy1 * cols + ix1;
            const base = luma[idx];

            const sampled =
              (mask[i00] ? base : luma[i00]) * (1 - fx) * (1 - fy) +
              (mask[i10] ? base : luma[i10]) * fx * (1 - fy) +
              (mask[i01] ? base : luma[i01]) * (1 - fx) * fy +
              (mask[i11] ? base : luma[i11]) * fx * fy;

            const velMag = Math.hypot(vx, vy);
            const rim = Math.pow(
              Math.max(0, ((0.707 * vx - 0.707 * vy) / (velMag + 0.05)) * 0.5 + 0.5),
              2.2
            );
            const shimmer = 34 * en + 14 * velMag * rim;

            let spot = 0;
            if (ptr.active && recentlyMoved) {
              const dx = x - curGx;
              const dy = y - curGy;
              const dSq = dx * dx + dy * dy;
              if (dSq < glowRadSq) {
                spot =
                  Math.pow(1 - Math.sqrt(dSq) / glowRad, 1.5) *
                  (ptr.isPressed ? 45 : 32);
              }
            }

            work[idx] = Math.max(0, Math.min(255, sampled + shimmer + spot));
          }
        }

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const idx = y * cols + x;
            const p = idx * 4;
            if (mask[idx]) {
              outData[p] = 0;
              outData[p + 1] = 0;
              outData[p + 2] = 0;
              outData[p + 3] = 0;
              continue;
            }

            const val = work[idx];
            if (preserveColors) {
              const r = srcData[p];
              const g = srcData[p + 1];
              const b = srcData[p + 2];
              const scale =
                luma[idx] > 1
                  ? Math.max(0.72, Math.min(1.3, val / luma[idx]))
                  : 1;
              outData[p] = Math.min(255, r * scale);
              outData[p + 1] = Math.min(255, g * scale);
              outData[p + 2] = Math.min(255, b * scale);
              outData[p + 3] = 255;
              continue;
            }

            let bestIdx = 0;
            let bestDiff = 999;
            for (let k = 0; k < paletteLen; k++) {
              const diff = Math.abs(val - PALETTE_STOPS[k]);
              if (diff < bestDiff) {
                bestDiff = diff;
                bestIdx = k;
              }
            }

            const targetStop = PALETTE_STOPS[bestIdx];
            work[idx] = targetStop;
            const err = val - targetStop;
            const rgb = parsedPalette[bestIdx];
            outData[p] = rgb[0];
            outData[p + 1] = rgb[1];
            outData[p + 2] = rgb[2];
            outData[p + 3] = 255;

            if (x + 1 < cols && !mask[idx + 1]) {
              work[idx + 1] += (7 / 16) * err;
            }
            if (x - 1 >= 0 && y + 1 < rows && !mask[idx + cols - 1]) {
              work[idx + cols - 1] += (3 / 16) * err;
            }
            if (y + 1 < rows && !mask[idx + cols]) {
              work[idx + cols] += (5 / 16) * err;
            }
            if (x + 1 < cols && y + 1 < rows && !mask[idx + cols + 1]) {
              work[idx + cols + 1] += (1 / 16) * err;
            }
          }
        }

        offCtx.putImageData(outImage, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(offscreen, 0, 0, cols, rows, 0, 0, canvas.width, canvas.height);

        if (
          ptr.active ||
          maxActivity > 1e-4 ||
          Math.abs(ptr.vx) > 0.01 ||
          Math.abs(ptr.vy) > 0.01
        ) {
          rafId = requestAnimationFrame(tick);
        } else {
          isAnimating = false;
        }
      };

      wakeRef.current = () => {
        if (!isAnimating) {
          isAnimating = true;
          rafId = requestAnimationFrame(tick);
        }
      };
      wakeRef.current();
    };

    img.onload = setupSimulation;
    img.onerror = () => setHasError(true);
    img.src = src;

    const ro = new ResizeObserver(() => {
      setupSimulation();
    });
    ro.observe(container);

    return () => {
      ro.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
      wakeRef.current = null;
    };
  }, [src, pixelSize, contrast, gamma, palette, preserveBackground, preserveColors]);

  const wake = () => {
    wakeRef.current?.();
  };

  const handleLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.isPressed = false;
    wake();
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (pointerRef.current.active) {
          pointerRef.current.vx = x - pointerRef.current.x;
          pointerRef.current.vy = y - pointerRef.current.y;
          pointerRef.current.x = x;
          pointerRef.current.y = y;
        } else {
          pointerRef.current.x = x;
          pointerRef.current.y = y;
          pointerRef.current.vx = 0;
          pointerRef.current.vy = 0;
          pointerRef.current.active = true;
        }
        pointerRef.current.lastMovedTime = performance.now();
        wake();
      }}
      onMouseDown={(e) => {
        pointerRef.current.isPressed = true;
        addImpulse(e.clientX, e.clientY, 1.8);
      }}
      onMouseUp={() => {
        pointerRef.current.isPressed = false;
        wake();
      }}
      onMouseEnter={(e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        pointerRef.current.x = x;
        pointerRef.current.y = y;
        pointerRef.current.vx = 0;
        pointerRef.current.vy = 0;
        pointerRef.current.active = true;
        pointerRef.current.lastMovedTime = performance.now();
        addImpulse(e.clientX, e.clientY, 0.9);
        wake();
      }}
      onMouseLeave={handleLeave}
      onTouchStart={(e) => {
        if (!containerRef.current || e.touches.length === 0) return;
        const touch = e.touches[0];
        const rect = containerRef.current.getBoundingClientRect();
        pointerRef.current.x = touch.clientX - rect.left;
        pointerRef.current.y = touch.clientY - rect.top;
        pointerRef.current.vx = 0;
        pointerRef.current.vy = 0;
        pointerRef.current.active = true;
        pointerRef.current.isPressed = true;
        pointerRef.current.lastMovedTime = performance.now();
        addImpulse(touch.clientX, touch.clientY, 1.8);
        wake();
      }}
      onTouchMove={(e) => {
        if (!containerRef.current || e.touches.length === 0) return;
        const touch = e.touches[0];
        const rect = containerRef.current.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        pointerRef.current.vx = x - pointerRef.current.x;
        pointerRef.current.vy = y - pointerRef.current.y;
        pointerRef.current.x = x;
        pointerRef.current.y = y;
        pointerRef.current.active = true;
        pointerRef.current.lastMovedTime = performance.now();
        wake();
      }}
      onTouchEnd={handleLeave}
      onTouchCancel={handleLeave}
      style={
        disableMask
          ? undefined
          : {
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)",
            }
      }
      className={`relative w-full h-full overflow-hidden select-none cursor-pointer ${className}`}
    >
      {hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center z-0"
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-label={alt}
          className={`absolute inset-0 w-full h-full block z-10 ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

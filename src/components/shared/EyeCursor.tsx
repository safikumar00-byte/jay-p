"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { FiEye } from "react-icons/fi";

export function EyeCursor() {
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const smoothX = useSpring(rawX, { damping: 28, stiffness: 360, mass: 0.45 });
  const smoothY = useSpring(rawY, { damping: 28, stiffness: 360, mass: 0.45 });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const updateMatch = () => {
      setIsFinePointer(mq.matches);
      if (!mq.matches) setVisible(false);
    };
    updateMatch();
    mq.addEventListener("change", updateMatch);
    return () => mq.removeEventListener("change", updateMatch);
  }, []);

  useEffect(() => {
    if (!isFinePointer) return;

    const checkTarget = (clientX: number, clientY: number) => {
      const el = document.elementFromPoint(clientX, clientY);
      if (!el) {
        setVisible(false);
        return;
      }
      if (el.closest('[data-eye-cursor-ignore="true"]')) {
        setVisible(false);
        return;
      }
      const eyeTarget = el.closest('[data-eye-cursor="true"]');
      setVisible(Boolean(eyeTarget));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        setVisible(false);
        return;
      }
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      checkTarget(e.clientX, e.clientY);
    };

    const onPointerLeave = () => setVisible(false);
    const onScroll = () => setVisible(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onScroll, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onScroll);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isFinePointer, rawX, rawY]);

  if (!isFinePointer) return null;

  return (
    <motion.div
      data-testid="eye-cursor"
      data-visible={visible ? "true" : "false"}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden sm:block"
      style={{ x: smoothX, y: smoothY }}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.65,
      }}
      transition={{
        opacity: { duration: 0.14 },
        scale: { type: "spring", stiffness: 380, damping: 24 },
      }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2 p-3 rounded-full shadow-2xl backdrop-blur-md bg-white/95 text-title border border-border/70 flex items-center justify-center">
        <FiEye className="w-4.5 h-4.5 text-title" aria-hidden="true" />
      </div>
    </motion.div>
  );
}

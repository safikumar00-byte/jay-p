"use client";

import React, { useEffect, useState } from "react";
import { useDogState } from "@/context/DogStateContext";
import { DogCursor } from "./DogCursor";

export function DogCursorWrapper({
  variant = "golden",
  forceActive,
  contained = false,
  isDogDocked: propDocked,
  onDockedChange,
}: {
  variant?: "golden" | "shiba" | "cream" | "brown";
  forceActive?: boolean;
  contained?: boolean;
  isDogDocked?: boolean;
  onDockedChange?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { isDogActive, isDogDocked, setIsDogActive, setIsDogDocked } =
    useDogState();
  const active = forceActive !== undefined ? forceActive : isDogActive;
  const docked = propDocked !== undefined ? propDocked : isDogDocked;

  const [hasBeenActivated, setHasBeenActivated] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (active || docked) {
      const t = setTimeout(() => setHasBeenActivated(true), 0);
      return () => clearTimeout(t);
    }
  }, [active, docked]);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      setMounted(true);
      setIsDesktop(window.innerWidth >= 1024);
    }, 0);

    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    const onActivate = () => {
      if (window.innerWidth >= 1024) setIsDogActive(true);
    };
    const onDeactivate = () => setIsDogActive(false);
    const onToggle = () => {
      if (window.innerWidth >= 1024) setIsDogActive((prev) => !prev);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("activateDog", onActivate);
    window.addEventListener("deactivateDog", onDeactivate);
    window.addEventListener("toggleDog", onToggle);
    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("activateDog", onActivate);
      window.removeEventListener("deactivateDog", onDeactivate);
      window.removeEventListener("toggleDog", onToggle);
    };
  }, [setIsDogActive]);

  if (!mounted || !isDesktop || (!active && !docked && !hasBeenActivated)) {
    return null;
  }

  return (
    <DogCursor
      variant={variant}
      contained={contained}
      isDogActive={active}
      isDogDocked={docked}
      hasBeenActivated={hasBeenActivated}
      onDockedChange={onDockedChange || setIsDogDocked}
    />
  );
}

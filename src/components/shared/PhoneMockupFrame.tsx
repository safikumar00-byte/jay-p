"use client";

import React from "react";

interface PhoneMockupFrameProps {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  showHomeIndicator?: boolean;
}

export function PhoneMockupFrame({
  children,
  className = "w-[225px] sm:w-[255px]",
  screenClassName = "aspect-[375/812]",
  showHomeIndicator = true,
}: PhoneMockupFrameProps) {
  return (
    <div
      className={`relative mx-auto rounded-[36px] border-[6px] border-slate-900 bg-slate-950 p-2 shadow-xl ${className}`}
    >
      <div className="mx-auto mb-1.5 h-1.5 w-14 rounded-full bg-slate-700/90" />
      <div
        className={`relative w-full overflow-hidden rounded-[26px] bg-white ${screenClassName}`}
      >
        {children}
      </div>
      {showHomeIndicator && (
        <div className="mx-auto mt-1.5 h-1 w-16 rounded-full bg-slate-700/75" />
      )}
    </div>
  );
}

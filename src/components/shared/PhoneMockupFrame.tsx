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
      className={`relative mx-auto rounded-[40px] border-[7px] border-slate-900 bg-slate-950 p-[7px] shadow-[0_24px_55px_-24px_rgba(15,23,42,0.72),0_8px_18px_-12px_rgba(15,23,42,0.55)] ring-1 ring-white/15 ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-40 h-5 w-[82px] -translate-x-1/2 rounded-full bg-slate-950" />
      <div className="absolute left-1/2 top-[13px] z-50 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-slate-700 ring-1 ring-slate-600" />
      <div
        className={`relative w-full overflow-hidden rounded-[29px] bg-white ${screenClassName}`}
      >
        {children}
      </div>
      {showHomeIndicator && (
        <div className="absolute bottom-2 left-1/2 z-40 h-1 w-16 -translate-x-1/2 rounded-full bg-slate-800/80" />
      )}
    </div>
  );
}

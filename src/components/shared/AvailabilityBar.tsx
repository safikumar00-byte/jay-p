import React from "react";
import Image from "next/image";
import { getAvailabilityContent } from "@/lib/content";
import { Button } from "./Button";

export function AvailabilityBar() {
  const availability = getAvailabilityContent();

  return (
    <div className="no-print relative w-full overflow-hidden text-white text-xs py-2 px-4 flex items-center justify-center font-mona bg-primary select-none border-b border-blue-900/30">
      <Image
        src={availability.backgroundImage}
        alt={availability.backgroundAlt}
        fill
        sizes="100vw"
        priority
        className="object-cover object-center pointer-events-none z-0 opacity-20"
      />
      <span className="absolute top-1 left-2 text-[10px] text-white/70 z-10 pointer-events-none select-none font-mono">
        +
      </span>
      <span className="absolute top-1 right-2 text-[10px] text-white/70 z-10 pointer-events-none select-none font-mono">
        +
      </span>
      <span className="absolute bottom-1 left-2 text-[10px] text-white/70 z-10 pointer-events-none select-none font-mono">
        +
      </span>
      <span className="absolute bottom-1 right-2 text-[10px] text-white/70 z-10 pointer-events-none select-none font-mono">
        +
      </span>
      <div className="relative z-10 max-w-[52rem] flex justify-between items-center w-full pointer-events-auto">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.8)] tracking-wide">
            {availability.statusText}
          </span>
        </div>
        <Button
          variant="secondary"
          href={availability.ctaHref}
          className="!py-1 !text-base font-script shadow-lg"
        >
          {availability.ctaLabel}
        </Button>
      </div>
    </div>
  );
}

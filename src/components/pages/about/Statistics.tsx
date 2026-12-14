import React from "react";
import { getAboutContent } from "@/lib/content";

export function Statistics() {
  const stats = getAboutContent().statistics;

  return (
    <section id="stats" aria-label="Key Statistics">
      <div className="skh-lines grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border bg-background">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-4 sm:p-5 flex flex-col items-start justify-center gap-1"
          >
            <span className="font-mona text-2xl sm:text-2xl font-medium text-title tracking-tight">
              {stat.value}
            </span>
            <span className="font-archivo text-xs sm:text-sm text-body font-normal">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

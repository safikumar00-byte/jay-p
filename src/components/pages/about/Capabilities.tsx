import React from "react";
import { SectionTitle } from "@/components/shared";
import { getAboutContent } from "@/lib/content";

export function Capabilities() {
  const capabilities = getAboutContent().capabilities;

  return (
    <section id="craftsmanship" className="portfolio-section">
      <SectionTitle title={capabilities.title} subtitle={capabilities.subtitle} />

      <div className="mt-6 flex flex-col w-full border-t border-b border-border/80">
        <div className="hidden sm:grid skh-lines grid-cols-12 gap-4 py-2.5 px-4 font-archivo text-xs text-foreground-40 uppercase tracking-wider bg-background select-none">
          <div className="col-span-1">{capabilities.headers[0]}</div>
          <div className="col-span-3">{capabilities.headers[1]}</div>
          <div className="col-span-8">{capabilities.headers[2]}</div>
        </div>

        {capabilities.items.map((row) => (
          <div
            key={row.id}
            className="flex flex-col sm:grid sm:grid-cols-12 gap-1.5 sm:gap-4 py-3.5 px-4 border-t border-border/60 transition-colors duration-200 hover:bg-diagonal-pattern items-start cursor-default"
          >
            <div className="flex sm:hidden items-baseline gap-2.5">
              <span className="font-archivo text-xs text-foreground-40 tracking-wider select-none shrink-0 font-normal">
                {row.number}
              </span>
              <span className="font-mona font-semibold text-title text-sm">
                {row.title}
              </span>
            </div>
            <div className="hidden sm:block sm:col-span-1 font-archivo text-xs text-foreground-40 pt-0.5">
              {row.number}
            </div>
            <div className="hidden sm:block sm:col-span-3 font-mona font-medium text-title text-xs sm:text-sm">
              {row.title}
            </div>
            <div className="sm:col-span-8 font-archivo text-xs sm:text-sm text-foreground-40 leading-relaxed">
              {row.segments.map((seg, sIdx) =>
                seg.highlight ? (
                  <span key={sIdx} className="text-[#0052FF]">
                    {seg.text}
                  </span>
                ) : (
                  <React.Fragment key={sIdx}>{seg.text}</React.Fragment>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

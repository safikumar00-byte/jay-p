import React from "react";
import { SectionTitle } from "@/components/shared";
import { getSkillsContent } from "@/lib/content";

interface SkillRow {
  id: string;
  number: string;
  title: string;
  details: React.ReactNode;
}

const homeTable = getSkillsContent().homeTable;

const DEFAULT_SKILLS: SkillRow[] = homeTable.items.map((item) => ({
  id: item.id,
  number: item.number,
  title: item.title,
  details: (
    <>
      {item.segments.map((seg, idx) =>
        seg.highlight ? (
          <span key={idx} className="text-[#0052FF]">
            {seg.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </>
  ),
}));

export function Skills({
  id = "skills",
  title = homeTable.title,
  subtitle = homeTable.subtitle,
  col1Header = homeTable.headers[0] || "#",
  col2Header = homeTable.headers[1] || "SKILLS",
  col3Header = homeTable.headers[2] || "DETAILS",
  items,
  className = "",
}: {
  id?: string;
  title?: string;
  subtitle?: string;
  col1Header?: string;
  col2Header?: string;
  col3Header?: string;
  items?: SkillRow[];
  className?: string;
}) {
  const rows = items || DEFAULT_SKILLS;

  return (
    <section id={id} className={`portfolio-section ${className}`}>
      <SectionTitle title={title} subtitle={subtitle} />
      <div className="mt-6 flex flex-col w-full border-t border-b border-border/80">
        <div className="hidden sm:grid skh-lines grid-cols-12 gap-4 py-2.5 px-4 font-archivo text-xs text-foreground-40 uppercase tracking-wider bg-background select-none">
          <div className="col-span-1">{col1Header}</div>
          <div className="col-span-3">{col2Header}</div>
          <div className="col-span-8">{col3Header}</div>
        </div>

        {rows.map((row, idx) => (
          <div
            key={row.id || `item-${idx}`}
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
              {row.details}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

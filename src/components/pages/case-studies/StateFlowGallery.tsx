"use client";

import React from "react";
import Image from "next/image";
import type { FigmaStateFlowGroup } from "@/lib/content";
import type { LightboxMediaItem } from "@/components/shared";

interface StateFlowGalleryProps {
  groups: FigmaStateFlowGroup[];
  onOpenImage?: (
    items: LightboxMediaItem[],
    index: number,
    title: string,
    eyebrow?: string,
    triggerEl?: HTMLElement | null
  ) => void;
}

export function StateFlowGallery({ groups, onOpenImage }: StateFlowGalleryProps) {
  if (!groups.length) return null;

  return (
    <div className="px-4 py-6 border-b border-border flex flex-col gap-6">
      <div>
        <h2 className="font-mona font-semibold text-base sm:text-lg text-title">
          State Flows & Outcomes
        </h2>
        <p className="font-archivo text-xs text-body mt-0.5">
          Key transition states captured across default, loading/pending, confirmation, and exception views.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {groups.map((group) => (
          <div
            key={group.id}
            className="border border-border rounded-sm bg-tinted/20 p-4 sm:p-5 flex flex-col gap-4"
          >
            <div>
              <h3 className="font-mona font-semibold text-sm sm:text-base text-title">
                {group.title}
              </h3>
              <p className="font-archivo text-xs text-body mt-0.5 leading-relaxed">
                {group.description}
              </p>
            </div>

            <div
              className={`grid gap-4 ${
                group.states[0]?.device === "phone"
                  ? "grid-cols-2 sm:grid-cols-4"
                  : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {group.states.map((st, idx) => {
                const groupItems: LightboxMediaItem[] = group.states.map((item) => ({
                  src: item.src,
                  alt: item.alt,
                  title: `${item.label} — ${item.caption}`,
                }));
                return (
                  <button
                    key={`${group.id}-${idx}`}
                    type="button"
                    data-eye-cursor="true"
                    onClick={(e) =>
                      onOpenImage?.(
                        groupItems,
                        idx,
                        group.title,
                        "State Flow",
                        e.currentTarget
                      )
                    }
                    className="group text-left bg-background border border-border rounded-xs p-2.5 flex flex-col gap-2 shadow-2xs hover:border-primary/40 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-xs bg-tinted border border-border text-title font-medium">
                        {st.label}
                      </span>
                      <span className="font-archivo text-[11px] text-body/70 truncate">
                        {st.caption}
                      </span>
                    </div>

                    <div
                      className={`relative w-full overflow-hidden rounded-xs bg-neutral-100 border border-border/60 ${
                        st.device === "phone" ? "aspect-[375/812]" : "aspect-[1440/1024]"
                      }`}
                    >
                      <Image
                        src={st.src}
                        alt={st.alt}
                        fill
                        unoptimized
                        sizes={
                          st.device === "phone"
                            ? "(max-width: 640px) 45vw, 180px"
                            : "(max-width: 640px) 95vw, 380px"
                        }
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

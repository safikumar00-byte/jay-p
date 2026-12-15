"use client";

import React from "react";
import Image from "next/image";
import type { FigmaWorkCategory } from "@/lib/content";
import type { LightboxMediaItem } from "@/components/shared";

interface ApplicationScreenGalleryProps {
  categories: FigmaWorkCategory[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  onOpenImage?: (
    items: LightboxMediaItem[],
    index: number,
    title: string,
    eyebrow?: string,
    triggerEl?: HTMLElement | null
  ) => void;
}

export function ApplicationScreenGallery({
  categories,
  selectedCategoryId,
  onSelectCategory,
  onOpenImage,
}: ApplicationScreenGalleryProps) {
  if (!categories.length) return null;

  const activeCategories =
    selectedCategoryId === "all"
      ? categories
      : categories.filter((c) => c.id === selectedCategoryId);

  const totalCount = categories.reduce((sum, c) => sum + c.screens.length, 0);

  return (
    <div id="screen-gallery" className="px-4 py-6 flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2 flex-wrap">
          <div>
            <h2 className="font-mona font-semibold text-base sm:text-lg text-title">
              Application Screen Gallery
            </h2>
            <p className="font-archivo text-xs text-body mt-0.5">
              Complete screen inventory organized by product module.
            </p>
          </div>
          <span className="font-mono text-[11px] text-body/70">
            {totalCount} Verified Screens
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={`px-2.5 py-1 rounded-xs font-archivo text-xs border transition-colors cursor-pointer ${
              selectedCategoryId === "all"
                ? "bg-primary text-white border-primary"
                : "bg-tinted text-body border-border hover:border-primary/40 hover:text-title"
            }`}
          >
            All Modules ({totalCount})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-2.5 py-1 rounded-xs font-archivo text-xs border transition-colors cursor-pointer ${
                selectedCategoryId === cat.id
                  ? "bg-primary text-white border-primary"
                  : "bg-tinted text-body border-border hover:border-primary/40 hover:text-title"
              }`}
            >
              {cat.label} ({cat.screens.length})
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {activeCategories.map((category) => (
          <div key={category.id} className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between border-b border-border/70 pb-2 gap-2 flex-wrap">
              <div>
                <h3 className="font-mona font-semibold text-sm sm:text-base text-title">
                  {category.label}
                </h3>
                <p className="font-archivo text-xs text-body">
                  {category.description}
                </p>
              </div>
              <span className="font-mono text-[11px] text-body/70">
                {category.screens.length}{" "}
                {category.screens.length === 1 ? "screen" : "screens"}
              </span>
            </div>

            <div
              className={`grid gap-4 ${
                category.screens[0]?.device === "phone"
                  ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
                  : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {category.screens.map((screen, idx) => {
                const categoryItems: LightboxMediaItem[] = category.screens.map((s) => ({
                  src: s.src,
                  alt: s.alt,
                  title: s.title,
                  caption: s.description,
                }));
                return (
                  <button
                    key={screen.id}
                    type="button"
                    data-eye-cursor="true"
                    onClick={(e) =>
                      onOpenImage?.(
                        categoryItems,
                        idx,
                        category.label,
                        "Application Screens",
                        e.currentTarget
                      )
                    }
                    className="group text-left bg-background border border-border rounded-xs p-2 flex flex-col gap-2 shadow-2xs hover:border-primary/40 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-xs bg-neutral-100 border border-border/50 ${
                        screen.device === "phone"
                          ? "aspect-[375/812]"
                          : "aspect-[1440/1024]"
                      }`}
                    >
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        fill
                        unoptimized
                        sizes={
                          screen.device === "phone"
                            ? "(max-width: 640px) 46vw, 185px"
                            : "(max-width: 640px) 95vw, 390px"
                        }
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="px-0.5 w-full">
                      <div className="font-mona font-medium text-xs text-title truncate group-hover:text-primary transition-colors">
                        {screen.title}
                      </div>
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

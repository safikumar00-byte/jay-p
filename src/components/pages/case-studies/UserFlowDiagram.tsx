"use client";

import React from "react";
import { FiArrowRight } from "react-icons/fi";
import type { FigmaUserFlowStep } from "@/lib/content";

interface UserFlowDiagramProps {
  steps: FigmaUserFlowStep[];
  activeCategoryId?: string;
  onSelectCategory?: (categoryId: string) => void;
}

export function UserFlowDiagram({
  steps,
  activeCategoryId,
  onSelectCategory,
}: UserFlowDiagramProps) {
  if (!steps.length) return null;

  return (
    <div className="px-4 py-6 border-b border-border bg-tinted/20">
      <div className="flex items-baseline justify-between gap-2 mb-4 flex-wrap">
        <div>
          <h2 className="font-mona font-semibold text-base sm:text-lg text-title">
            User Flow Architecture
          </h2>
          <p className="font-archivo text-xs text-body mt-0.5">
            Select any stage to filter its corresponding application screens below.
          </p>
        </div>
        <span className="font-mono text-[11px] text-body/70 uppercase tracking-wider">
          {steps.length} Verified Stages
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {steps.map((node, index) => {
          const isActive = activeCategoryId === node.categoryId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectCategory?.(node.categoryId)}
              className={`group relative text-left p-3.5 rounded-sm border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                isActive
                  ? "bg-primary/5 border-primary shadow-2xs"
                  : "bg-background border-border hover:border-primary/40 hover:bg-tinted/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-xs ${
                    isActive
                      ? "bg-primary text-white"
                      : "bg-tinted text-title border border-border"
                  }`}
                >
                  {node.step}
                </span>
                <span className="font-archivo text-[11px] text-body/70">
                  {node.screenCount} {node.screenCount === 1 ? "screen" : "screens"}
                </span>
              </div>

              <div>
                <h3 className="font-mona font-semibold text-sm text-title group-hover:text-primary transition-colors flex items-center justify-between gap-1">
                  <span className="truncate">{node.title}</span>
                  {index < steps.length - 1 && (
                    <FiArrowRight className="w-3.5 h-3.5 text-body/40 shrink-0 hidden sm:inline" />
                  )}
                </h3>
                <p className="font-archivo text-xs text-body leading-relaxed mt-1 line-clamp-2">
                  {node.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

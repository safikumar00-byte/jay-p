import React from "react";

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  rightContent?: React.ReactNode;
  rightContentPosition?: "right" | "inline";
  isH1?: boolean;
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  rightContent,
  rightContentPosition = "right",
  isH1 = false,
  className = "",
}: SectionTitleProps) {
  const Heading = isH1 ? "h1" : "h2";

  if (rightContentPosition === "inline") {
    return (
      <div
        className={`skh-lines flex items-center justify-start gap-3 w-full py-2 px-4 ${className}`}
      >
        <Heading className="font-mona text-xl sm:text-2xl font-semibold tracking-tight text-title flex items-center gap-2">
          <span>{title}</span>
          {subtitle && (
            <span className="font-mona font-normal text-title-by text-lg sm:text-2xl">
              {subtitle}
            </span>
          )}
        </Heading>
        {rightContent && (
          <div className="font-mona text-xs sm:text-sm text-title-by font-medium flex items-center">
            {rightContent}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`skh-lines flex justify-between items-center flex-wrap gap-2 w-full py-2 px-4 ${className}`}
    >
      <Heading className="font-mona text-xl sm:text-2xl font-semibold tracking-tight text-title flex items-baseline gap-2 flex-wrap">
        <span>{title}</span>
        {subtitle && (
          <span className="font-mona font-medium text-title-by text-lg sm:text-2xl">
            {subtitle}
          </span>
        )}
      </Heading>
      {rightContent && (
        <div className="font-mona text-xs sm:text-sm text-title-by font-medium flex items-center">
          {rightContent}
        </div>
      )}
    </div>
  );
}

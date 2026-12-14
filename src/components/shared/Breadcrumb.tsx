import React from "react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({
  items,
  className = "",
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`no-print px-4 pt-3 pb-1 flex items-center gap-1.5 font-archivo text-xs sm:text-sm text-title-by select-none ${className}`}
    >
      <Link href="/" className="hover:text-title transition-colors">
        Home
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={`${item.label}-${idx}`}>
          <span className="text-title-by/40">/</span>
          {item.href ? (
            <Link href={item.href} className="hover:text-title transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-body">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

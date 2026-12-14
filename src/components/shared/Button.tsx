import React from "react";
import Link from "next/link";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = "primary",
  href,
  target,
  rel,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const baseClass = `relative overflow-hidden inline-flex items-center justify-center font-mona font-medium text-xs sm:text-sm px-4.5 py-2 rounded-lg transition-colors duration-200 cursor-pointer select-none group ${
    variant === "primary"
      ? "bg-gradient-to-b from-[var(--primary)] to-[var(--primary-end)] text-white shadow-[inset_0_2px_8px_rgba(255,255,255,0.6),0_2px_4px_rgba(0,0,0,0.18)]"
      : "bg-gradient-to-b from-[var(--secondary-start,#F8FAFC)] to-[var(--secondary-end,#E2E8F0)] text-title border border-border/80 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_2px_4px_rgba(0,0,0,0.15)]"
  } ${className}`;

  const sheen = (
    <span
      className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none"
      style={{
        background:
          "linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.35) 50%, transparent 80%)",
      }}
      aria-hidden="true"
    />
  );

  if (href) {
    if (href.startsWith("/") && !target) {
      return (
        <Link href={href} className={baseClass}>
          <span className="relative z-10 flex items-center justify-center">
            {children}
          </span>
          {sheen}
        </Link>
      );
    }
    return (
      <a href={href} target={target} rel={rel} className={baseClass}>
        <span className="relative z-10 flex items-center justify-center">
          {children}
        </span>
        {sheen}
      </a>
    );
  }

  return (
    <button type={rest.type ?? "button"} className={baseClass} {...rest}>
      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>
      {sheen}
    </button>
  );
}

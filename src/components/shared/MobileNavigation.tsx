"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import type { IconType } from "react-icons";
import { SocialLinks } from "./SocialLinks";

export interface NavRouteItem {
  href: string;
  label: string;
  icon: IconType;
}

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavRouteItem[];
  pathname: string;
  activeHash: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  onSelectItem: (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavRouteItem
  ) => void;
}

export function MobileNavigation({
  isOpen,
  onClose,
  navItems,
  pathname,
  activeHash,
  triggerRef,
  onSelectItem,
}: MobileNavigationProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const trigger = triggerRef.current;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      const target = trigger || previouslyFocused;
      target?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={{ opacity: 0, y: -12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-background text-title flex flex-col justify-start gap-4 p-5 sm:p-8 select-none overflow-y-auto"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl border border-border bg-white/80 shadow-xs flex items-center justify-center text-title hover:bg-white active:scale-95 transition-all cursor-pointer"
              aria-label="Close menu"
            >
              <FiX className="w-5 h-5 text-title pointer-events-none" />
            </button>
            <span className="font-mona text-xs tracking-widest text-body font-medium uppercase">
              SKR
            </span>
          </div>

          <div className="flex flex-col divide-y divide-border">
            <div className="pt-2 pb-1">
              <span className="font-mona text-[11px] font-semibold tracking-wider text-body uppercase">
                MENU
              </span>
            </div>
            {navItems.map((item, idx) => {
              const isAskMe = item.href === "#ask-me";
              const targetHref = isAskMe
                ? `${pathname === "/" ? "" : pathname}#ask-me`
                : item.href;
              const isActive = isAskMe
                ? activeHash === "#ask-me"
                : activeHash !== "#ask-me" &&
                  (pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href)));
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + 0.04 * idx, duration: 0.3 }}
                >
                  <Link
                    href={targetHref}
                    onClick={(e) => {
                      onClose();
                      onSelectItem(e, item);
                    }}
                    className={`flex items-center justify-between py-3.5 text-base font-mona font-medium transition-colors ${
                      isActive
                        ? "text-primary font-semibold"
                        : "text-title hover:text-primary"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? "text-primary" : "text-body"
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-auto pt-6 border-t border-border flex flex-col gap-3">
            <span className="font-mona text-[11px] font-semibold tracking-wider text-body uppercase">
              SOCIAL
            </span>
            <SocialLinks variant="mobile" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  FiBriefcase,
  FiEdit2,
  FiFileText,
  FiFolder,
  FiHelpCircle,
  FiHome,
  FiUser,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { useDogState } from "@/context/DogStateContext";
import { getNavigationContent } from "@/lib/content";
import { ActiveVisitorAvatars } from "./ActiveVisitorAvatars";
import { MobileNavigation, type NavRouteItem } from "./MobileNavigation";

const ROUTE_ICON_MAP: Record<string, IconType> = {
  "/": FiHome,
  "/work-with-me": FiBriefcase,
  "/about": FiUser,
  "/projects": FiFolder,
  "/notes": FiEdit2,
  "/resume": FiFileText,
  "/#ask-me": FiHelpCircle,
  "#ask-me": FiHelpCircle,
};

const NAV_ITEMS: NavRouteItem[] = getNavigationContent().routes.map((r) => ({
  href: r.path === "/#ask-me" ? "#ask-me" : r.path,
  label: r.path === "/#ask-me" ? "Ask Me" : r.label,
  icon: ROUTE_ICON_MAP[r.path] || FiHome,
}));

function HeaderBone({ isDogActive }: { isDogActive: boolean }) {
  return (
    <div className="relative flex items-center justify-center w-7 h-7 overflow-visible select-none">
      <div
        className={`flex items-center justify-center cursor-pointer transition-transform duration-200 ${
          isDogActive ? "-rotate-12 scale-110" : ""
        }`}
      >
        <svg
          width="22"
          height="11"
          viewBox="0 0 16 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ shapeRendering: "crispEdges" }}
          aria-hidden="true"
        >
          <g transform="translate(0 0)">
            <rect x="2" y="0" width="2" height="1" fill="#6B4423" />
            <rect x="12" y="0" width="2" height="1" fill="#6B4423" />
            <rect x="1" y="1" width="1" height="1" fill="#6B4423" />
            <rect x="4" y="1" width="1" height="1" fill="#6B4423" />
            <rect x="11" y="1" width="1" height="1" fill="#6B4423" />
            <rect x="14" y="1" width="1" height="1" fill="#6B4423" />
            <rect x="0" y="2" width="1" height="1" fill="#6B4423" />
            <rect x="5" y="2" width="6" height="1" fill="#6B4423" />
            <rect x="15" y="2" width="1" height="1" fill="#6B4423" />
            <rect x="1" y="3" width="1" height="1" fill="#6B4423" />
            <rect x="14" y="3" width="1" height="1" fill="#6B4423" />
            <rect x="1" y="4" width="1" height="1" fill="#6B4423" />
            <rect x="14" y="4" width="1" height="1" fill="#6B4423" />
            <rect x="0" y="5" width="1" height="1" fill="#6B4423" />
            <rect x="5" y="5" width="6" height="1" fill="#6B4423" />
            <rect x="15" y="5" width="1" height="1" fill="#6B4423" />
            <rect x="1" y="6" width="1" height="1" fill="#6B4423" />
            <rect x="4" y="6" width="1" height="1" fill="#6B4423" />
            <rect x="11" y="6" width="1" height="1" fill="#6B4423" />
            <rect x="14" y="6" width="1" height="1" fill="#6B4423" />
            <rect x="2" y="7" width="2" height="1" fill="#6B4423" />
            <rect x="12" y="7" width="2" height="1" fill="#6B4423" />
          </g>
          <g transform="translate(1 1)">
            <rect x="1" y="0" width="2" height="1" fill="#FFF6E0" />
            <rect x="11" y="0" width="2" height="1" fill="#FFF6E0" />
            <rect x="0" y="1" width="4" height="1" fill="#FFF6E0" />
            <rect x="10" y="1" width="4" height="1" fill="#FFF6E0" />
            <rect x="1" y="2" width="12" height="1" fill="#FFF6E0" />
            <rect x="1" y="3" width="12" height="1" fill="#E9D3A6" />
            <rect x="0" y="4" width="2" height="1" fill="#FFF6E0" />
            <rect x="2" y="4" width="2" height="1" fill="#E9D3A6" />
            <rect x="10" y="4" width="2" height="1" fill="#E9D3A6" />
            <rect x="12" y="4" width="2" height="1" fill="#FFF6E0" />
            <rect x="1" y="5" width="2" height="1" fill="#E9D3A6" />
            <rect x="11" y="5" width="2" height="1" fill="#E9D3A6" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function HeaderSleepingDog() {
  const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    if (hearts.length === 0) return;
    const timer = setTimeout(() => {
      setHearts((prev) => prev.slice(1));
    }, 1200);
    return () => clearTimeout(timer);
  }, [hearts]);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        setHearts((prev) => [
          ...prev.slice(-3),
          { id: idRef.current++, x: (Math.random() - 0.5) * 16 },
        ]);
      }}
      className="relative flex items-center justify-center cursor-pointer select-none"
      title="Shhh... sleeping puppy!"
    >
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0, y: -4, x: h.x, scale: 0.6 }}
            animate={{ opacity: [0, 1, 1, 0], y: -24, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute left-1/2 -translate-x-1/2 top-0 pointer-events-none z-30 text-[10px] text-rose-500"
          >
            ♥
          </motion.div>
        ))}
      </AnimatePresence>
      <div className="relative" style={{ width: 44, height: 36 }}>
        <div className="absolute -top-4 left-1 pointer-events-none z-30 flex gap-0.5 font-mona font-bold text-[8px] text-amber-600/90 leading-none select-none">
          <span className="animate-pulse">z</span>
          <span className="animate-pulse">Z</span>
          <span className="animate-pulse">Z</span>
        </div>
        <svg
          width="44"
          height="36"
          viewBox="0 0 11 9"
          className="overflow-visible"
          style={{ shapeRendering: "crispEdges" }}
          aria-hidden="true"
        >
          <g>
            <rect x="9" y="3" width="1" height="2" fill="#EDAA45" />
            <rect x="9" y="2" width="1" height="1" fill="#EDAA45" />
            <rect x="9" y="1" width="2" height="1" fill="#EBD5AB" />
            <rect x="10" y="2" width="1" height="1" fill="#EBD5AB" />
          </g>
          <g>
            <rect x="3" y="6" width="6" height="1" fill="#EDAA45" />
            <rect x="3" y="7" width="6" height="1" fill="#EBD5AB" />
          </g>
          <g>
            <rect x="6" y="3" width="3" height="1" fill="#EDAA45" />
            <rect x="5" y="4" width="5" height="1" fill="#EDAA45" />
            <rect x="4" y="5" width="2" height="1" fill="#EBD5AB" />
            <rect x="6" y="5" width="4" height="1" fill="#EDAA45" />
            <rect x="4" y="6" width="2" height="1" fill="#E2C48C" />
            <rect x="6" y="6" width="4" height="1" fill="#C98426" />
          </g>
          <rect x="3" y="5" width="3" height="1" fill="#D64545" />
          <rect x="4" y="6" width="1" height="1" fill="#FFD84D" />
          <g style={{ transform: "translateY(1px)" }}>
            <rect x="1" y="0" width="5" height="1" fill="#EDAA45" />
            <rect x="0" y="1" width="1" height="1" fill="#C98426" />
            <rect x="1" y="1" width="5" height="1" fill="#EDAA45" />
            <rect x="6" y="1" width="1" height="1" fill="#C98426" />
            <rect x="0" y="2" width="1" height="1" fill="#C98426" />
            <rect x="1" y="2" width="5" height="1" fill="#EDAA45" />
            <rect x="6" y="2" width="1" height="1" fill="#C98426" />
            <rect x="0" y="3" width="1" height="1" fill="#C98426" />
            <rect x="1" y="3" width="1" height="1" fill="#EDAA45" />
            <rect x="2" y="3" width="3" height="1" fill="#EBD5AB" />
            <rect x="5" y="3" width="1" height="1" fill="#EDAA45" />
            <rect x="6" y="3" width="1" height="1" fill="#C98426" />
            <rect x="1" y="4" width="1" height="1" fill="#EDAA45" />
            <rect x="2" y="4" width="1" height="1" fill="#EBD5AB" />
            <rect x="3" y="4" width="1" height="1" fill="#2B1A0E" />
            <rect x="4" y="4" width="1" height="1" fill="#EBD5AB" />
            <rect x="5" y="4" width="1" height="1" fill="#EDAA45" />
            <rect x="2" y="5" width="3" height="1" fill="#EBD5AB" />
            <rect x="2" y="2.5" width="1.2" height="0.5" fill="#2B1A0E" opacity="0.9" />
            <rect x="4" y="2.5" width="1.2" height="0.5" fill="#2B1A0E" opacity="0.9" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function AppBar({
  transparent = false,
  className = "",
}: {
  transparent?: boolean;
  className?: string;
}) {
  const pathname = usePathname() || "/";
  const [activeHash, setActiveHash] = useState("");
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const { isDogActive, isDogDocked, setIsDogActive, setIsDogDocked } =
    useDogState();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isScrollLockedRef = useRef(false);

  const lockScrollDetection = (ms: number) => {
    isScrollLockedRef.current = true;
    if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
    scrollLockTimerRef.current = setTimeout(() => {
      isScrollLockedRef.current = false;
    }, ms);
  };

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  useEffect(() => {
    if (window.location.hash === "#ask-me") {
      setTimeout(() => {
        setActiveHash("#ask-me");
        document
          .getElementById("ask-me")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      if (isScrollLockedRef.current) return;
      const askMeEl = document.getElementById("ask-me");
      let nextHash = "";
      if (askMeEl) {
        const rect = askMeEl.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.75 && rect.bottom >= 0) {
          nextHash = "#ask-me";
        }
      }
      setActiveHash((prev) => (prev !== nextHash ? nextHash : prev));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const currentLabel = (() => {
    if (activeHash === "#ask-me") return "Ask Me";
    if (pathname.startsWith("/notes")) return "Notes";
    if (pathname.startsWith("/projects")) return "Projects";
    switch (pathname) {
      case "/about":
        return "About";
      case "/resume":
        return "Resume";
      case "/work-with-me":
        return "Work with me";
      default:
        return "Home";
    }
  })();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavRouteItem
  ) => {
    const isAskMe = item.href === "#ask-me";
    const isCurrentRoute =
      !isAskMe &&
      (pathname === item.href ||
        (item.href !== "/" && pathname.startsWith(item.href)));
    const targetHref = isAskMe
      ? `${pathname === "/" ? "" : pathname}#ask-me`
      : item.href;

    if (isAskMe) {
      e.preventDefault();
      lockScrollDetection(1200);
      setPendingHref("#ask-me");
      setActiveHash("#ask-me");
      document
        .getElementById("ask-me")
        ?.scrollIntoView({ behavior: "smooth" });
      window.history.pushState?.(null, "", targetHref);
      return;
    }

    if (isCurrentRoute) {
      e.preventDefault();
      lockScrollDetection(800);
      setPendingHref(item.href);
      setActiveHash("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState?.(null, "", pathname);
      return;
    }

    lockScrollDetection(800);
    setPendingHref(item.href);
    setActiveHash("");
  };

  const headerBg =
    transparent && !scrolled
      ? "bg-transparent border-b-transparent shadow-none"
      : "bg-background/90 backdrop-blur-md border-b border-border/40";

  return (
    <>
      <header
        className={`no-print sticky top-0 z-[60] w-full pt-4 pb-3 px-4 transition-colors duration-200 ${headerBg} ${className}`}
      >
        <div className="mx-auto max-w-[52rem] px-2 flex items-center justify-between">
          <div className="inline-flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center gap-2 bg-[#EAEFEF]/90 border border-border/60 rounded-xl px-3 py-1.5 text-xs font-mona font-medium text-title shadow-xs cursor-pointer select-none active:scale-95 transition-all"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <span className="flex flex-col gap-0.5 w-3.5 items-start pointer-events-none">
                <span className="w-full h-0.5 bg-title/80 rounded-full" />
                <span className="w-2.5 h-0.5 bg-title/80 rounded-full" />
                <span className="w-full h-0.5 bg-title/80 rounded-full" />
              </span>
              <span className="font-mona font-medium text-xs text-title tracking-wide pointer-events-none">
                {currentLabel}
              </span>
            </button>
          </div>

          <LayoutGroup id={`app-nav-${pathname}`}>
            <nav
              aria-label="Main navigation"
              className="hidden md:inline-flex items-center gap-1 bg-[#EAEFEF]/80 border border-border/60 rounded-xl p-1 text-xs font-mona font-medium text-title shadow-xs relative"
            >
              {NAV_ITEMS.map((item) => {
                const isAskMe = item.href === "#ask-me";
                const targetHref = isAskMe
                  ? `${pathname === "/" ? "" : pathname}#ask-me`
                  : item.href;
                const isActive =
                  pendingHref !== null
                    ? pendingHref === item.href
                    : isAskMe
                      ? activeHash === "#ask-me"
                      : activeHash !== "#ask-me" &&
                        (item.href === "/"
                          ? pathname === "/"
                          : pathname === item.href ||
                            pathname.startsWith(item.href));
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={targetHref}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`relative flex items-center justify-center min-h-[30px] px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer select-none font-semibold ${
                      isActive
                        ? "text-title font-semibold"
                        : "text-body hover:text-title hover:bg-white/40"
                    }`}
                    title={item.label}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavPill"
                        className="absolute inset-0 bg-white rounded-lg shadow-xs z-0 border border-black/5"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 34,
                        }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5 pointer-events-none">
                      {isActive && <span>{item.label}</span>}
                      <Icon
                        className={
                          isActive
                            ? "w-3.5 h-3.5 text-title"
                            : "w-4 h-4 text-body"
                        }
                      />
                    </span>
                  </Link>
                );
              })}

              <div className="relative hidden md:flex items-center">
                <button
                  id="header-bone-button"
                  type="button"
                  onClick={() => {
                    setIsDogActive((prev) => {
                      const next = !prev;
                      if (next) setIsDogDocked(false);
                      return next;
                    });
                  }}
                  className={`relative flex items-center justify-center min-h-[30px] px-2 py-0.5 rounded-lg text-xs transition-all duration-200 cursor-pointer select-none ${
                    isDogActive
                      ? "bg-amber-200/90 text-title font-semibold shadow-inner border border-amber-400/40 scale-[0.97]"
                      : "text-body hover:text-title hover:bg-white/60 hover:shadow-xs"
                  }`}
                  title={isDogActive ? "Put bone back" : "Take the bone!"}
                  aria-label={isDogActive ? "Put bone back" : "Take the bone!"}
                  aria-pressed={isDogActive}
                >
                  <HeaderBone isDogActive={isDogActive} />
                </button>

                <AnimatePresence>
                  {isDogDocked && !isDogActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute left-full ml-3.5 top-1/2 -translate-y-1/2 flex items-center pointer-events-auto z-20"
                    >
                      <HeaderSleepingDog />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>
          </LayoutGroup>

          <ActiveVisitorAvatars />
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={NAV_ITEMS}
        pathname={pathname}
        activeHash={activeHash}
        onSelectItem={handleNavClick}
      />
    </>
  );
}

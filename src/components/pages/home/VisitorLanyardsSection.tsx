"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiCheck, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { Button, SectionTitle } from "@/components/shared";
import { useActiveVisitors } from "@/context/ActiveVisitorsContext";
import { getHomeContent, type VisitorPassDefaultItem } from "@/lib/content";
import { COUNTRIES, getCountryName, getFlagUrl } from "@/lib/countries";
import {
  capitalizeFirstLetter,
  capitalizeWords,
  validatePassSubmission,
} from "@/lib/passValidation";
import type { LanyardCardConfig } from "./Lanyard3D";

const DynamicLanyard3D = dynamic(() => import("./Lanyard3D"), {
  ssr: false,
  loading: () => null,
});

export type VisitorPassRecord = VisitorPassDefaultItem;

const visitorPassContent = getHomeContent().visitorPass;
const DEFAULT_PASSES: VisitorPassRecord[] = visitorPassContent.defaultPasses;

const ANCHOR_SLOTS: [number, number, number][] = [
  [-2.95, 4.75, -0.2],
  [0, 4.55, 0.15],
  [2.95, 4.75, -0.2],
];
const EXIT_ANCHOR: [number, number, number] = [6.8, 4.75, -0.2];
const INITIAL_OFFSETS = [-0.1, 0, 0.1];

function StaticLanyardsFallback({
  passes,
  maxCards = 2,
}: {
  passes: VisitorPassRecord[];
  maxCards?: number;
}) {
  return (
    <div className="flex flex-row items-start justify-center gap-3 sm:gap-6 w-full max-w-[420px] sm:max-w-lg md:max-w-2xl mx-auto px-2 z-10">
      {passes.slice(0, maxCards).map((pass, idx) => {
        const fallbackImg = `/id-cards/card-front-${(idx % 5) + 1}.webp`;
        const frontSrc = pass.frontImage || fallbackImg;
        return (
          <div
            key={pass.id || idx}
            className="flex-1 max-w-[175px] xs:max-w-[195px] sm:max-w-[240px] md:max-w-[265px] flex flex-col items-center select-none pointer-events-none"
          >
            <div className="w-3.5 sm:w-4.5 h-6 sm:h-8 bg-[#18181B] relative shrink-0 shadow-xs">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.6)_0%,rgba(255,255,255,0.12)_50%,rgba(0,0,0,0.6)_100%)]" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-white/10" />
            </div>

            <div className="relative -mt-0.5 z-20 shrink-0 flex items-center justify-center">
              <svg
                viewBox="0 0 32 50"
                className="w-5 sm:w-6 h-7.5 sm:h-9 drop-shadow-md"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id={`silverBody_${idx}`}
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="25%" stopColor="#E2E8F0" />
                    <stop offset="55%" stopColor="#94A3B8" />
                    <stop offset="85%" stopColor="#CBD5E1" />
                    <stop offset="100%" stopColor="#64748B" />
                  </linearGradient>
                  <linearGradient
                    id={`silverRing_${idx}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F8FAFC" />
                    <stop offset="50%" stopColor="#CBD5E1" />
                    <stop offset="100%" stopColor="#94A3B8" />
                  </linearGradient>
                </defs>
                <rect
                  x="5"
                  y="1"
                  width="22"
                  height="6"
                  rx="3"
                  fill={`url(#silverRing_${idx})`}
                  stroke="#64748B"
                  strokeWidth="1.2"
                />
                <rect
                  x="8"
                  y="2"
                  width="16"
                  height="4"
                  rx="2"
                  fill="#FFFFFF"
                  opacity="0.6"
                />
                <rect
                  x="11"
                  y="7"
                  width="10"
                  height="8"
                  rx="2"
                  fill={`url(#silverBody_${idx})`}
                  stroke="#475569"
                  strokeWidth="1.2"
                />
                <circle cx="16" cy="11" r="1.5" fill="#FFFFFF" />
                <path
                  d="M16 15 C10 15 8 22 8 30 C8 40 13.5 47 16 47 C18.5 47 24 40 24 30 C24 25 22 23 20 23 C18.5 23 17.5 25 17.5 28 C17.5 35 15.5 39 16 39 C16.5 39 14.5 35 14.5 28 C14.5 23 15 18 16 18 Z"
                  fill={`url(#silverBody_${idx})`}
                  stroke="#475569"
                  strokeWidth="1.2"
                />
                <path
                  d="M10 24 C9.5 28 10 36 14 44"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <line
                  x1="13"
                  y1="21"
                  x2="18"
                  y2="34"
                  stroke="#E2E8F0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <line
                  x1="13"
                  y1="21"
                  x2="18"
                  y2="34"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              </svg>
            </div>

            <div className="-mt-3 relative z-10 w-full aspect-[600/880] select-none flex items-center justify-center">
              <Image
                src={frontSrc}
                alt={`${pass.firstName || "Visitor"} ${pass.lastName || ""}`}
                fill
                unoptimized
                loading="eager"
                className="object-contain pointer-events-none select-none drop-shadow-md"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function VisitorLanyardsSection({
  initialPasses,
}: {
  initialPasses?: VisitorPassRecord[];
}) {
  const [passes, setPasses] = useState<VisitorPassRecord[]>(() =>
    initialPasses && Array.isArray(initialPasses) && initialPasses.length > 0
      ? initialPasses
      : DEFAULT_PASSES
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const { visitors, visitorId } = useActiveVisitors();
  const meVisitor = visitors.find((v) => v.id === visitorId);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState("Visitor");
  const [countryCode, setCountryCode] = useState("US");
  const [countryName, setCountryName] = useState("United States");
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const [countryMenuOpen, setCountryMenuOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const countryMenuRef = useRef<HTMLDivElement>(null);

  const filteredCountries = useMemo(() => {
    if (!countrySearch.trim()) return COUNTRIES;
    const q = countrySearch.toLowerCase().trim();
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
    );
  }, [countrySearch]);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (
        countryMenuRef.current &&
        !countryMenuRef.current.contains(e.target as Node)
      ) {
        setCountryMenuOpen(false);
        setCountrySearch("");
      }
    };
    if (countryMenuOpen) document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [countryMenuOpen]);

  const [cards3D, setCards3D] = useState<LanyardCardConfig[]>(() =>
    (initialPasses && initialPasses.length > 0 ? initialPasses : DEFAULT_PASSES)
      .slice(0, 3)
      .map((p, idx) => {
        const fallback = `/id-cards/card-front-${(idx % 5) + 1}.webp`;
        return {
          id: p.id,
          frontImage: p.frontImage || fallback,
          backImage: p.backImage || fallback,
          anchorPosition: ANCHOR_SLOTS[idx] || [0, 4.55, 0],
          initialOffset: INITIAL_OFFSETS[idx] || 0,
          spawnFromLeft: false,
        };
      })
  );

  const countryUserEditedRef = useRef(false);
  useEffect(() => {
    if (countryUserEditedRef.current) return;
    const t = setTimeout(() => {
      if (meVisitor?.countryCode) {
        const cc = meVisitor.countryCode.toUpperCase();
        setCountryCode(cc);
        setCountryName(getCountryName(cc));
      } else {
        try {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
          let cc = "US";
          if (
            tz.includes("Calcutta") ||
            tz.includes("Kolkata") ||
            tz.includes("India")
          )
            cc = "IN";
          else if (tz.includes("London")) cc = "GB";
          else if (tz.includes("Berlin")) cc = "DE";
          else if (tz.includes("Tokyo")) cc = "JP";
          else if (tz.includes("Paris")) cc = "FR";
          else if (tz.includes("Toronto") || tz.includes("Vancouver"))
            cc = "CA";
          else if (tz.includes("Sydney") || tz.includes("Melbourne"))
            cc = "AU";
          else if (tz.includes("Sao_Paulo") || tz.includes("Brazil")) cc = "BR";
          setCountryCode(cc);
          setCountryName(getCountryName(cc));
        } catch {
          // Ignore Intl errors
        }
      }
    }, 0);
    return () => clearTimeout(t);
  }, [meVisitor]);

  useEffect(() => {
    if (passes.length === 0) return;

    const timer = setTimeout(() => {
      setCards3D((prev) => {
        if (prev.length === 0) {
          return passes.slice(0, 3).map((p, idx) => ({
            id: p.id,
            frontImage:
              p.frontImage ||
              `/id-cards/card-front-${(idx % 5) + 1}.webp`,
            backImage:
              p.backImage ||
              `/id-cards/card-front-${(idx % 5) + 1}.webp`,
            anchorPosition: ANCHOR_SLOTS[idx] || [0, 4.55, 0],
            initialOffset: INITIAL_OFFSETS[idx] || 0,
            spawnFromLeft: false,
          }));
        }

        const newPasses = passes.filter(
          (p) => !prev.some((existing) => existing.id === p.id)
        );
        let nextList = prev;

        if (newPasses.length === 1 && passes[0].id === newPasses[0].id) {
          const minted = passes[0];
          const updated: LanyardCardConfig[] = [
            {
              id: minted.id,
              frontImage: minted.frontImage || "/id-cards/card-front-1.webp",
              backImage: minted.backImage || "/id-cards/card-front-1.webp",
              anchorPosition: ANCHOR_SLOTS[0],
              initialOffset: INITIAL_OFFSETS[0],
              spawnFromLeft: true,
            },
          ];
          prev.forEach((existing) => {
            if (existing.id === minted.id) return;
            const ax = existing.anchorPosition ? existing.anchorPosition[0] : 0;
            if (Math.abs(ax - ANCHOR_SLOTS[0][0]) < 0.2) {
              updated.push({
                ...existing,
                anchorPosition: ANCHOR_SLOTS[1],
                initialOffset: INITIAL_OFFSETS[1],
                spawnFromLeft: false,
              });
            } else if (Math.abs(ax - ANCHOR_SLOTS[1][0]) < 0.2) {
              updated.push({
                ...existing,
                anchorPosition: ANCHOR_SLOTS[2],
                initialOffset: INITIAL_OFFSETS[2],
                spawnFromLeft: false,
              });
            } else if (Math.abs(ax - ANCHOR_SLOTS[2][0]) < 0.2) {
              updated.push({
                ...existing,
                anchorPosition: EXIT_ANCHOR,
                initialOffset: 0.1,
                spawnFromLeft: false,
              });
            }
          });
          nextList = updated;
        } else if (newPasses.length > 1) {
          nextList = passes.slice(0, 3).map((p, idx) => {
            const fallback = `/id-cards/card-front-${(idx % 5) + 1}.webp`;
            return {
              id: p.id,
              frontImage: p.frontImage || fallback,
              backImage: p.backImage || fallback,
              anchorPosition: ANCHOR_SLOTS[idx] || [0, 4.55, 0],
              initialOffset: INITIAL_OFFSETS[idx] || 0,
              spawnFromLeft: false,
            };
          });
        }

        return nextList.map((card, idx) => {
          const rec = passes.find((p) => p.id === card.id);
          const fallback = `/id-cards/card-front-${(idx % 5) + 1}.webp`;
          const frontImage = rec?.frontImage || fallback;
          const backImage = rec?.backImage || fallback;
          if (frontImage !== card.frontImage || backImage !== card.backImage) {
            return { ...card, frontImage, backImage };
          }
          return card;
        });
      });
    }, 0);

    const exitCleanup = setTimeout(() => {
      setCards3D((prev) =>
        prev.filter((c) => c.anchorPosition !== EXIT_ANCHOR)
      );
    }, 2800);

    return () => {
      clearTimeout(timer);
      clearTimeout(exitCleanup);
    };
  }, [passes]);

  const sectionRef = useRef<HTMLElement>(null);
  const isInViewRef = useRef(false);

  useEffect(() => {
    let active = true;
    const STORAGE_KEY = "portfolio_visitor_passes_v1";

    const loadLocalPasses = () => {
      if (!active) return;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as VisitorPassRecord[];
          if (Array.isArray(saved) && saved.length > 0) {
            setPasses([...saved, ...DEFAULT_PASSES].slice(0, 3));
          }
        }
      } catch {
        // Ignore storage read errors
      }
    };

    const timer = setTimeout(loadLocalPasses, 0);

    let obs: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && sectionRef.current) {
      obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            isInViewRef.current = entry.isIntersecting;
            if (entry.isIntersecting) {
              setIsSceneReady(true);
            }
          }
        },
        { rootMargin: "350px" }
      );
      obs.observe(sectionRef.current);
    } else {
      isInViewRef.current = true;
      const t = setTimeout(() => setIsSceneReady(true), 0);
      return () => clearTimeout(t);
    }

    let bc: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      try {
        bc = new BroadcastChannel("portfolio_visitor_passes");
        bc.onmessage = (ev) => {
          if (ev.data?.type === "PASS_MINTED") loadLocalPasses();
        };
      } catch {
        // Ignore BroadcastChannel errors
      }
    }

    return () => {
      active = false;
      clearTimeout(timer);
      obs?.disconnect();
      bc?.close();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validatePassSubmission({
      firstName,
      lastName: lastName.trim() || undefined,
      role: role.trim() || "Visitor",
      comment: comment.trim() || "Adds up to clean craft!",
    });
    if (!check.valid) {
      setFormError(check.error || "Please fill in valid details.");
      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    try {
      const cardIdx = passes.length % 5;
      const cardImg = `/id-cards/card-front-${cardIdx + 1}.webp`;
      const newPass: VisitorPassRecord = {
        id: `pass-${Date.now().toString(36)}`,
        badgeNumber: `#PASS-${Math.floor(300 + (Date.now() % 690))}`,
        firstName: capitalizeWords(firstName.trim()),
        lastName: lastName.trim() ? capitalizeWords(lastName.trim()) : undefined,
        role: capitalizeWords(role.trim() || "Visitor"),
        country: countryName,
        countryCode,
        comment: capitalizeFirstLetter(
          comment.trim() || "Adds up to clean craft!"
        ),
        frontImage: cardImg,
        backImage: cardImg,
        createdAt: Date.now(),
      };

      const STORAGE_KEY = "portfolio_visitor_passes_v1";
      try {
        const prevRaw = localStorage.getItem(STORAGE_KEY);
        const prevSaved = prevRaw
          ? (JSON.parse(prevRaw) as VisitorPassRecord[])
          : [];
        const nextSaved = [newPass, ...(Array.isArray(prevSaved) ? prevSaved : [])].slice(
          0,
          12
        );
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSaved));
      } catch {
        // Ignore storage quota errors
      }

      setPasses((prev) => [newPass, ...prev.filter((p) => p.id !== newPass.id)].slice(0, 3));
      setIsSuccess(true);

      if ("BroadcastChannel" in window) {
        try {
          const bc = new BroadcastChannel("portfolio_visitor_passes");
          bc.postMessage({ type: "PASS_MINTED", passId: newPass.id });
          bc.close();
        } catch {
          // Ignore BroadcastChannel errors
        }
      }

      setTimeout(() => {
        setIsDrawerOpen(false);
        setFirstName("");
        setLastName("");
        setRole("Visitor");
        setComment("");
        setIsSuccess(false);
      }, 1400);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderDrawer = () => (
    <motion.div
      initial={false}
      animate={{ y: isDrawerOpen ? 0 : "calc(100% - 44px)" }}
      whileHover={isDrawerOpen ? undefined : { y: "calc(100% - 118px)" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => {
        if (!isDrawerOpen) setIsDrawerOpen(true);
      }}
      className={`absolute bottom-0 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-1.5rem)] max-w-sm sm:max-w-md bg-background/95 backdrop-blur-md border-t border-x border-border rounded-t-xl shadow-2xl ${
        isDrawerOpen ? "overflow-visible" : "overflow-hidden cursor-pointer"
      }`}
    >
      <div
        onClick={(e) => {
          if (isDrawerOpen) {
            e.stopPropagation();
            setIsDrawerOpen(false);
          }
        }}
        className="w-full h-11 px-4 flex items-center justify-between cursor-pointer select-none bg-tinted/40 hover:bg-tinted/70 transition-colors border-b border-border/60 group"
      >
        <span className="font-mona text-xs sm:text-sm font-semibold text-title tracking-tight">
          Claim Your Visitor Pass
        </span>
        <div className="flex items-center text-body group-hover:text-title transition-colors">
          {isDrawerOpen ? (
            <FiChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          ) : (
            <FiChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
          )}
        </div>
      </div>

      <div
        className={`p-4 sm:p-5 ${
          isDrawerOpen
            ? "pointer-events-auto"
            : "pointer-events-none select-none"
        }`}
      >
        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-5 flex flex-col items-center justify-center text-center gap-2"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
              <FiCheck className="w-5 h-5" />
            </div>
            <h4 className="font-mona font-semibold text-sm text-title">
              Pass Minted!
            </h4>
            <p className="font-archivo text-xs text-body">
              Your custom ID badge is now live on your local 3D lanyard preview.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 font-mona text-left">
            {formError && (
              <div className="p-2 text-xs bg-red-500/10 border border-red-500/30 text-red-500 rounded-md font-medium">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-[11px] font-medium text-title">
                    First Name
                  </label>
                  <span className="text-[10px] text-body opacity-60">
                    {firstName.length}/15
                  </span>
                </div>
                <input
                  type="text"
                  maxLength={15}
                  required
                  placeholder="Akash"
                  tabIndex={isDrawerOpen ? 0 : -1}
                  value={firstName}
                  onChange={(e) => {
                    setFormError(null);
                    setFirstName(
                      capitalizeWords(
                        e.target.value.replace(/[^\p{L}\p{M}' -]/gu, "")
                      )
                    );
                  }}
                  className="w-full px-2.5 py-1.5 text-xs sm:text-sm bg-tinted border border-border rounded-md text-title focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-[11px] font-medium text-title">
                    Last Name{" "}
                    <span className="text-body font-normal text-[10px]">
                      (Optional)
                    </span>
                  </label>
                  <span className="text-[10px] text-body opacity-60">
                    {lastName.length}/15
                  </span>
                </div>
                <input
                  type="text"
                  maxLength={15}
                  placeholder="Singh"
                  tabIndex={isDrawerOpen ? 0 : -1}
                  value={lastName}
                  onChange={(e) => {
                    setFormError(null);
                    setLastName(
                      capitalizeWords(
                        e.target.value.replace(/[^\p{L}\p{M}' -]/gu, "")
                      )
                    );
                  }}
                  className="w-full px-2.5 py-1.5 text-xs sm:text-sm bg-tinted border border-border rounded-md text-title focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-[11px] font-medium text-title">
                    Role
                  </label>
                  <span className="text-[10px] text-body opacity-60">
                    {role.length}/25
                  </span>
                </div>
                <input
                  type="text"
                  maxLength={25}
                  placeholder="Visitor"
                  tabIndex={isDrawerOpen ? 0 : -1}
                  value={role}
                  onChange={(e) => {
                    setFormError(null);
                    setRole(capitalizeWords(e.target.value));
                  }}
                  className="w-full px-2.5 py-1.5 text-xs sm:text-sm bg-tinted border border-border rounded-md text-title focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-title mb-1">
                  Country
                </label>
                <div ref={countryMenuRef} className="relative">
                  <button
                    type="button"
                    tabIndex={isDrawerOpen ? 0 : -1}
                    onClick={() => setCountryMenuOpen((prev) => !prev)}
                    className={`w-full h-[34px] px-2.5 py-1.5 flex items-center justify-between gap-2 bg-tinted border rounded-md text-title text-xs sm:text-sm focus:outline-none transition-colors cursor-pointer ${
                      countryMenuOpen ? "border-primary" : "border-border"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0 truncate">
                      <Image
                        src={getFlagUrl(countryCode, 80)}
                        alt=""
                        width={20}
                        height={14}
                        unoptimized
                        className="w-5 h-3.5 rounded-[2px] object-cover shrink-0 shadow-2xs border border-border/50"
                      />
                      <span className="truncate">{countryName}</span>
                    </span>
                    <FiChevronDown
                      className={`w-3.5 h-3.5 text-body shrink-0 transition-transform ${
                        countryMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {countryMenuOpen && (
                    <div className="absolute left-0 right-0 bottom-full mb-1.5 z-50 bg-background border border-border rounded-xl shadow-2xl overflow-hidden flex flex-col">
                      <div className="p-2 border-b border-border/60 bg-tinted/40">
                        <input
                          type="text"
                          value={countrySearch}
                          onChange={(e) => setCountrySearch(e.target.value)}
                          placeholder="Search country..."
                          className="w-full px-2.5 py-1.5 text-xs bg-background border border-border rounded-lg text-title focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div className="max-h-48 overflow-y-auto p-1 space-y-0.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-body/30">
                        {filteredCountries.map((c) => {
                          const isSelected = countryCode === c.code;
                          return (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => {
                                countryUserEditedRef.current = true;
                                setCountryCode(c.code);
                                setCountryName(c.name);
                                setCountryMenuOpen(false);
                                setCountrySearch("");
                              }}
                              className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 text-xs text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-primary/10 text-primary font-semibold"
                                  : "text-title hover:bg-tinted/80"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0 truncate">
                                <Image
                                  src={getFlagUrl(c.code, 80)}
                                  alt=""
                                  width={20}
                                  height={14}
                                  unoptimized
                                  className="w-5 h-3.5 rounded-[2px] object-cover shrink-0 shadow-2xs border border-border/50"
                                />
                                <span className="truncate">{c.name}</span>
                              </div>
                              {isSelected && (
                                <FiCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                              )}
                            </button>
                          );
                        })}
                        {filteredCountries.length === 0 && (
                          <div className="py-6 text-center text-xs text-body opacity-60 font-medium">
                            No country matches &ldquo;{countrySearch}&rdquo;
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[11px] font-medium text-title">
                  Adds up
                </label>
                <span className="text-[10px] text-body opacity-60">
                  {comment.length}/70
                </span>
              </div>
              <textarea
                rows={4}
                maxLength={70}
                placeholder="Your message"
                tabIndex={isDrawerOpen ? 0 : -1}
                value={comment}
                onChange={(e) => {
                  setFormError(null);
                  setComment(capitalizeFirstLetter(e.target.value));
                }}
                className="w-full px-2.5 py-1.5 text-xs sm:text-sm bg-tinted border border-border rounded-md text-title focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>

            <div className="pt-1">
              <Button
                variant="primary"
                type="submit"
                tabIndex={isDrawerOpen ? 0 : -1}
                className="w-full !rounded-md py-2 text-xs sm:text-sm font-medium"
                disabled={isSubmitting || !firstName.trim()}
              >
                {isSubmitting ? "Print..." : "Claim visitor pass"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </motion.div>
  );

  return (
    <section
      id="visitor-pass"
      ref={sectionRef}
      className="portfolio-section w-full"
    >
      <SectionTitle
        title={visitorPassContent.title}
        subtitle={visitorPassContent.subtitle}
      />

      <div className="block lg:hidden mt-6 w-full relative px-0 py-0 select-none">
        <div className="skh-lines w-full">
          <div className="relative w-full bg-noise border-y border-[var(--border)] overflow-hidden h-[395px] xs:h-[420px] sm:h-[455px] md:h-[485px] flex items-start justify-center pt-0">
            <span className="absolute top-2 left-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
              +
            </span>
            <span className="absolute top-2 right-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
              +
            </span>
            <span className="absolute bottom-2 left-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
              +
            </span>
            <span className="absolute bottom-2 right-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
              +
            </span>
            <StaticLanyardsFallback passes={passes} maxCards={2} />
            {renderDrawer()}
          </div>
        </div>
      </div>

      <div className="hidden lg:block mt-6 w-full relative px-0 py-0 select-none">
        <div className="skh-lines w-full">
          <div className="relative w-full bg-noise border-y border-[var(--border)] overflow-hidden h-[450px] sm:h-[490px] md:h-[530px] flex items-center justify-center">
            <span className="absolute top-2 left-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
              +
            </span>
            <span className="absolute top-2 right-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
              +
            </span>
            <span className="absolute bottom-2 left-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
              +
            </span>
            <span className="absolute bottom-2 right-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
              +
            </span>
            <div className="w-full h-full relative z-10 flex items-start justify-center">
              {isSceneReady ? (
                <DynamicLanyard3D
                  cards={cards3D}
                  position={[0, -0.65, 14.8]}
                  fov={23}
                  gravity={[0, -36, 0]}
                  fallback={<StaticLanyardsFallback passes={passes} maxCards={3} />}
                />
              ) : (
                <StaticLanyardsFallback passes={passes} maxCards={3} />
              )}
            </div>
            {renderDrawer()}
          </div>
          <p className="text-center text-xs md:text-sm text-[var(--foreground-40)] font-archivo select-none py-2">
            Grab, swing, or scroll to interact with visitor passes ✨
          </p>
        </div>
      </div>
    </section>
  );
}

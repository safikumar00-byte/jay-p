"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FiMessageCircle,
  FiRotateCcw,
  FiSend,
  FiX,
} from "react-icons/fi";
import { useAskChat } from "@/context/AskChatContext";
import { getFooterContent } from "@/lib/content";
import { TypewriterResponse } from "./AskMe";

const askMeContent = getFooterContent().askMe;

export function FloatingAskChat() {
  const {
    messages,
    statusNotice,
    isAsking,
    errorMsg,
    submitQuestion,
    resetConversation,
  } = useAskChat();
  const [isOpen, setIsOpen] = useState(false);
  const [isNearAskMe, setIsNearAskMe] = useState(false);
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const askMeSection = document.getElementById("ask-me");
    if (!askMeSection || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsNearAskMe(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(askMeSection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(
      () => closeButtonRef.current?.focus(),
      reduceMotion ? 0 : 30
    );

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      (openerRef.current || previouslyFocused)?.focus();
    };
  }, [isOpen, reduceMotion]);

  useEffect(() => {
    const region = scrollRef.current;
    if (!region) return;
    region.scrollTo({
      top: region.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, isAsking, reduceMotion]);

  const handleSubmit = async (submittedText: string) => {
    const clean = submittedText.trim();
    if (!clean || isAsking) return;
    setQuery("");
    await submitQuestion(clean);
  };

  const handleReset = () => {
    setQuery("");
    resetConversation();
  };

  const openDrawer = () => {
    openerRef.current =
      (document.activeElement as HTMLElement | null) || triggerRef.current;
    setIsOpen(true);
  };

  return (
    <>
      <AnimatePresence>
        {!isNearAskMe && !isOpen && (
          <motion.button
            ref={triggerRef}
            type="button"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88, y: 8 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={openDrawer}
            className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 sm:right-6 z-[80] h-12 w-12 rounded-full border border-primary/20 bg-gradient-to-b from-primary to-primary-end text-white shadow-[0_8px_24px_rgba(15,23,42,0.25)] flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            aria-label="Open Ask Me chat"
            aria-expanded={isOpen}
            aria-controls="floating-ask-chat"
          >
            <FiMessageCircle className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-stretch justify-end sm:p-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            <div
              className="absolute inset-0 hidden sm:block bg-slate-950/15 backdrop-blur-[1px]"
              aria-hidden="true"
              onMouseDown={() => setIsOpen(false)}
            />
            <motion.div
              id="floating-ask-chat"
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="floating-ask-chat-title"
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative ml-auto flex h-[100dvh] w-full max-w-full flex-col overflow-hidden border-border bg-background shadow-2xl sm:h-[calc(100dvh-1.5rem)] sm:w-[440px] sm:max-w-[calc(100vw-1.5rem)] sm:rounded-xl sm:border"
            >
              <div className="flex min-h-14 items-center justify-between gap-3 border-b border-border px-4 py-3 pt-[calc(.75rem+env(safe-area-inset-top))] sm:pt-3">
                <div className="min-w-0">
                  <p className="font-mona text-[10px] font-semibold uppercase tracking-[0.16em] text-body">
                    Portfolio assistant
                  </p>
                  <h2
                    id="floating-ask-chat-title"
                    className="truncate font-mona text-base font-semibold text-title"
                  >
                    Ask me
                  </h2>
                </div>
                <div className="flex items-center gap-1">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-body transition-colors hover:border-border hover:bg-tinted hover:text-title cursor-pointer"
                      aria-label="Reset conversation"
                      title="Reset conversation"
                    >
                      <FiRotateCcw className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-tinted/60 text-title transition-colors hover:bg-tinted cursor-pointer"
                    aria-label="Close Ask Me chat"
                  >
                    <FiX className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                ref={scrollRef}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4"
                aria-live="polite"
              >
                {messages.length === 0 && (
                  <div className="mb-4 rounded-xl border border-border bg-tinted/50 px-4 py-4">
                    <p className="font-mona text-sm font-medium text-title">
                      What would you like to know?
                    </p>
                    <p className="mt-1 font-archivo text-xs leading-relaxed text-body">
                      Ask about Sunil&apos;s design, development, projects, or portfolio.
                    </p>
                  </div>
                )}

                {messages.length === 0 && statusNotice && statusNotice !== "Thinking..." && (
                  <div className="mb-4 rounded-xl rounded-bl-sm border border-border bg-tinted px-3.5 py-2.5 font-archivo text-xs leading-relaxed text-title sm:text-sm">
                    <TypewriterResponse
                      key={statusNotice}
                      response={statusNotice}
                    />
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  {messages.map((message, index) => (
                    <div
                      key={`${message.role}-${index}-${message.content.slice(0, 12)}`}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-xl px-3.5 py-2.5 font-archivo text-xs leading-relaxed sm:text-sm ${
                          message.role === "user"
                            ? "rounded-br-sm bg-slate-800 text-white"
                            : "rounded-bl-sm border border-border bg-tinted text-title"
                        }`}
                      >
                        {message.role === "assistant" ? (
                          <TypewriterResponse
                            key={`${index}-${message.content}`}
                            response={message.content}
                          />
                        ) : (
                          message.content
                        )}
                      </div>
                    </div>
                  ))}

                  {isAsking && (
                    <div className="flex justify-start">
                      <div className="rounded-xl rounded-bl-sm border border-border bg-tinted px-3.5 py-2.5 text-xs text-body">
                        Thinking
                        <span className="ml-1 inline-flex gap-0.5" aria-hidden="true">
                          <span className="animate-pulse">.</span>
                          <span className="animate-pulse">.</span>
                          <span className="animate-pulse">.</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {messages.length === 0 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {askMeContent.presetChips.slice(0, 5).map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => handleSubmit(chip)}
                        disabled={isAsking}
                        className="shrink-0 rounded-full border border-slate-200/80 bg-[#F0F4FA] px-3.5 py-1.5 font-archivo text-[11px] font-medium text-slate-700 transition-all hover:bg-slate-200 active:scale-95 disabled:opacity-50 cursor-pointer"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}

                {errorMsg && (
                  <p className="mt-3 text-xs font-medium text-red-500">
                    {errorMsg}
                  </p>
                )}
              </div>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  handleSubmit(query);
                }}
                className="border-t border-border bg-background px-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] pt-3 sm:px-4"
              >
                <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-tinted p-2 transition-all focus-within:ring-1 focus-within:ring-title-by">
                  <label htmlFor="floating-ask-query-input" className="sr-only">
                    Ask a question
                  </label>
                  <input
                    id="floating-ask-query-input"
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={askMeContent.inputPlaceholder}
                    className="min-w-0 flex-1 border-none bg-transparent px-1 font-archivo text-sm text-title outline-none placeholder-slate-400"
                  />
                  <button
                    type="submit"
                    disabled={!query.trim() || isAsking}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 text-white shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.35),0_2px_4px_rgba(0,0,0,0.22)] transition-all hover:from-slate-600 hover:to-slate-900 active:translate-y-0.5 disabled:cursor-not-allowed disabled:border-slate-200/90 disabled:bg-gradient-to-b disabled:from-slate-100 disabled:to-slate-200/80 disabled:text-slate-400 disabled:opacity-60 cursor-pointer"
                    aria-label="Send query"
                  >
                    <FiSend className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

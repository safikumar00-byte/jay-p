"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FiAlertCircle,
  FiMic,
  FiMicOff,
  FiPlus,
  FiRotateCcw,
  FiSend,
  FiX,
} from "react-icons/fi";
import { getFooterContent, getSiteConfig } from "@/lib/content";
import { buildPortfolioFaqReply } from "@/lib/faqReplies";
import { Button } from "./Button";

const askMeContent = getFooterContent().askMe;
const siteConfig = getSiteConfig();
const PRESET_CHIPS = askMeContent.presetChips;

interface ResponseSegment {
  text: string;
  href?: string;
}

function parseResponseSegments(response: string): ResponseSegment[] {
  const segments: ResponseSegment[] = [];
  const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkPattern.exec(response)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: response.slice(lastIndex, match.index) });
    }
    const href = match[2];
    const isSafeHref =
      (href.startsWith("/") && !href.startsWith("//")) ||
      /^https:\/\//i.test(href);
    segments.push({ text: match[1], href: isSafeHref ? href : undefined });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < response.length) {
    segments.push({ text: response.slice(lastIndex) });
  }

  return segments;
}

function TypewriterResponse({ response }: { response: string }) {
  const segments = parseResponseSegments(response);
  const totalLength = segments.reduce(
    (length, segment) => length + segment.text.length,
    0
  );
  const reduceMotion = useReducedMotion();
  const [visibleLength, setVisibleLength] = useState(1);

  useEffect(() => {
    if (reduceMotion || visibleLength >= totalLength) return;

    const timer = window.setTimeout(() => {
      setVisibleLength((current) => Math.min(current + 2, totalLength));
    }, 14);

    return () => window.clearTimeout(timer);
  }, [reduceMotion, totalLength, visibleLength]);

  return (
    <span className="inline">
      {segments.map((segment, segmentIndex) => {
        const segmentOffset = segments
          .slice(0, segmentIndex)
          .reduce((length, item) => length + item.text.length, 0);
        const visibleLengthForSegment = Math.max(
          0,
          (reduceMotion ? totalLength : visibleLength) - segmentOffset
        );
        const visibleText = segment.text.slice(0, visibleLengthForSegment);

        if (!visibleText) return null;

        if (!segment.href) {
          return <React.Fragment key={segmentIndex}>{visibleText}</React.Fragment>;
        }

        const isExternal = /^https?:\/\//i.test(segment.href);

        return isExternal ? (
          <a
            key={segmentIndex}
            href={segment.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline underline-offset-2"
          >
            {visibleText}
          </a>
        ) : (
          <Link
            key={segmentIndex}
            href={segment.href}
            className="text-primary hover:underline underline-offset-2"
          >
            {visibleText}
          </Link>
        );
      })}
      {!reduceMotion && visibleLength < totalLength && (
        <span aria-hidden="true" className="ml-0.5 inline-block h-[1em] w-px animate-pulse bg-primary align-middle" />
      )}
    </span>
  );
}

function TypewriterTopics({ topics }: { topics: string[] }) {
  const [topicIndex, setTopicIndex] = useState(0);
  const [visibleText, setVisibleText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReduceMotion(mediaQuery.matches);

    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);
    return () => mediaQuery.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const topic = topics[topicIndex];
    const delay = isDeleting
      ? 26
      : visibleText.length === topic.length
        ? 1500
        : 48;

    const timer = window.setTimeout(() => {
      if (!isDeleting && visibleText.length < topic.length) {
        setVisibleText(topic.slice(0, visibleText.length + 1));
        return;
      }

      if (!isDeleting) {
        setIsDeleting(true);
        return;
      }

      if (visibleText.length > 0) {
        setVisibleText(topic.slice(0, visibleText.length - 1));
        return;
      }

      setIsDeleting(false);
      setTopicIndex((current) => (current + 1) % topics.length);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isDeleting, reduceMotion, topicIndex, topics, visibleText]);

  const displayedText = reduceMotion ? topics[topicIndex] : visibleText;

  return (
    <span className="inline-flex items-baseline text-primary">
      <span aria-hidden="true">{displayedText}</span>
      <span
        aria-hidden="true"
        className={`ml-1 h-[1em] w-px self-center bg-primary ${
          reduceMotion ? "" : "animate-pulse"
        }`}
      />
    </span>
  );
}

interface AttachedImage {
  name: string;
  size: string;
  dataUrl: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface ConversationItem {
  role: "user" | "assistant";
  content: string;
}

/**
 * AskMe UI Component.
 * Reproduces the original prompt layout, image attachment validator (<= 5 MB),
 * Web Speech voice input control, suggestion chips, and email hint states
 * with server-side Cloudflare Workers AI and static FAQ fallback.
 */
export function AskMe() {
  const [query, setQuery] = useState("");
  const [attachedImage, setAttachedImage] = useState<AttachedImage | null>(
    null
  );
  const [isListening, setIsListening] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [isEmailMode, setIsEmailMode] = useState(false);
  const [isAsking, setIsAsking] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const prefixBeforeVoiceRef = useRef("");
  const activeRequestRef = useRef<AbortController | null>(null);
  const conversationRef = useRef<ConversationItem[]>([]);

  const handleReset = () => {
    setQuery("");
    setAttachedImage(null);
    setErrorMsg(null);
    setStatusNotice(null);
    setIsEmailMode(false);
    setIsAsking(false);
    activeRequestRef.current?.abort();
    activeRequestRef.current = null;
    conversationRef.current = [];
  };

  const handleSubmitQuery = async (submittedText: string) => {
    const clean = submittedText.trim();
    if (!clean && !attachedImage) return;

    setErrorMsg(null);
    const pendingImage = attachedImage;
    setAttachedImage(null);

    const looksLikeEmailOnly = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
    if (isEmailMode && looksLikeEmailOnly) {
      setStatusNotice(
        `Automated email service is disabled in this frontend build — please email ${siteConfig.contactEmail} directly from ${clean} or use the link below.`
      );
      setQuery("");
      setIsEmailMode(false);
      return;
    }

    if (pendingImage) {
      setStatusNotice(buildPortfolioFaqReply(clean, true));
      setQuery("");
      return;
    }

    activeRequestRef.current?.abort();
    const controller = new AbortController();
    activeRequestRef.current = controller;
    setIsAsking(true);
    setStatusNotice("Thinking...");
    setQuery("");

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: clean,
          history: conversationRef.current,
        }),
        signal: controller.signal,
      });
      const data = (await response.json()) as {
        response?: unknown;
        error?: unknown;
      };

      if (!response.ok || typeof data.response !== "string") {
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : "The AI assistant is temporarily unavailable."
        );
      }

      setStatusNotice(data.response);
      const nextConversation: ConversationItem[] = [
        ...conversationRef.current,
        { role: "user", content: clean },
        { role: "assistant", content: data.response },
      ];
      conversationRef.current = nextConversation.slice(-6);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;

      setStatusNotice(buildPortfolioFaqReply(clean));
      setErrorMsg(
        "AI service is temporarily unavailable. Showing the verified portfolio answer."
      );
    } finally {
      if (activeRequestRef.current === controller) {
        activeRequestRef.current = null;
        setIsAsking(false);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg(
        `Image "${file.name}" exceeds the 5 MB limit (${(
          file.size /
          1024 /
          1024
        ).toFixed(1)} MB).`
      );
      return;
    }
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please select a valid image file (PNG, JPG, WebP, GIF).");
      return;
    }

    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = () => {
      const sizeLabel =
        file.size > 1024 * 1024
          ? `${(file.size / 1048576).toFixed(1)} MB`
          : `${Math.round(file.size / 1024)} KB`;
      setAttachedImage({
        name: file.name,
        size: sizeLabel,
        dataUrl: String(reader.result || ""),
      });
    };
    reader.readAsDataURL(file);
  };

  const toggleVoice = () => {
    setErrorMsg(null);
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setErrorMsg(
        "Speech recognition is not supported in this browser. Please type your query!"
      );
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore stop errors
      }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";
      prefixBeforeVoiceRef.current = query;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        const prefix = prefixBeforeVoiceRef.current
          ? `${prefixBeforeVoiceRef.current.trim()} `
          : "";
        setQuery(`${prefix}${transcript}`.trim());
      };
      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === "network") {
          setErrorMsg(
            "Network error connecting to voice service. Please type your input!"
          );
        } else if (event.error === "not-allowed") {
          setErrorMsg("Microphone permission denied.");
        } else if (event.error === "no-speech") {
          setErrorMsg("No speech detected.");
        } else {
          setErrorMsg(`Voice error: ${event.error}`);
        }
      };
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } catch {
      setIsListening(false);
      setErrorMsg("Unable to start microphone.");
    }
  };

  const hasContent = query.trim().length > 0 || attachedImage !== null;

  return (
    <div className="w-full flex flex-col items-center justify-center py-10 sm:py-14 px-4 sm:px-6 relative font-archivo overflow-hidden">
      <div
        className="absolute inset-x-0 top-0 h-[340px] sm:h-[420px] pointer-events-none z-0 overflow-hidden select-none opacity-20"
        aria-hidden="true"
      >
        <Image
          src={askMeContent.backgroundImage}
          alt="ask-me-bg"
          fill
          sizes="100vw"
          className="object-cover object-top pointer-events-none select-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, transparent 65%, var(--background) 100%)",
          }}
        />
      </div>

      <h2 className="font-archivo font-medium text-base sm:text-lg md:text-xl text-title tracking-tight text-center max-w-xl sm:max-w-2xl mb-4 sm:mb-5 min-h-[32px] sm:min-h-[48px] flex items-center justify-center relative z-10">
        {statusNotice ? (
          <span className="inline-block text-center max-w-xl sm:max-w-2xl leading-snug font-archivo">
            <TypewriterResponse key={statusNotice} response={statusNotice} />
          </span>
        ) : (
          <span className="inline-block text-center max-w-xl sm:max-w-2xl leading-snug font-archivo">
            <span className="sr-only">{askMeContent.heading} </span>
            <span aria-hidden="true">{askMeContent.heading} </span>
            <TypewriterTopics topics={askMeContent.designTopics} />
          </span>
        )}
      </h2>

      <label htmlFor="ask-me-image-upload" className="sr-only">
        Attach image (optional)
      </label>
      <input
        id="ask-me-image-upload"
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
        aria-label="Attach image up to 5MB"
        className="hidden"
        tabIndex={-1}
        onChange={handleFileChange}
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmitQuery(query);
        }}
        className={`w-full max-w-2xl bg-tinted border rounded-xl p-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2 transition-all relative z-10 ${
          errorMsg
            ? "border-red-400/80 ring-1 ring-red-400/20"
            : "border-slate-200/80 focus-within:ring-1 focus-within:ring-title-by"
        }`}
      >
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="p-2 text-slate-500 hover:text-slate-800 disabled:opacity-40 transition-colors flex items-center justify-center rounded-lg hover:bg-slate-200/50 cursor-pointer shrink-0"
          title="Attach image (up to 5 MB)"
          aria-label="Attach image"
        >
          <FiPlus className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {attachedImage && (
          <div className="flex items-center gap-1.5 bg-white/95 border border-slate-300/80 rounded-lg pl-1.5 pr-2 py-1 shadow-2xs shrink-0 max-w-[150px] sm:max-w-[210px]">
            <Image
              src={attachedImage.dataUrl}
              alt={attachedImage.name}
              width={24}
              height={24}
              unoptimized
              className="w-5 h-5 sm:w-6 sm:h-6 rounded object-cover border border-slate-200 shrink-0"
            />
            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-archivo text-[11px] sm:text-xs text-slate-700 truncate font-medium leading-tight">
                {attachedImage.name}
              </span>
              <span className="text-[9px] text-slate-400 font-archivo leading-none">
                {attachedImage.size}
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setAttachedImage(null);
              }}
              className="text-slate-400 hover:text-red-600 transition-colors p-0.5 rounded cursor-pointer shrink-0 ml-1"
              title="Remove image"
              aria-label="Remove image"
            >
              <FiX className="w-3 h-3" />
            </button>
          </div>
        )}

        <label htmlFor="ask-me-query-input" className="sr-only">
          Ask me a question or enter your email
        </label>
        <input
          id="ask-me-query-input"
          type="text"
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            if (errorMsg) setErrorMsg(null);
            if (val.includes("@") && !isEmailMode) setIsEmailMode(true);
          }}
          placeholder={
            isEmailMode
              ? askMeContent.emailPlaceholder
              : askMeContent.inputPlaceholder
          }
          aria-label="Ask me a question or enter your email"
          className="w-full bg-transparent border-none outline-none font-archivo text-xs sm:text-sm text-title placeholder-slate-400 font-medium px-1 disabled:opacity-60"
        />

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {(hasContent || statusNotice || isEmailMode) && (
            <button
              type="button"
              onClick={handleReset}
              className="p-2 text-slate-500 hover:text-slate-800 transition-colors flex items-center justify-center rounded-lg hover:bg-slate-200/50 cursor-pointer"
              title="Reset to original question"
              aria-label="Reset conversation"
            >
              <FiRotateCcw className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={toggleVoice}
            className={`p-2 rounded-lg transition-all flex items-center justify-center cursor-pointer ${
              isListening
                ? "bg-red-500/20 text-red-600 animate-pulse ring-2 ring-red-500"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
            title={isListening ? "Stop listening" : "Use Voice Input"}
            aria-label={isListening ? "Stop voice listening" : "Use voice input"}
          >
            {isListening ? (
              <FiMicOff className="w-4 h-4 text-red-600" />
            ) : (
              <FiMic className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>

          <button
            type="submit"
            disabled={!hasContent || isAsking}
            className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-lg flex items-center justify-center transition-all duration-150 select-none ${
              hasContent && !isAsking
                ? "bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 text-white border border-slate-700/80 shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.35),0_2px_4px_rgba(0,0,0,0.22)] hover:from-slate-600 hover:to-slate-900 active:translate-y-0.5 active:shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.5),0_1px_2px_rgba(0,0,0,0.15)] cursor-pointer"
                : "bg-gradient-to-b from-slate-100 to-slate-200/80 text-slate-400 border border-slate-200/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_1px_2px_rgba(0,0,0,0.04)] opacity-60 cursor-not-allowed"
            }`}
            title="Send query"
            aria-label="Send query"
          >
            <FiSend className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </form>

      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden w-full max-w-2xl flex items-center justify-center gap-1.5 mt-2 text-xs text-red-500 font-archivo font-medium"
          >
            <FiAlertCircle className="w-3.5 h-3.5 shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-2xl min-h-[38px] flex items-center justify-center mt-2.5">
        <div
          className={`w-full flex items-center justify-center transition-all duration-200 ${
            hasContent
              ? "opacity-0 pointer-events-none scale-95 invisible"
              : "opacity-100 scale-100 visible"
          }`}
        >
          <div className="relative w-full max-w-2xl overflow-hidden py-0.5">
            <div
              className="absolute left-0 top-0 bottom-0 w-6 sm:w-10 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, var(--background) 0%, transparent 100%)",
              }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-6 sm:w-10 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(270deg, var(--background) 0%, transparent 100%)",
              }}
            />
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none px-4 sm:px-6 py-1 touch-pan-x overscroll-x-contain cursor-default">
              {PRESET_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setQuery(chip);
                    handleSubmitQuery(chip);
                  }}
                  className="shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full bg-[#F0F4FA] hover:bg-slate-200 active:scale-95 border border-slate-200/80 font-archivo text-[11px] sm:text-xs font-medium text-slate-700 hover:text-slate-900 disabled:opacity-50 transition-all cursor-pointer shadow-2xs select-none"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`absolute inset-x-0 top-0 pt-1 flex items-start justify-center transition-all duration-200 ${
            hasContent
              ? "opacity-100 scale-100 visible"
              : "opacity-0 pointer-events-none scale-95 invisible"
          }`}
        >
          <p className="text-[11px] sm:text-xs text-slate-400 font-archivo text-center select-none flex items-center justify-center gap-1">
            {askMeContent.proceedHintPrefix}{" "}
            <kbd className="px-1.5 py-0.5 rounded text-[10px] font-archivo bg-slate-100 border border-slate-200 text-slate-500 shadow-2xs font-medium">
              {askMeContent.proceedHintKey}
            </kbd>{" "}
            {askMeContent.proceedHintSuffix}
          </p>
        </div>
      </div>

      <div className="mt-5 sm:mt-6 pb-2 relative z-10">
        <Button
          variant="primary"
          href={siteConfig.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="!px-6 sm:!px-8 !py-3 !rounded-xl font-semibold"
        >
          {askMeContent.bookCallLabel}
        </Button>
      </div>
    </div>
  );
}

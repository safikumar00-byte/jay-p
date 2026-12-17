"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { buildPortfolioFaqReply } from "@/lib/faqReplies";

export interface ConversationItem {
  role: "user" | "assistant";
  content: string;
}

interface AskChatContextValue {
  messages: ConversationItem[];
  statusNotice: string | null;
  isAsking: boolean;
  errorMsg: string | null;
  submitQuestion: (question: string) => Promise<void>;
  resetConversation: () => void;
  setStatusNotice: (notice: string | null) => void;
  setErrorMsg: (error: string | null) => void;
}

const AskChatContext = createContext<AskChatContextValue | null>(null);

export function AskChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ConversationItem[]>([]);
  const [statusNotice, setStatusNoticeState] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState(false);
  const [errorMsg, setErrorMsgState] = useState<string | null>(null);
  const activeRequestRef = useRef<AbortController | null>(null);
  const messagesRef = useRef<ConversationItem[]>([]);

  const setStatusNotice = useCallback((notice: string | null) => {
    setStatusNoticeState(notice);
  }, []);

  const setErrorMsg = useCallback((error: string | null) => {
    setErrorMsgState(error);
  }, []);

  const resetConversation = useCallback(() => {
    activeRequestRef.current?.abort();
    activeRequestRef.current = null;
    messagesRef.current = [];
    setMessages([]);
    setStatusNoticeState(null);
    setErrorMsgState(null);
    setIsAsking(false);
  }, []);

  const submitQuestion = useCallback(async (question: string) => {
    const clean = question.trim();
    if (!clean || activeRequestRef.current) return;

    const controller = new AbortController();
    activeRequestRef.current = controller;
    const history = messagesRef.current.slice(-6);
    const nextMessages = [
      ...messagesRef.current,
      { role: "user" as const, content: clean },
    ];
    messagesRef.current = nextMessages;
    setMessages(nextMessages);

    setErrorMsgState(null);
    setIsAsking(true);
    setStatusNoticeState("Thinking...");

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: clean,
          history,
        }),
        signal: controller.signal,
      });
      if (activeRequestRef.current !== controller) return;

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

      setStatusNoticeState(data.response);
      const completedMessages: ConversationItem[] = [
        ...messagesRef.current,
        { role: "assistant", content: data.response as string },
      ];
      messagesRef.current = completedMessages;
      setMessages(completedMessages);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      if (activeRequestRef.current !== controller) return;

      const fallback = buildPortfolioFaqReply(clean);
      setStatusNoticeState(fallback);
      const completedMessages: ConversationItem[] = [
        ...messagesRef.current,
        { role: "assistant", content: fallback },
      ];
      messagesRef.current = completedMessages;
      setMessages(completedMessages);
      setErrorMsgState(
        "AI service is temporarily unavailable. Showing the verified portfolio answer."
      );
    } finally {
      if (activeRequestRef.current === controller) {
        activeRequestRef.current = null;
        setIsAsking(false);
      }
    }
  }, []);

  const value = useMemo(
    () => ({
      messages,
      statusNotice,
      isAsking,
      errorMsg,
      submitQuestion,
      resetConversation,
      setStatusNotice,
      setErrorMsg,
    }),
    [
      messages,
      statusNotice,
      isAsking,
      errorMsg,
      submitQuestion,
      resetConversation,
      setStatusNotice,
      setErrorMsg,
    ]
  );

  return (
    <AskChatContext.Provider value={value}>
      {children}
    </AskChatContext.Provider>
  );
}

export function useAskChat() {
  const context = useContext(AskChatContext);
  if (!context) {
    throw new Error("useAskChat must be used inside AskChatProvider");
  }
  return context;
}

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiLock, FiSend, FiX } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";
import { Button } from "./Button";
import { Web3FormsCaptcha } from "./Web3FormsCaptcha";
import CodeSlots from "./CodeSlots";
import { submitWeb3Forms } from "@/lib/web3forms";
import { getSocialLinks } from "@/lib/content";

interface PreviewLockModalProps {
  isOpen: boolean;
  projectTitle: string;
  projectSlug: string;
  onClose: () => void;
  onUnlocked?: () => void;
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function PreviewLockModal({
  isOpen,
  projectTitle,
  projectSlug,
  onClose,
  onUnlocked,
}: PreviewLockModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const linkedin = getSocialLinks().linkedin;
  const [view, setView] = useState<"unlock" | "request">("unlock");
  const [pin, setPin] = useState("");
  const [pinStatus, setPinStatus] = useState<"idle" | "error" | "success">(
    "idle",
  );
  const [isVerifying, setIsVerifying] = useState(false);
  const [pinError, setPinError] = useState("");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState("");
  const [proposal, setProposal] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaResetKey, setCaptchaResetKey] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleClose = useCallback(() => {
    if (isSending || isVerifying) return;
    setEmail("");
    setPurpose("");
    setProposal("");
    setCaptchaToken("");
    setHoneypot("");
    setErrorMessage("");
    setIsSent(false);
    setView("unlock");
    setPin("");
    setPinStatus("idle");
    setPinError("");
    setIsVerifying(false);
    setCaptchaResetKey((current) => current + 1);
    onClose();
  }, [isSending, isVerifying, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(
      () => closeButtonRef.current?.focus(),
      30,
    );
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  const handleUnlock = async (code: string) => {
    if (isVerifying) return;

    if (!/^\d{6}$/.test(code)) {
      setPinError("Please enter the 6-digit PIN.");
      setPinStatus("error");
      return;
    }

    setIsVerifying(true);
    setPinError("");
    setPinStatus("idle");
    try {
      const response = await fetch("/api/project-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: projectSlug, pin: code }),
      });
      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !data.success) {
        setPin("");
        setPinStatus("error");
        setPinError(data.error || "That code didn't match. Please try again.");
        return;
      }

      setPinStatus("success");
      onUnlocked?.();
    } catch {
      setPinError("Project access is unavailable. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending || isSent) return;
    setErrorMessage("");

    if (honeypot.trim()) {
      setErrorMessage("Unable to submit this request.");
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!proposal.trim() || proposal.trim().length > 1_000) {
      setErrorMessage("Please add a short proposal of up to 1,000 characters.");
      return;
    }
    if (!captchaToken) {
      setErrorMessage("Please complete the spam-protection check.");
      return;
    }

    setIsSending(true);
    try {
      await submitWeb3Forms({
        email: email.trim(),
        subject: `Preview access request: ${projectTitle}`,
        message: [
          `Project: ${projectTitle}`,
          `Project slug: ${projectSlug}`,
          `Email: ${email.trim()}`,
          `Purpose: ${purpose.trim() || "Not provided"}`,
          "",
          "Message:",
          proposal.trim(),
        ].join("\n"),
        captchaToken,
        fields: {
          request_type: "Locked project preview access",
          project_title: projectTitle,
          project_slug: projectSlug,
          purpose: purpose.trim() || "Not provided",
          message: proposal.trim(),
        },
      });
      setIsSent(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "The request could not be sent. Please try again.",
      );
    } finally {
      setIsSending(false);
      setCaptchaToken("");
      setCaptchaResetKey((current) => current + 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-lock-title"
          onClick={handleClose}
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-sm border border-border bg-background shadow-2xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              disabled={isSending || isVerifying}
              aria-label="Close preview lock dialog"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-title transition-colors hover:bg-tinted focus-visible:outline-2 focus-visible:outline-primary"
            >
              <FiX className="h-4 w-4" />
            </button>

            <div className="px-5 pb-6 pt-8 sm:px-7">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-tinted text-primary">
                  <FiLock className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-body/70">
                  Product preview locked
                </span>
                <h2
                  id="preview-lock-title"
                  className="mt-2 font-mona text-xl font-bold text-title"
                >
                  {projectTitle}
                </h2>
                <p className="mt-2 max-w-sm font-archivo text-sm leading-relaxed text-body">
                  {view === "unlock"
                    ? "Enter the 6-digit PIN to continue reading."
                    : "Send a short proposal to request access."}
                </p>
              </div>

              {view === "unlock" ? (
                <div className="mt-6 flex flex-col items-center">
                  <CodeSlots
                    length={6}
                    value={pin}
                    status={pinStatus}
                    mask={false}
                    autoFocus={isOpen}
                    disabled={isVerifying}
                    slotSize={44}
                    gap={5}
                    radius={10}
                    accentColor="#94a3b8"
                    inkColor="#6b7280"
                    slotColor="#ffffff"
                    digitColor="#111827"
                    dangerColor="#ef4444"
                    ariaLabel="6-digit project access code"
                    onChange={(code) => {
                      setPin(code);
                      if (pinStatus !== "idle") {
                        setPinStatus("idle");
                        setPinError("");
                      }
                    }}
                    onComplete={handleUnlock}
                  />
                  {pinError ? (
                    <p
                      id="preview-lock-error"
                      role="alert"
                      className="mt-3 font-archivo text-xs text-red-500"
                    >
                      {pinError}
                    </p>
                  ) : (
                    <p role="status" className="sr-only">
                      Enter a 6-digit access code.
                    </p>
                  )}
                  <div className="mt-5 flex flex-col items-center gap-1 text-center">
                    <p className="font-archivo text-xs text-body">
                      Need an access code? Message Sunil right away.
                    </p>
                    <button
                      type="button"
                      onClick={() => setView("request")}
                      className="cursor-pointer font-mona text-xs font-semibold text-primary underline decoration-dashed underline-offset-4 transition-colors hover:text-primary-end"
                    >
                      Request an access code
                    </button>
                  </div>
                </div>
              ) : isSent ? (
                <div
                  role="status"
                  className="mt-6 flex flex-col items-center gap-3 rounded-sm border border-emerald-500/30 bg-emerald-500/5 px-4 py-6 text-center"
                >
                  <FiCheck className="h-6 w-6 text-emerald-600" />
                  <p className="font-mona text-sm font-semibold text-title">
                    Your request was sent
                  </p>
                  <p className="font-archivo text-xs leading-relaxed text-body">
                    Thank you. Sunil will review your proposal and follow up by
                    email.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="flex justify-center">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setView("unlock")}
                      className="!h-9 sm:!h-10 !px-3.5 text-sm font-semibold"
                    >
                      Back to access code entry
                    </Button>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                  >
                    <label htmlFor="preview-website">
                      Leave this field empty
                    </label>
                    <input
                      id="preview-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(event) => setHoneypot(event.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preview-request-email"
                      className="mb-1.5 block font-mona text-xs font-medium text-title"
                    >
                      Email
                    </label>
                    <input
                      id="preview-request-email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="w-full rounded-sm border border-border bg-background px-3 py-2.5 font-archivo text-sm text-title outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preview-request-purpose"
                      className="mb-1.5 block font-mona text-xs font-medium text-title"
                    >
                      Purpose{" "}
                      <span className="font-normal text-body">(optional)</span>
                    </label>
                    <input
                      id="preview-request-purpose"
                      type="text"
                      maxLength={120}
                      value={purpose}
                      onChange={(event) => setPurpose(event.target.value)}
                      placeholder="Hiring, collaboration, review..."
                      className="w-full rounded-sm border border-border bg-background px-3 py-2.5 font-archivo text-sm text-title outline-none transition placeholder:text-body/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preview-request-message"
                      className="mb-1.5 block font-mona text-xs font-medium text-title"
                    >
                      Message
                    </label>
                    <textarea
                      id="preview-request-message"
                      rows={3}
                      maxLength={1_000}
                      required
                      value={proposal}
                      onChange={(event) => setProposal(event.target.value)}
                      placeholder="What would you like to review, and why?"
                      className="w-full resize-y rounded-sm border border-border bg-background px-3 py-2.5 font-archivo text-sm text-title outline-none transition placeholder:text-body/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
                    />
                  </div>

                  <a
                    href={
                      linkedin?.url ||
                      "https://www.linkedin.com/in/sunilkumarvzg"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-archivo text-xs text-body transition-colors hover:text-primary"
                  >
                    <FaLinkedin className="h-3.5 w-3.5 text-[#0A66C2]" />
                    Connect on LinkedIn
                  </a>

                  <Web3FormsCaptcha
                    key={captchaResetKey}
                    onTokenChange={setCaptchaToken}
                  />

                  {errorMessage && (
                    <p
                      role="alert"
                      className="font-archivo text-xs text-red-500"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-gradient-to-b from-primary to-primary-end px-4 py-2.5 font-mona text-xs font-medium text-white shadow-xs transition-all hover:brightness-105 disabled:cursor-wait disabled:opacity-60"
                  >
                    <FiSend className="h-3.5 w-3.5" />
                    {isSending
                      ? "Sending request..."
                      : "Request preview access"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

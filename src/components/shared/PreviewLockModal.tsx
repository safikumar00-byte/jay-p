"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiLock, FiSend, FiX } from "react-icons/fi";
import { Web3FormsCaptcha } from "./Web3FormsCaptcha";
import { submitWeb3Forms } from "@/lib/web3forms";

interface PreviewLockModalProps {
  isOpen: boolean;
  projectTitle: string;
  projectSlug: string;
  onClose: () => void;
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function PreviewLockModal({
  isOpen,
  projectTitle,
  projectSlug,
  onClose,
}: PreviewLockModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyRole, setCompanyRole] = useState("");
  const [proposal, setProposal] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaResetKey, setCaptchaResetKey] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleClose = useCallback(() => {
    if (isSending) return;
    setName("");
    setEmail("");
    setCompanyRole("");
    setProposal("");
    setCaptchaToken("");
    setHoneypot("");
    setErrorMessage("");
    setIsSent(false);
    setCaptchaResetKey((current) => current + 1);
    onClose();
  }, [isSending, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(
      () => closeButtonRef.current?.focus(),
      30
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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending || isSent) return;
    setErrorMessage("");

    if (honeypot.trim()) {
      setErrorMessage("Unable to submit this request.");
      return;
    }
    if (!name.trim() || !EMAIL_REGEX.test(email.trim())) {
      setErrorMessage("Please enter your name and a valid email address.");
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
        name: name.trim(),
        email: email.trim(),
        subject: `Preview access request: ${projectTitle}`,
        message: [
          `Project: ${projectTitle}`,
          `Project slug: ${projectSlug}`,
          `Contact: ${name.trim()}`,
          `Email: ${email.trim()}`,
          `Company / role: ${companyRole.trim() || "Not provided"}`,
          "",
          "Proposal:",
          proposal.trim(),
        ].join("\n"),
        captchaToken,
        fields: {
          request_type: "Locked project preview access",
          project_title: projectTitle,
          project_slug: projectSlug,
          company_role: companyRole.trim() || "Not provided",
          proposal: proposal.trim(),
        },
      });
      setIsSent(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "The request could not be sent. Please try again."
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
              disabled={isSending}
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
                  Send a short proposal to request access. Requests are reviewed
                  manually; submitting this form does not unlock the preview.
                </p>
              </div>

              {isSent ? (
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
                  <div
                    aria-hidden="true"
                    className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                  >
                    <label htmlFor="preview-website">Leave this field empty</label>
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

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="preview-request-name"
                        className="mb-1.5 block font-mona text-xs font-medium text-title"
                      >
                        Name
                      </label>
                      <input
                        id="preview-request-name"
                        type="text"
                        autoComplete="name"
                        maxLength={100}
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className="w-full rounded-sm border border-border bg-background px-3 py-2.5 font-archivo text-sm text-title outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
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
                  </div>

                  <div>
                    <label
                      htmlFor="preview-request-company"
                      className="mb-1.5 block font-mona text-xs font-medium text-title"
                    >
                      Company / role{" "}
                      <span className="font-normal text-body">(optional)</span>
                    </label>
                    <input
                      id="preview-request-company"
                      type="text"
                      autoComplete="organization-title"
                      maxLength={120}
                      value={companyRole}
                      onChange={(event) => setCompanyRole(event.target.value)}
                      className="w-full rounded-sm border border-border bg-background px-3 py-2.5 font-archivo text-sm text-title outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preview-request-proposal"
                      className="mb-1.5 block font-mona text-xs font-medium text-title"
                    >
                      Short proposal
                    </label>
                    <textarea
                      id="preview-request-proposal"
                      rows={3}
                      maxLength={1_000}
                      required
                      value={proposal}
                      onChange={(event) => setProposal(event.target.value)}
                      placeholder="What would you like to review, and why?"
                      className="w-full resize-y rounded-sm border border-border bg-background px-3 py-2.5 font-archivo text-sm text-title outline-none transition placeholder:text-body/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
                    />
                  </div>

                  <Web3FormsCaptcha
                    key={captchaResetKey}
                    onTokenChange={setCaptchaToken}
                  />

                  {errorMessage && (
                    <p role="alert" className="font-archivo text-xs text-red-500">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-gradient-to-b from-primary to-primary-end px-4 py-2.5 font-mona text-xs font-medium text-white shadow-xs transition-all hover:brightness-105 disabled:cursor-wait disabled:opacity-60"
                  >
                    <FiSend className="h-3.5 w-3.5" />
                    {isSending ? "Sending request..." : "Request preview access"}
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

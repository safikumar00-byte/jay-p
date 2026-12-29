"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiChevronLeft,
  FiPlus,
  FiSend,
} from "react-icons/fi";
import { Button, Web3FormsCaptcha } from "@/components/shared";
import { getSiteConfig, getStartProjectContent } from "@/lib/content";
import { submitWeb3Forms } from "@/lib/web3forms";

interface IntakeAnswers {
  type?: string;
  contact?: string;
  phone?: string;
  timeline?: string;
  company_role?: string;
  details?: string;
}

const intakeContent = getStartProjectContent();
const siteConfig = getSiteConfig();

const PROJECT_TYPES = intakeContent.step1.projectTypes;
const TIMELINES = intakeContent.step3.timelines;
const COMPANY_ROLES = intakeContent.step3.companyRoles;
const COUNTRY_CODES = intakeContent.step2.countryCodes;
const STEP_LABELS = intakeContent.stepLabels;

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function ProjectIntakeForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<IntakeAnswers>({});
  const [customType, setCustomType] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [contactEmail, setContactEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [selectedCountry, setSelectedCountry] = useState("IN");
  const [countrySearch, setCountrySearch] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [detailsText, setDetailsText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaResetKey, setCaptchaResetKey] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  const submissionLockRef = useRef(false);

  const filteredCountries = COUNTRY_CODES.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.code.includes(countrySearch) ||
      c.country.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const handleSelectType = (type: string) => {
    setErrorMsg("");
    setShowCustomInput(false);
    setAnswers((prev) => ({ ...prev, type }));
    setTimeout(() => setStep(1), 160);
  };

  const handleCustomType = () => {
    if (!customType.trim()) {
      setErrorMsg(intakeContent.validationMessages.customTopicRequired);
      return;
    }
    setErrorMsg("");
    setAnswers((prev) => ({ ...prev, type: customType.trim() }));
    setStep(1);
  };

  const handleContactStep = () => {
    if (!contactEmail.trim()) {
      setErrorMsg(intakeContent.validationMessages.emailRequired);
      return;
    }
    if (
      !EMAIL_REGEX.test(contactEmail.trim()) ||
      contactEmail.trim().length > 254
    ) {
      setErrorMsg(intakeContent.validationMessages.emailInvalid);
      return;
    }
    setErrorMsg("");
    const phone = phoneNumber.trim()
      ? `${countryCode} ${phoneNumber.trim()}`
      : "Not provided";
    setAnswers((prev) => ({
      ...prev,
      contact: contactEmail.trim(),
      phone,
    }));
    setStep(2);
  };

  const handleTimelineRoleStep = () => {
    setErrorMsg("");
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending || submissionLockRef.current || step !== 3) return;
    setErrorMsg("");

    const payloadAnswers: IntakeAnswers = {
      ...answers,
      details: detailsText.trim() || "No extra brief provided",
    };

    if (honeypot.trim()) {
      setErrorMsg("Unable to submit this request.");
      return;
    }
    if (!captchaToken) {
      setErrorMsg("Please complete the spam-protection check.");
      return;
    }

    submissionLockRef.current = true;
    setIsSending(true);
    try {
      await submitWeb3Forms({
        email: answers.contact || contactEmail.trim(),
        subject: `New project brief: ${answers.type || "Custom project"}`,
        message: [
          `Project type: ${answers.type || "Custom project"}`,
          `Contact email: ${answers.contact || contactEmail.trim()}`,
          `Phone / WhatsApp: ${answers.phone || "Not provided"}`,
          `Expected timeline: ${answers.timeline || "Not specified"}`,
          `Role / context: ${answers.company_role || "Not specified"}`,
          "",
          "Project brief:",
          payloadAnswers.details || "No extra brief provided",
        ].join("\n"),
        captchaToken,
        fields: {
          request_type: "Project brief",
          project_type: answers.type || "Custom project",
          phone: answers.phone || "Not provided",
          timeline: answers.timeline || "Not specified",
          company_role: answers.company_role || "Not specified",
          project_brief: payloadAnswers.details || "No extra brief provided",
        },
      });
      setAnswers(payloadAnswers);
      setStep(4);
    } catch (error) {
      setErrorMsg(
        error instanceof Error
          ? error.message
          : "The brief could not be sent. Please try again."
      );
    } finally {
      submissionLockRef.current = false;
      setIsSending(false);
      setCaptchaToken("");
      setCaptchaResetKey((current) => current + 1);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `New Project Enquiry: ${answers.type || "Custom"} from ${answers.contact || "Website Visitor"}`
    );
    const body = encodeURIComponent(
      [
        `Project Scope: ${answers.type || "Custom"}`,
        `Contact Email: ${answers.contact || ""}`,
        `Phone / WhatsApp: ${answers.phone || "Not provided"}`,
        `Timeline: ${answers.timeline || "Flexible"}`,
        `Role: ${answers.company_role || "Not specified"}`,
        "",
        "Project Brief:",
        answers.details || "No extra brief provided",
      ].join("\n")
    );
    return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
  };

  const renderFlag = (iso: string, label: string) => {
    const lower = iso.toLowerCase();
    if (lower === "in" || lower === "us") {
      return (
        <Image
          src={`/flags/${lower}.png`}
          alt={label}
          width={20}
          height={14}
          className="w-5 h-3.5 object-cover rounded-[2px] shadow-2xs shrink-0"
        />
      );
    }
    return (
      <span className="inline-flex items-center justify-center w-5 h-3.5 rounded-[2px] bg-slate-200 text-slate-700 font-mono text-[9px] font-bold shrink-0">
        {iso}
      </span>
    );
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-10 px-4 sm:px-6">
      <div className="flex flex-col items-center justify-center mb-6 sm:mb-8 text-center">
        <div className="inline-flex items-center gap-3">
          <span className="text-xs sm:text-sm font-archivo font-medium text-foreground-70">
            <span className="text-foreground-40">Step {step + 1} — </span>
            <span className="text-title font-semibold">{STEP_LABELS[step]}</span>
          </span>
          <div className="flex items-center gap-1.5 ml-1">
            {STEP_LABELS.slice(0, 4).map((label, idx) => (
              <button
                key={label}
                type="button"
                disabled={idx > step || step === 4}
                onClick={() => {
                  if (idx < step && step < 4) setStep(idx);
                }}
                title={`Go to Step ${idx + 1}: ${label}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === step
                    ? "w-7 bg-[var(--primary)]"
                    : idx < step
                      ? "w-2.5 bg-[var(--primary)]/50 hover:bg-[var(--primary)]/80"
                      : "w-2 bg-border hover:bg-border/80"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-background rounded-2xl border border-border/80 shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-6 sm:p-10 relative">
        <form onSubmit={handleSubmit}>
          <div
            aria-hidden="true"
            className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
          >
            <label htmlFor="project-website">Leave this field empty</label>
            <input
              id="project-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-6 sm:mb-8">
                  <h1 className="text-2xl sm:text-3xl font-mona font-bold text-title tracking-tight mb-2">
                    {intakeContent.step1.heading}
                  </h1>
                  <p className="text-xs sm:text-sm text-foreground-60 font-archivo">
                    {intakeContent.step1.subheading}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-5">
                  {PROJECT_TYPES.map((item) => {
                    const isSelected = answers.type === item.label && !showCustomInput;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleSelectType(item.label)}
                        className={`relative text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[96px] ${
                          isSelected
                            ? "border-[var(--primary)] bg-[var(--primary)]/5 ring-1 ring-[var(--primary)]"
                            : "border-border/80 bg-foreground-5/30 hover:bg-foreground-5/60 hover:border-border"
                        }`}
                      >
                        <div className="flex items-center justify-between w-full mb-1">
                          <span className="text-sm font-mona font-medium text-title">
                            {item.label}
                          </span>
                          {isSelected && (
                            <span className="w-4 h-4 rounded-full bg-[var(--primary)] flex items-center justify-center text-white shrink-0">
                              <FiCheck className="w-2.5 h-2.5" />
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-archivo text-foreground-50 leading-tight">
                          {item.desc}
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      setShowCustomInput(true);
                      setErrorMsg("");
                    }}
                    className={`relative text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[96px] ${
                      showCustomInput
                        ? "border-[var(--primary)] bg-[var(--primary)]/5 ring-1 ring-[var(--primary)]"
                        : "border-border/80 bg-foreground-5/30 hover:bg-foreground-5/60 hover:border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="text-sm font-mona font-medium text-title">
                        <span className="flex items-center gap-1.5">
                          <FiPlus className="w-4 h-4 text-foreground-60 shrink-0" />
                          <span>{intakeContent.step1.customRequestLabel}</span>
                        </span>
                      </span>
                    </div>
                  </button>
                </div>

                {showCustomInput && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mb-5 space-y-2.5"
                  >
                    <input
                      id="custom-project-type"
                      type="text"
                      maxLength={100}
                      placeholder={intakeContent.step1.customInputPlaceholder}
                      value={customType}
                      onChange={(e) => setCustomType(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleCustomType();
                        }
                      }}
                      autoFocus
                      aria-label="Custom project type"
                      className="w-full px-4 py-3 text-sm font-archivo bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-title transition-all"
                    />
                    <div className="flex justify-end">
                      <Button type="button" onClick={handleCustomType} className="w-full sm:w-auto">
                        <span className="flex items-center gap-1.5">
                          Continue <FiArrowRight className="w-4 h-4" />
                        </span>
                      </Button>
                    </div>
                  </motion.div>
                )}

                {errorMsg && <p role="alert" className="text-xs font-archivo text-red-500 mt-2 mb-3">{errorMsg}</p>}
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-6 sm:mb-8">
                  <h1 className="text-2xl sm:text-3xl font-mona font-bold text-title tracking-tight mb-2">
                    {intakeContent.step2.heading}
                  </h1>
                  <p className="text-xs sm:text-sm text-foreground-60 font-archivo">
                    {intakeContent.step2.subheading}
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label htmlFor="project-contact-email" className="block text-xs font-mona font-medium text-foreground-70 mb-1.5">
                      {intakeContent.step2.emailLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="project-contact-email"
                      type="email"
                      required
                      placeholder={intakeContent.step2.emailPlaceholder}
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleContactStep();
                        }
                      }}
                      autoFocus
                      aria-invalid={Boolean(errorMsg)}
                      aria-describedby={errorMsg ? "project-contact-error" : undefined}
                      className="w-full px-4 py-3 text-sm font-archivo bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-title transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="project-phone" className="block text-xs font-mona font-medium text-foreground-70 mb-1.5">
                      {intakeContent.step2.phoneLabel}{" "}
                      <span className="text-foreground-40 font-normal">
                        {intakeContent.step2.phoneOptionalLabel}
                      </span>
                    </label>
                    <div className="flex gap-2 relative">
                      <button
                        type="button"
                        onClick={() => setShowCountryPicker((v) => !v)}
                        className="flex items-center gap-2 px-3 py-3 text-sm font-archivo bg-background border border-border rounded-xl hover:bg-foreground-5/30 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-title shrink-0 min-w-[100px] cursor-pointer"
                      >
                        {renderFlag(
                          selectedCountry,
                          COUNTRY_CODES.find((c) => c.country === selectedCountry)?.name || "Flag"
                        )}
                        <span className="font-mono text-xs">{countryCode}</span>
                      </button>

                      {showCountryPicker && (
                        <div className="absolute top-full left-0 mt-1 w-64 bg-background border border-border rounded-xl shadow-lg z-50 overflow-hidden">
                          <div className="p-2 border-b border-border/60">
                            <input
                              type="text"
                              placeholder={intakeContent.step2.countrySearchPlaceholder}
                              value={countrySearch}
                              onChange={(e) => setCountrySearch(e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs font-archivo bg-tinted/50 border border-border rounded-lg focus:outline-none text-title"
                            />
                          </div>
                          <div className="max-h-48 overflow-y-auto divide-y divide-border/40">
                            {filteredCountries.map((c) => (
                              <button
                                key={`${c.country}-${c.code}`}
                                type="button"
                                onClick={() => {
                                  setSelectedCountry(c.country);
                                  setCountryCode(c.code);
                                  setShowCountryPicker(false);
                                }}
                                className="w-full flex items-center justify-between px-3 py-2 text-left text-xs font-archivo hover:bg-tinted transition-colors cursor-pointer"
                              >
                                <span className="flex items-center gap-2 text-title">
                                  {renderFlag(c.country, c.name)}
                                  {c.name}
                                </span>
                                <span className="font-mono text-foreground-50">{c.code}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <input
                        id="project-phone"
                        type="tel"
                        maxLength={50}
                        placeholder={intakeContent.step2.phonePlaceholder}
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleContactStep();
                          }
                        }}
                        className="w-full px-4 py-3 text-sm font-archivo bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-title transition-all"
                      />
                    </div>
                  </div>
                </div>

                {errorMsg && <p id="project-contact-error" role="alert" className="text-xs font-archivo text-red-500 mb-4">{errorMsg}</p>}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-6 sm:mb-8">
                  <h1 className="text-2xl sm:text-3xl font-mona font-bold text-title tracking-tight mb-2">
                    {intakeContent.step3.heading}
                  </h1>
                  <p className="text-xs sm:text-sm text-foreground-60 font-archivo">
                    {intakeContent.step3.subheading}
                  </p>
                </div>

                <div className="space-y-6 mb-6">
                  <div>
                    <label className="block text-xs font-mona font-medium text-foreground-70 mb-2">
                      {intakeContent.step3.timelineLabel}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {TIMELINES.map((timeline) => {
                        const isSelected = answers.timeline === timeline;
                        return (
                          <button
                            key={timeline}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, timeline }))
                            }
                            className={`px-3 py-2.5 rounded-xl border text-xs font-archivo transition-all cursor-pointer ${
                              isSelected
                                ? "border-[var(--primary)] bg-[var(--primary)]/5 text-[var(--primary)] font-semibold"
                                : "border-border bg-background hover:bg-tinted/50 text-title"
                            }`}
                          >
                            {timeline}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mona font-medium text-foreground-70 mb-2">
                      {intakeContent.step3.roleLabel}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {COMPANY_ROLES.map((role) => {
                        const isSelected = answers.company_role === role;
                        return (
                          <button
                            key={role}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, company_role: role }))
                            }
                            className={`px-3.5 py-2 rounded-full border text-xs font-archivo transition-all cursor-pointer ${
                              isSelected
                                ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)] font-medium"
                                : "border-border bg-background hover:bg-tinted/50 text-foreground-70"
                            }`}
                          >
                            {role}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-6 sm:mb-8">
                  <h1 className="text-2xl sm:text-3xl font-mona font-bold text-title tracking-tight mb-2">
                    {intakeContent.step4.heading}
                  </h1>
                  <p className="text-xs sm:text-sm text-foreground-60 font-archivo">
                    {intakeContent.step4.subheading}
                  </p>
                </div>

                <div className="mb-6">
                  <label htmlFor="project-brief" className="sr-only">
                    Project brief
                  </label>
                  <textarea
                    id="project-brief"
                    rows={5}
                    maxLength={3_000}
                    placeholder={intakeContent.step4.textareaPlaceholder}
                    value={detailsText}
                    onChange={(e) => setDetailsText(e.target.value)}
                    autoFocus
                    className="w-full px-4 py-3 text-sm font-archivo bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-title transition-all resize-y"
                  />
                </div>

                <div className="mb-5">
                  <Web3FormsCaptcha
                    key={captchaResetKey}
                    onTokenChange={setCaptchaToken}
                  />
                </div>

                {errorMsg && <p role="alert" className="text-xs font-archivo text-red-500 mb-4">{errorMsg}</p>}
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="py-6 text-center flex flex-col items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 flex items-center justify-center">
                  <FiCheck className="w-6 h-6" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-mona font-bold text-title tracking-tight">
                  {intakeContent.confirmation.heading}
                </h1>
                <p className="text-xs sm:text-sm text-foreground-60 font-archivo max-w-md leading-relaxed">
                  Your brief for{" "}
                  <strong className="text-title">{answers.type || "your project"}</strong>{" "}
                  from <strong className="text-title">{answers.contact}</strong> was sent.
                  {" "}{intakeContent.confirmation.notice}
                </p>
                <p role="status" className="text-xs font-archivo text-foreground-50 max-w-md">
                  Your request has been submitted successfully.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                  <Button href={buildMailtoHref()}>
                    <span className="flex items-center gap-1.5">
                      <FiSend className="w-3.5 h-3.5" />
                      {intakeContent.confirmation.emailButtonLabel}
                    </span>
                  </Button>
                  <Button
                    variant="secondary"
                    href={siteConfig.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="flex items-center gap-1.5">
                      <FiCalendar className="w-4 h-4" />
                      {intakeContent.confirmation.callButtonLabel}
                    </span>
                  </Button>
                  <Button variant="secondary" href="/">
                    {intakeContent.confirmation.homeButtonLabel}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {step < 4 && (
            <div className="flex items-center justify-between pt-4 border-t border-border/60 min-h-[56px]">
              <div>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg("");
                      setStep((s) => Math.max(0, s - 1));
                    }}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-mona font-medium text-foreground-60 hover:text-title transition-colors cursor-pointer"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                    {intakeContent.backLabel}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {step === 1 && (
                  <Button type="button" onClick={handleContactStep}>
                    <span className="flex items-center gap-1.5">
                      {intakeContent.step1.continueLabel} <FiArrowRight className="w-4 h-4" />
                    </span>
                  </Button>
                )}
                {step === 2 && (
                  <Button type="button" onClick={handleTimelineRoleStep}>
                    <span className="flex items-center gap-1.5">
                      {intakeContent.step1.continueLabel} <FiArrowRight className="w-4 h-4" />
                    </span>
                  </Button>
                )}
                {step === 3 && (
                  <Button type="submit" disabled={isSending}>
                    <span className="flex items-center gap-1.5">
                      {isSending
                        ? intakeContent.step4.submittingLabel
                        : intakeContent.step4.submitLabel}
                      <FiSend className="w-3.5 h-3.5" />
                    </span>
                  </Button>
                )}
              </div>
            </div>
          )}
        </form>
      </div>

      <div className="mt-8 flex items-center justify-between flex-wrap gap-2 text-xs font-archivo text-foreground-40 px-2">
        <p>{intakeContent.privacyNote}</p>
        <Link href="/" className="hover:text-title transition-colors underline">
          {intakeContent.returnHomeLabel}
        </Link>
      </div>
    </div>
  );
}

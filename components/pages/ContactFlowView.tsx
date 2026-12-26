"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Send,
} from "lucide-react";
import { MaskedText } from "@/components/ui/MaskedText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EASE_EDITORIAL } from "@/lib/animations";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mlgwvglr";
const EMAIL_ADDRESS = "keangabriel101@gmail.com";

const TOPICS = [
  "Software Build",
  "Data Analytics",
  "QA & Automation",
  "General Inquiry",
] as const;

type Topic = (typeof TOPICS)[number];

export const ContactFlowView: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [topic, setTopic] = useState<Topic>("Software Build");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not needed; mailto link remains available
    }
  };

  const goToStep = (nextStep: 1 | 2 | 3) => {
    setErrorMessage("");
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  };

  const handleNextFromMessage = () => {
    if (message.trim().length < 6) {
      setErrorMessage("Please enter a brief note (at least 6 characters).");
      return;
    }
    goToStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          topic,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Unable to send right now. Please try again or email directly."
      );
    }
  };

  const resetForm = () => {
    setStep(1);
    setDirection(-1);
    setMessage("");
    setName("");
    setEmail("");
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <div
      data-band="primary"
      className="min-h-[100dvh] flex flex-col justify-between pt-24 sm:pt-28"
    >
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-16 sm:pb-24 flex items-center focus:outline-none"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Editorial Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <h1 className="editorial-display text-[var(--surface-ink)]">
              <MaskedText trigger="mount" delay={0.04}>
                <span>Let’s </span>
                <em className="font-serif-editorial italic font-normal">
                  talk
                </em>
              </MaskedText>
            </h1>

            <p className="max-w-md text-base leading-[1.68] text-[var(--surface-secondary)]">
              Have a software build, data problem, or collaboration in mind?
              Send a message through the 3-step note or reach out directly.
            </p>

            <div
              style={{ borderColor: "var(--surface-border)" }}
              className="border-t border-b divide-y divide-[var(--surface-border)]"
            >
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[var(--surface-muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="text-sm sm:text-base font-medium text-[var(--surface-ink)] hover:text-[var(--surface-accent)] transition-colors duration-150 break-all"
                  >
                    {EMAIL_ADDRESS}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  style={{ borderColor: "var(--surface-border-strong)" }}
                  className="h-10 px-3.5 inline-flex items-center gap-1.5 border text-xs font-medium text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] hover:border-[var(--surface-accent)] transition-colors duration-150 cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check size={14} strokeWidth={1.85} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={1.75} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[var(--surface-muted)]">
                    Phone
                  </p>
                  <a
                    href="tel:+639205815366"
                    className="text-sm sm:text-base font-medium text-[var(--surface-ink)] hover:text-[var(--surface-accent)] tabular-nums transition-colors duration-150"
                  >
                    +63 920 581 5366
                  </a>
                </div>
                <span className="text-xs text-[var(--surface-muted)]">
                  Laguna, PH
                </span>
              </div>

              <div className="py-4 flex flex-wrap items-center gap-6 text-sm font-medium">
                <a
                  href="https://github.com/kenji0011"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] inline-flex items-center gap-1 text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] transition-colors duration-150"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
                <a
                  href="https://www.linkedin.com/in/salvahan-kean-gabriel-e-06760537b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] inline-flex items-center gap-1 text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] transition-colors duration-150"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
                <a
                  href="/Salvahan_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] inline-flex items-center gap-1 text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] transition-colors duration-150"
                >
                  <span>Resume</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>

          {/* Right 3-Step Interactive Slider */}
          <div
            style={{
              background: "var(--surface-elevated)",
              borderColor: "var(--surface-border)",
            }}
            className="lg:col-span-7 border p-4 sm:p-8 lg:p-10"
          >
            {status === "success" ? (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                className="py-10 space-y-6"
              >
                <span
                  style={{
                    background: "var(--status-success)",
                    color: "var(--status-success-fg)",
                  }}
                  className="h-11 w-11 inline-flex items-center justify-center rounded-full"
                >
                  <Check size={20} strokeWidth={2} />
                </span>
                <div className="space-y-2">
                  <h2 className="editorial-subheading text-[var(--surface-ink)]">
                    Message received
                  </h2>
                  <p className="text-sm sm:text-base leading-[1.68] text-[var(--surface-secondary)] max-w-md">
                    Thanks for reaching out, {name}. I’ll review your note and
                    reply at {email}.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    style={{
                      background: "var(--surface-pill-bg)",
                      color: "var(--surface-pill-fg)",
                    }}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium cursor-pointer"
                  >
                    <span>Send another message</span>
                  </button>
                  <TransitionLink
                    href="/"
                    transitionLabel="Home"
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] editorial-link"
                  >
                    <span>Return home</span>
                  </TransitionLink>
                </div>
              </motion.div>
            ) : (
              <div>
                {/* Step indicator hairline */}
                <div className="pb-8 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[var(--surface-muted)] tabular-nums">
                    <span>Step 0{step} of 03</span>
                    <span>{topic}</span>
                  </div>
                  <div
                    style={{ background: "var(--surface-border)" }}
                    className="h-px w-full overflow-hidden"
                  >
                    <motion.div
                      animate={{ scaleX: step / 3 }}
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      style={{ background: "var(--surface-accent)" }}
                      className="h-full w-full origin-left"
                    />
                  </div>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <AnimatePresence mode="wait" custom={direction}>
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        custom={direction}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, x: direction * 20 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, x: direction * -20 }
                        }
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="space-y-8"
                      >
                        <h2 className="editorial-subheading text-[var(--surface-ink)]">
                          <span>What are we </span>
                          <em className="font-serif-editorial italic font-normal">
                            discussing?
                          </em>
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {TOPICS.map((item) => {
                            const selected = topic === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => setTopic(item)}
                                style={{
                                  background: selected
                                    ? "var(--surface-pill-bg)"
                                    : "transparent",
                                  color: selected
                                    ? "var(--surface-pill-fg)"
                                    : "var(--surface-ink)",
                                  borderColor: selected
                                    ? "var(--surface-pill-bg)"
                                    : "var(--surface-border-strong)",
                                }}
                                className="min-h-[52px] px-5 py-3 border text-left text-sm font-medium transition-colors duration-150 cursor-pointer flex items-center justify-between gap-2"
                              >
                                <span>{item}</span>
                                {selected && <Check size={15} strokeWidth={2} />}
                              </button>
                            );
                          })}
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => goToStep(2)}
                            style={{
                              background: "var(--surface-pill-bg)",
                              color: "var(--surface-pill-fg)",
                            }}
                            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-[transform,opacity] duration-150 cursor-pointer"
                          >
                            <span>Continue</span>
                            <ArrowRight size={15} strokeWidth={1.8} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        custom={direction}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, x: direction * 20 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, x: direction * -20 }
                        }
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="space-y-6"
                      >
                        <h2 className="editorial-subheading text-[var(--surface-ink)]">
                          <span>Share a few </span>
                          <em className="font-serif-editorial italic font-normal">
                            details
                          </em>
                        </h2>

                        <div className="space-y-2">
                          <label
                            htmlFor="contact-message"
                            className="block text-xs font-mono text-[var(--surface-muted)]"
                          >
                            Project or inquiry note
                          </label>
                          <textarea
                            id="contact-message"
                            rows={5}
                            value={message}
                            onChange={(e) => {
                              setMessage(e.target.value);
                              if (errorMessage) setErrorMessage("");
                            }}
                            placeholder="Tell me about the scope, goals, or timeline..."
                            style={{
                              background: "var(--surface-bg)",
                              borderColor: "var(--surface-border-strong)",
                              color: "var(--surface-ink)",
                            }}
                            className="w-full border p-4 text-sm sm:text-base leading-relaxed placeholder:text-[var(--surface-muted)] focus:border-[var(--surface-accent)] focus:outline-none resize-y"
                          />
                        </div>

                        {errorMessage && (
                          <p
                            role="alert"
                            style={{ color: "var(--status-danger)" }}
                            className="text-xs font-medium"
                          >
                            {errorMessage}
                          </p>
                        )}

                        <div className="pt-2 flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => goToStep(1)}
                            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] cursor-pointer"
                          >
                            <ArrowLeft size={15} strokeWidth={1.75} />
                            <span>Back</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleNextFromMessage}
                            style={{
                              background: "var(--surface-pill-bg)",
                              color: "var(--surface-pill-fg)",
                            }}
                            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-[transform,opacity] duration-150 cursor-pointer"
                          >
                            <span>Continue</span>
                            <ArrowRight size={15} strokeWidth={1.8} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        custom={direction}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, x: direction * 20 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, x: direction * -20 }
                        }
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="space-y-6"
                      >
                        <h2 className="editorial-subheading text-[var(--surface-ink)]">
                          <span>Where should I </span>
                          <em className="font-serif-editorial italic font-normal">
                            reply?
                          </em>
                        </h2>

                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label
                              htmlFor="contact-name"
                              className="block text-xs font-mono text-[var(--surface-muted)]"
                            >
                              Your name
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              autoComplete="name"
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                if (errorMessage) setErrorMessage("");
                              }}
                              placeholder="Alex Rivera"
                              style={{
                                background: "var(--surface-bg)",
                                borderColor: "var(--surface-border-strong)",
                                color: "var(--surface-ink)",
                              }}
                              className="w-full min-h-[48px] border px-4 text-sm sm:text-base placeholder:text-[var(--surface-muted)] focus:border-[var(--surface-accent)] focus:outline-none"
                            />
                          </div>

                          <div className="space-y-2">
                            <label
                              htmlFor="contact-email"
                              className="block text-xs font-mono text-[var(--surface-muted)]"
                            >
                              Email address
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              autoComplete="email"
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                if (errorMessage) setErrorMessage("");
                              }}
                              placeholder="alex@company.com"
                              style={{
                                background: "var(--surface-bg)",
                                borderColor: "var(--surface-border-strong)",
                                color: "var(--surface-ink)",
                              }}
                              className="w-full min-h-[48px] border px-4 text-sm sm:text-base placeholder:text-[var(--surface-muted)] focus:border-[var(--surface-accent)] focus:outline-none"
                            />
                          </div>
                        </div>

                        {errorMessage && (
                          <p
                            role="alert"
                            style={{ color: "var(--status-danger)" }}
                            className="text-xs font-medium"
                          >
                            {errorMessage}
                          </p>
                        )}

                        <div className="pt-2 flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => goToStep(2)}
                            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] cursor-pointer"
                          >
                            <ArrowLeft size={15} strokeWidth={1.75} />
                            <span>Back</span>
                          </button>

                          <button
                            type="submit"
                            disabled={status === "submitting"}
                            style={{
                              background: "var(--surface-accent)",
                              color: "var(--surface-accent-fg)",
                            }}
                            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium hover:brightness-110 disabled:opacity-60 active:scale-[0.98] transition-[transform,filter,opacity] duration-150 cursor-pointer"
                          >
                            <span>
                              {status === "submitting"
                                ? "Sending..."
                                : "Send message"}
                            </span>
                            <Send size={14} strokeWidth={1.85} />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Compact single-row colophon (avoids repeating Giant CTA on /contact itself) */}
      <footer
        style={{ borderColor: "var(--surface-border)" }}
        className="w-full border-t"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--surface-muted)]">
          <span className="font-mono tabular-nums">
            © 2026 Kean Gabriel Salvahan
          </span>
          <div className="flex items-center gap-6">
            <TransitionLink
              href="/"
              transitionLabel="Home"
              className="hover:text-[var(--surface-ink)] transition-colors duration-150"
            >
              Home
            </TransitionLink>
            <TransitionLink
              href="/about"
              transitionLabel="About"
              className="hover:text-[var(--surface-ink)] transition-colors duration-150"
            >
              About
            </TransitionLink>
          </div>
        </div>
      </footer>
    </div>
  );
};

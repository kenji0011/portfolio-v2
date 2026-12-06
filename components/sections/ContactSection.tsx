"use client";

import React, { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Loader2,
  AlertCircle,
} from "lucide-react";

const CONTACT_EMAIL = "keangabriel101@gmail.com";

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setSendError(false);
    try {
      const res = await fetch("https://formspree.io/f/mlgwvglr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formState),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 4000);
      } else {
        setSendError(true);
        setTimeout(() => setSendError(false), 4000);
      }
    } catch {
      setSendError(true);
      setTimeout(() => setSendError(false), 4000);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left — Left-aligned intro and direct contact channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-[30px] font-semibold tracking-[-0.02em] leading-[1.15] text-[var(--text-base)]">
              Get in touch
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              I’m currently open to On-the-Job Training (OJT), internship roles,
              and collaborative projects in data analytics, quality assurance
              (QA), and automation. Reach out directly or send a note here and
              I’ll get back to you.
            </p>
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="divide-y border-t border-b text-sm"
          >
            {/* Email with in-place blurred Copy/Copied button */}
            <div
              style={{ borderColor: "var(--border-subtle)" }}
              className="py-3.5 flex items-center justify-between gap-3"
            >
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2.5 min-w-0 text-[var(--text-secondary)] hover:text-[var(--text-base)] transition-colors"
              >
                <Mail
                  size={16}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--text-muted)]"
                />
                <span className="truncate font-mono text-xs sm:text-[13px]">
                  {CONTACT_EMAIL}
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copiedEmail ? "Email copied" : "Copy email address"}
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
                className="min-h-[34px] relative after:absolute after:-inset-1 after:content-[''] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color,color] duration-150 shrink-0 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="inline-grid grid-cols-1 grid-rows-1 place-items-center"
                >
                  <Copy
                    size={13}
                    strokeWidth={1.75}
                    className={`col-start-1 row-start-1 transition-[transform,opacity,filter] duration-150 ease-out ${
                      !copiedEmail
                        ? "opacity-100 scale-100 blur-0"
                        : "opacity-0 scale-[0.84] blur-[2px]"
                    }`}
                  />
                  <Check
                    size={13}
                    strokeWidth={1.75}
                    style={{ color: "var(--status-success)" }}
                    className={`col-start-1 row-start-1 transition-[transform,opacity,filter] duration-150 ease-out ${
                      copiedEmail
                        ? "opacity-100 scale-100 blur-0"
                        : "opacity-0 scale-[0.84] blur-[2px]"
                    }`}
                  />
                </span>
                <span className="inline-grid grid-cols-1 grid-rows-1 text-left">
                  <span
                    aria-hidden={copiedEmail}
                    className={`col-start-1 row-start-1 transition-opacity duration-150 ${
                      !copiedEmail
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    }`}
                  >
                    Copy
                  </span>
                  <span
                    aria-hidden={!copiedEmail}
                    className={`col-start-1 row-start-1 transition-opacity duration-150 ${
                      copiedEmail
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    }`}
                  >
                    Copied
                  </span>
                </span>
              </button>
            </div>

            {/* Phone */}
            <div
              style={{ borderColor: "var(--border-subtle)" }}
              className="py-3.5 flex items-center gap-2.5"
            >
              <a
                href="tel:+639205815366"
                className="inline-flex items-center gap-2.5 text-[var(--text-secondary)] hover:text-[var(--text-base)] transition-colors"
              >
                <Phone
                  size={16}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--text-muted)]"
                />
                <span className="font-mono text-xs sm:text-[13px] tabular-nums">
                  +63 920 581 5366
                </span>
              </a>
            </div>

            {/* Location (plain non-link metadata) */}
            <div
              style={{ borderColor: "var(--border-subtle)" }}
              className="py-3.5 flex items-center gap-2.5 text-[var(--text-secondary)]"
            >
              <MapPin
                size={16}
                strokeWidth={1.75}
                className="shrink-0 text-[var(--text-muted)]"
              />
              <span className="text-[13px]">Laguna, Philippines</span>
            </div>
          </div>

          {/* External profiles */}
          <div className="flex flex-wrap gap-2.5">
            <a
              href="https://github.com/kenji0011"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                boxShadow: "var(--shadow-card)",
              }}
              className="min-h-[40px] inline-flex items-center gap-2 text-xs font-medium border px-4 py-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color,color] duration-150"
            >
              <Github size={15} strokeWidth={1.75} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/salvahan-kean-gabriel-e-06760537b"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                boxShadow: "var(--shadow-card)",
              }}
              className="min-h-[40px] inline-flex items-center gap-2 text-xs font-medium border px-4 py-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color,color] duration-150"
            >
              <Linkedin size={15} strokeWidth={1.75} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right — Accessible form with explicit labels above inputs */}
        <div
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-card)",
          }}
          className="lg:col-span-7 rounded-2xl border p-6 sm:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-[var(--text-base)]"
              >
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Alex Rivera"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                style={{
                  background: "var(--bg-subtle)",
                  borderColor: "var(--border-color)",
                }}
                className="w-full min-h-[44px] border rounded-xl px-4 py-2.5 text-sm text-[var(--text-base)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-150"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[var(--text-base)]"
              >
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="e.g. alex@company.com"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                style={{
                  background: "var(--bg-subtle)",
                  borderColor: "var(--border-color)",
                }}
                className="w-full min-h-[44px] border rounded-xl px-4 py-2.5 text-sm text-[var(--text-base)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-150"
              />
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[var(--text-base)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Share details about the OJT role, internship, or project…"
                required
                rows={4}
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                style={{
                  background: "var(--bg-subtle)",
                  borderColor: "var(--border-color)",
                }}
                className="w-full border rounded-xl px-4 py-3 text-sm text-[var(--text-base)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-150 resize-y"
              />
            </div>

            {/* Submit button with explicit loading/success/error feedback */}
            <div className="pt-1">
              <button
                type="submit"
                disabled={sending}
                style={
                  submitted
                    ? {
                        background: "var(--status-success)",
                        color: "var(--status-success-fg)",
                      }
                    : sendError
                    ? {
                        background: "var(--status-danger)",
                        color: "var(--status-danger-fg)",
                      }
                    : {
                        background: "var(--accent)",
                        color: "var(--accent-fg)",
                      }
                }
                className="w-full min-h-[48px] flex items-center justify-center gap-2 px-6 py-3 font-medium text-[15px] rounded-xl hover:brightness-110 active:scale-[0.97] transition-[transform,filter,background-color] duration-150 cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
              >
                {sending ? (
                  <>
                    <Loader2
                      size={16}
                      strokeWidth={1.75}
                      className="animate-spin"
                    />
                    <span>Sending message…</span>
                  </>
                ) : submitted ? (
                  <>
                    <Check size={16} strokeWidth={1.75} />
                    <span>Message sent</span>
                  </>
                ) : sendError ? (
                  <>
                    <AlertCircle size={16} strokeWidth={1.75} />
                    <span>Unable to send — please retry</span>
                  </>
                ) : (
                  <>
                    <Send size={16} strokeWidth={1.75} />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

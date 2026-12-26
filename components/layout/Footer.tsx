"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EditorialRollText } from "@/components/ui/EditorialRollText";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { EASE_EDITORIAL } from "@/lib/animations";

const EMAIL_ADDRESS = "keangabriel101@gmail.com";

const NAV_LINKS = [
  { href: "/", label: "Home", transitionLabel: "Home" },
  { href: "/#work", label: "Work", transitionLabel: "Selected Work" },
  { href: "/about", label: "About", transitionLabel: "About" },
  { href: "/contact", label: "Contact", transitionLabel: "Contact" },
] as const;

const CONNECT_LINKS = [
  { href: "https://github.com/kenji0011", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/salvahan-kean-gabriel-e-06760537b",
    label: "LinkedIn",
  },
  { href: "/Salvahan_Resume.pdf", label: "Resume" },
] as const;

const FIRST_NAME = Array.from("Kean");
const LAST_NAME = Array.from("Salvahan");

export const Footer: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const isWordmarkInView = useInView(wordmarkRef, {
    once: true,
    amount: "some",
  });

  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Scroll-linked lock-in: both halves glide gently together into one fused editorial mark
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const firstWordX = useTransform(scrollYProgress, [0, 1], [-26, 0]);
  const lastWordX = useTransform(scrollYProgress, [0, 1], [26, 0]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const handleStagePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const handleBackToTop = () => {
    scrollTo(0, { immediate: Boolean(prefersReducedMotion) });
  };

  return (
    <footer
      ref={footerRef}
      data-band="primary"
      onMouseMove={handleStagePointerMove}
      className="editorial-glow-card relative w-full min-h-[100svh] flex flex-col justify-between overflow-x-clip"
    >
      {/* Zone 1: Ultra-Minimal Borderless Top Split */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-32 [@media(max-height:520px)]:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-12 [@media(max-height:520px)]:gap-8 items-start">
          {/* Left: Concise Editorial Prompt + 2 Restrained Triggers */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.08] tracking-[-0.032em] font-semibold text-[var(--surface-ink)] max-w-lg">
              <span>Let’s build </span>
              <em className="font-serif-editorial italic font-light">
                something lasting.
              </em>
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <TransitionLink
                href="/contact"
                transitionLabel="Contact"
                style={{
                  background: "var(--surface-pill-bg)",
                  color: "var(--surface-pill-fg)",
                }}
                className="group min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-[transform,opacity] duration-150"
              >
                <span>Get in touch</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.85}
                  className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </TransitionLink>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy ${EMAIL_ADDRESS}`}
                style={{ borderColor: "var(--surface-border-strong)" }}
                className="group min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs sm:text-sm font-medium text-[var(--surface-ink)] hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] active:scale-[0.98] transition-[transform,color,border-color] duration-150 cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -4 }
                      }
                      transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                      style={{ color: "var(--status-success)" }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check size={14} strokeWidth={2} />
                      <span>Email copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -4 }
                      }
                      transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                      className="inline-flex items-center gap-2"
                    >
                      <span>{EMAIL_ADDRESS}</span>
                      <Copy
                        size={13}
                        strokeWidth={1.75}
                        className="text-[var(--surface-muted)] group-hover:text-[var(--surface-accent)] transition-colors duration-150"
                      />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Right: 2 Sparse, Borderless Minimal Columns */}
          <div className="lg:col-span-5 flex flex-wrap gap-16 sm:gap-24 lg:justify-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--surface-muted)] mb-4">
                Index
              </p>
              <nav aria-label="Footer navigation" className="flex flex-col">
                {NAV_LINKS.map((item) => (
                  <TransitionLink
                    key={item.href}
                    href={item.href}
                    transitionLabel={item.transitionLabel}
                    className="group min-h-[38px] inline-flex items-center text-sm sm:text-[15px] font-medium text-[var(--surface-ink)]"
                  >
                    <EditorialRollText text={item.label} />
                  </TransitionLink>
                ))}
              </nav>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--surface-muted)] mb-4">
                Connect
              </p>
              <div className="flex flex-col">
                {CONNECT_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group min-h-[38px] inline-flex items-center text-sm sm:text-[15px] font-medium text-[var(--surface-ink)]"
                  >
                    <EditorialRollText text={item.label} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Zone 2: Intentional Negative-Space Void */}
      <div
        aria-hidden="true"
        className="flex-1 min-h-[6vh] sm:min-h-[12vh] [@media(max-height:520px)]:min-h-6"
      />

      {/* Zone 3: Whisper Colophon + Full-Viewport Fused "KeanSalvahan" Typographic Finale */}
      <div ref={wordmarkRef} className="relative z-10 w-full pb-4 sm:pb-8">
        {/* Hairline + Micro Colophon aligned to the 1440px grid */}
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div
            style={{ background: "var(--surface-border)" }}
            className="h-px w-full overflow-hidden"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={
                isWordmarkInView || prefersReducedMotion
                  ? { scaleX: 1 }
                  : { scaleX: 0 }
              }
              transition={{
                duration: 0.9,
                delay: 0.12,
                ease: EASE_EDITORIAL,
              }}
              style={{ background: "var(--surface-accent)" }}
              className="h-full w-full origin-left opacity-55"
            />
          </div>

          <div className="pt-4 pb-5 sm:pb-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--surface-muted)]">
            <span className="font-mono tabular-nums text-[var(--surface-secondary)]">
              © 2026 Kean Gabriel Salvahan
            </span>

            <button
              type="button"
              onClick={handleBackToTop}
              className="group min-h-[40px] inline-flex items-center gap-2 font-medium text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] transition-colors duration-150 cursor-pointer"
            >
              <EditorialRollText text="Back to top" />
              <ArrowUp
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[var(--surface-accent)]"
              />
            </button>
          </div>
        </div>

        {/* Full-Viewport Edge-to-Edge Fused Editorial Wordmark: Kean(Sans) + Salvahan(Newsreader Light Italic) */}
        <div className="w-full px-3 sm:px-6 lg:px-10">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: wordmarkY }}
            className="w-full select-none"
          >
            <span className="sr-only">Kean Salvahan</span>

            <div
              aria-hidden="true"
              className="w-full flex flex-nowrap items-baseline justify-center whitespace-nowrap text-[clamp(2.15rem,14.2vw,21rem)] [@media(max-height:520px)]:text-[clamp(2.15rem,9vw,7rem)] leading-[0.86] text-[var(--surface-ink)]"
            >
              {/* Crisp Upright Geist Sans Semibold: "Kean" */}
              <motion.span
                style={prefersReducedMotion ? undefined : { x: firstWordX }}
                className="inline-flex items-baseline font-semibold tracking-[-0.042em]"
              >
                {FIRST_NAME.map((char, idx) => (
                  <span
                    key={`first-${idx}`}
                    className="inline-block overflow-hidden py-[0.14em] -my-[0.14em]"
                  >
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { y: "108%", opacity: 0.001 }
                      }
                      animate={
                        isWordmarkInView || prefersReducedMotion
                          ? { y: "0%", opacity: 1 }
                          : { y: "108%", opacity: 0.001 }
                      }
                      transition={{
                        duration: 0.7,
                        delay: idx * 0.026,
                        ease: EASE_EDITORIAL,
                      }}
                      className="inline-block"
                    >
                      <span className="footer-wordmark-glyph">{char}</span>
                    </motion.span>
                  </span>
                ))}
              </motion.span>

              {/* High-Contrast Sweeping Newsreader Light Italic fused directly onto "Kean" */}
              <motion.span
                style={prefersReducedMotion ? undefined : { x: lastWordX }}
                className="inline-flex items-baseline font-serif-editorial italic font-light tracking-[-0.028em] -ml-[0.015em]"
              >
                {LAST_NAME.map((char, idx) => (
                  <span
                    key={`last-${idx}`}
                    className="inline-block overflow-hidden py-[0.14em] -my-[0.14em] pr-[0.04em] -mr-[0.04em]"
                  >
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { y: "108%", opacity: 0.001 }
                      }
                      animate={
                        isWordmarkInView || prefersReducedMotion
                          ? { y: "0%", opacity: 1 }
                          : { y: "108%", opacity: 0.001 }
                      }
                      transition={{
                        duration: 0.74,
                        delay: (FIRST_NAME.length + idx) * 0.026,
                        ease: EASE_EDITORIAL,
                      }}
                      className="inline-block"
                    >
                      <span className="footer-wordmark-glyph">{char}</span>
                    </motion.span>
                  </span>
                ))}
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

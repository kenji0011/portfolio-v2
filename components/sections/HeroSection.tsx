"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { heroItem, heroStagger, EASE_OUT } from "@/lib/animations";

type HeroSectionProps = {
  isDark: boolean;
  isNameInNav: boolean;
  onNameScrolledChange: (scrolled: boolean) => void;
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  isDark,
  isNameInNav,
  onNameScrolledChange,
}) => {
  const nameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkPosition = () => {
      if (!nameRef.current) return;
      const rect = nameRef.current.getBoundingClientRect();
      // Transition name into navbar once the hero heading reaches the navbar bar
      onNameScrolledChange(rect.top <= 76);
    };

    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, [onNameScrolledChange]);

  return (
    <section
      id="about"
      className="min-h-[68dvh] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-16 pt-4 pb-6"
    >
      {/* Text side */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={heroStagger}
        className="flex-1 space-y-6 max-w-2xl"
      >
        {/* Main Headings */}
        <div className="space-y-3.5">
          <motion.div ref={nameRef} variants={heroItem}>
            <h1
              style={{ fontSize: "clamp(2.5rem, 5.8vw, 4.15rem)" }}
              className={`font-semibold tracking-[-0.03em] leading-[1.03] text-[var(--text-base)] transition-[transform,opacity] duration-200 ease-out ${
                isNameInNav
                  ? "opacity-0 -translate-y-2.5"
                  : "opacity-100 translate-y-0"
              }`}
            >
              Kean Salvahan
            </h1>
          </motion.div>

          <motion.p
            variants={heroItem}
            className="text-lg sm:text-[22px] font-medium tracking-[-0.015em] leading-[1.3] text-[var(--text-secondary)]"
          >
            Data analytics, quality assurance &amp; test automation
          </motion.p>
        </div>

        {/* Bio Paragraph */}
        <motion.p
          variants={heroItem}
          className="text-[15px] sm:text-base font-normal leading-[1.7] text-[var(--text-secondary)] max-w-xl"
        >
          I’m an Intelligent Systems Computer Science student specializing in
          data analytics with an active focus on quality assurance and
          automation. Experienced in auditing data integrity, mapping system
          workflows, and building with SQL, PostgreSQL, and Python — currently
          seeking an On-the-Job Training (OJT) role to contribute my analytical
          foundation and grow in technical testing.
        </motion.p>

        {/* Action Buttons — one deliberate primary CTA + clear secondary actions */}
        <motion.div
          variants={heroItem}
          className="pt-2 flex gap-3 flex-wrap items-center"
        >
          <a
            href="#projects"
            style={{
              background: "var(--accent)",
              color: "var(--accent-fg)",
            }}
            className="min-h-[48px] sm:min-h-[52px] px-6 sm:px-7 inline-flex items-center justify-center rounded-xl font-medium text-[15px] hover:brightness-110 active:scale-[0.97] transition-[transform,filter] duration-150 cursor-pointer"
          >
            Explore projects
          </a>
          <a
            href="#contact"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
            className="min-h-[48px] sm:min-h-[52px] px-6 inline-flex items-center justify-center rounded-xl font-medium text-[15px] border text-[var(--text-base)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color] duration-150 cursor-pointer"
          >
            Send a message
          </a>
          <a
            href="/Salvahan_Resume.pdf"
            download="Salvahan_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              borderColor: "var(--border-color)",
            }}
            className="min-h-[48px] sm:min-h-[52px] px-5 inline-flex items-center justify-center gap-2 rounded-xl font-medium text-[15px] border bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150 cursor-pointer"
          >
            <Download size={16} strokeWidth={1.75} />
            Download resume
          </a>
        </motion.div>

        {/* Social Links Row */}
        <motion.div
          variants={heroItem}
          className="flex items-center gap-2.5 pt-1"
        >
          <a
            href="https://github.com/kenji0011"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
            className="h-10 w-10 inline-flex items-center justify-center border rounded-lg text-[var(--text-muted)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150"
            aria-label="GitHub profile"
          >
            <Github size={17} strokeWidth={1.75} />
          </a>
          <a
            href="https://www.linkedin.com/in/salvahan-kean-gabriel-e-06760537b"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
            className="h-10 w-10 inline-flex items-center justify-center border rounded-lg text-[var(--text-muted)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={17} strokeWidth={1.75} />
          </a>
          <a
            href="mailto:keangabriel101@gmail.com"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
            className="h-10 w-10 inline-flex items-center justify-center border rounded-lg text-[var(--text-muted)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150"
            aria-label="Email Kean Salvahan"
          >
            <Mail size={17} strokeWidth={1.75} />
          </a>
        </motion.div>
      </motion.div>

      {/* Photo side — Concentric Frame (outer 16px = inner 10px + 6px padding) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.28, ease: EASE_OUT }}
        className="shrink-0 relative my-2 lg:my-0 self-center lg:self-auto"
      >
        <div
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-card)",
          }}
          className="p-1.5 rounded-2xl border"
        >
          <div
            style={{ background: "var(--bg-subtle)" }}
            className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-[308px] lg:h-[308px] rounded-[10px] overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isDark ? "dark-photo" : "light-photo"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="absolute inset-0"
              >
                <Image
                  src={
                    isDark
                      ? "/images/profile/pogiko.jpg"
                      : "/images/profile/pogiko2.jpg"
                  }
                  alt="Kean Salvahan"
                  fill
                  sizes="(max-width: 640px) 240px, (max-width: 1024px) 288px, 308px"
                  priority
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

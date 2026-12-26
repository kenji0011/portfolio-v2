"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { MaskedText } from "@/components/ui/MaskedText";
import { EditorialRollText } from "@/components/ui/EditorialRollText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { GithubActivitySection } from "@/components/sections/GithubActivitySection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { Footer } from "@/components/layout/Footer";
import { ContributionDay } from "@/lib/github";
import { EASE_EDITORIAL, VIEWPORT_CONFIG } from "@/lib/animations";

const EXPERTISE_AREAS = [
  {
    title: "AI Engineering",
    desc: "Building with AI-native workflows, local models, and computer vision to prototype and ship full systems faster.",
    projects: [
      { slug: "koma-booth", label: "KOMA Booth" },
      { slug: "kasangkap-hunt-chefbot", label: "Chefbot" },
    ],
  },
  {
    title: "Data & Databases",
    desc: "Modeling uncertainty, designing clean relational PostgreSQL and SQLite schemas, and turning messy datasets into clear tools.",
    projects: [
      { slug: "medical-center-bank", label: "Medical Center Bank" },
      { slug: "berong-e-learning", label: "Berong E-Learning" },
    ],
  },
  {
    title: "Web & Mobile",
    desc: "Crafting responsive Next.js and React interfaces, browser Canvas studios, and offline-first Flutter + Rust apps.",
    projects: [
      { slug: "koma-booth", label: "KOMA Booth" },
      { slug: "tempo-fitness-tracker", label: "Tempo" },
    ],
  },
  {
    title: "QA & Automation",
    desc: "Catching edge cases early through AI-assisted automated testing, hands-on walkthroughs, and cross-device verification before release.",
    projects: [
      { slug: "koma-booth", label: "KOMA Booth" },
      { slug: "medical-center-bank", label: "Medical Center Bank" },
    ],
  },
] as const;

const FAQS = [
  {
    q: "What areas of software engineering do you focus on?",
    a: "Data analytics, relational database design, quality assurance, and full-stack web and mobile development using Python, SQL, PostgreSQL, TypeScript, Next.js, Flutter, and Rust.",
  },
  {
    q: "How does your analytics background shape how you build applications?",
    a: "Every interface starts from the data model and failure boundaries. Auditing schemas, edge inputs, and state transitions early prevents brittle UI workarounds later.",
  },
  {
    q: "How do you approach testing and verification?",
    a: "I pair hands-on edge-case checks with AI-assisted automated testing and live browser verification so critical flows like exports, offline storage, responsive layouts, and form validation hold up across changes.",
  },
  {
    q: "Do you build both client-side tools and backend data systems?",
    a: "Yes. Recent builds span zero-server browser apps (KOMA Booth with Canvas, WebRTC, and MediaPipe), offline Flutter + Rust/SQLite mobile apps (Tempo), and PostgreSQL-backed platforms (Berong E-Learning).",
  },
  {
    q: "What tools are in your daily engineering environment?",
    a: "Antigravity, VS Code, Git/GitHub, PostgreSQL, Python (Pandas, NumPy), Next.js/React, Tailwind CSS, Flutter, and Figma.",
  },
] as const;

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Dig in",
    desc: "I start by poking at the real problem, looking at the data, and figuring out what actually matters before writing a single line.",
  },
  {
    num: "02",
    title: "Build",
    desc: "I prototype fast with AI-assisted workflows and clean code, keeping things simple, responsive, and easy to change as ideas evolve.",
  },
  {
    num: "03",
    title: "Test & ship",
    desc: "Before calling anything done, I click through every flow, check edge cases across devices, and make sure it feels right in real use.",
  },
] as const;

type AboutPageViewProps = {
  initialContributions: ContributionDay[];
};

export const AboutPageView: React.FC<AboutPageViewProps> = ({
  initialContributions,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const processRailRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: processProgress } = useScroll({
    target: processRailRef,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <>
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* Band 1: Secondary (Warm Stone default / Obsidian flipped) — About Hero */}
        <section
          data-band="secondary"
          className="relative w-full pt-28 sm:pt-32 pb-20 sm:pb-28"
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <h1 className="editorial-display text-[var(--surface-ink)]">
              <MaskedText trigger="mount" delay={0.04}>
                <span>About </span>
                <em className="font-serif-editorial italic font-normal">
                  Kean
                </em>
              </MaskedText>
            </h1>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              {/* Outdoor Portrait (zero overlay text) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE_EDITORIAL }}
                className="lg:col-span-5"
              >
                <div
                  style={{
                    background: "var(--surface-elevated)",
                    borderColor: "var(--surface-border)",
                  }}
                  className="relative w-full max-w-[420px] aspect-[4/5] border overflow-hidden"
                >
                  <Image
                    src="/images/profile/pogiko.jpg"
                    alt="Kean Gabriel Salvahan outdoors"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                </div>
              </motion.div>

              {/* Editorial Bio & Metadata */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: EASE_EDITORIAL }}
                className="lg:col-span-7 space-y-8 max-w-2xl"
              >
                <p className="text-xl sm:text-2xl leading-[1.45] tracking-[-0.015em] font-normal text-[var(--surface-secondary)]">
                  I’m{" "}
                  <strong className="font-semibold text-[var(--surface-ink)]">
                    Kean Gabriel Salvahan
                  </strong>
                  , an Intelligent Systems Computer Science student based in
                  Laguna, Philippines, building reliable software at the
                  intersection of{" "}
                  <span className="font-medium text-[var(--surface-ink)]">
                    data analytics
                  </span>
                  ,{" "}
                  <span className="font-medium text-[var(--surface-ink)]">
                    quality assurance
                  </span>
                  , and{" "}
                  <span className="font-medium text-[var(--surface-ink)]">
                    modern frontend craft
                  </span>
                  .
                </p>

                <p className="text-base leading-[1.72] font-normal text-[var(--surface-secondary)]">
                  I take an{" "}
                  <span className="font-medium text-[var(--surface-ink)]">
                    AI-native approach
                  </span>{" "}
                  to software engineering, combining AI-assisted development
                  workflows with strong fundamentals in data modeling, system
                  design, and automated testing to architect, verify, and ship
                  web, mobile, and data-driven systems across different stacks.
                </p>

                <dl
                  style={{ borderColor: "var(--surface-border)" }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t"
                >
                  <div>
                    <dt className="text-xs font-mono text-[var(--surface-muted)]">
                      Education
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--surface-ink)]">
                      BS Computer Science, Intelligent Systems
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-mono text-[var(--surface-muted)]">
                      Location
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--surface-ink)]">
                      Laguna, Philippines
                    </dd>
                  </div>
                </dl>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="/Salvahan_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: "var(--surface-pill-bg)",
                      color: "var(--surface-pill-fg)",
                    }}
                    className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-[transform,opacity] duration-150"
                  >
                    <span>Download resume</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>

                  <TransitionLink
                    href="/contact"
                    transitionLabel="Contact"
                    style={{ borderColor: "var(--surface-border-strong)" }}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium text-[var(--surface-ink)] hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] transition-colors duration-150"
                  >
                    <span>Start a conversation</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </TransitionLink>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Band 2: Primary — Live GitHub Activity & Full 25-Tool Tech Stack */}
        <section
          data-band="primary"
          className="relative w-full py-24 sm:py-32"
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20 sm:space-y-24">
            <GithubActivitySection initialContributions={initialContributions} />
            <TechStackSection />
          </div>
        </section>

        {/* Band 3: Secondary — Clean Borderless Editorial Areas of Expertise */}
        <section
          data-band="secondary"
          className="relative w-full py-24 sm:py-32"
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
            <h2 className="editorial-display text-[var(--surface-ink)]">
              <MaskedText>
                <span>Areas of </span>
                <em className="font-serif-editorial italic font-light">
                  expertise
                </em>
              </MaskedText>
            </h2>

            <div
              style={{ borderColor: "var(--surface-border)" }}
              className="border-t divide-y divide-[var(--surface-border)]"
            >
              {EXPERTISE_AREAS.map((area, idx) => (
                <motion.div
                  key={area.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  className={`group grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-baseline ${
                    idx === EXPERTISE_AREAS.length - 1
                      ? "pt-7 sm:pt-9 pb-2"
                      : "pt-7 sm:pt-9 pb-10 sm:pb-14"
                  }`}
                >
                  <h3 className="lg:col-span-4 text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold tracking-[-0.03em] text-[var(--surface-ink)]">
                    <EditorialRollText text={area.title} />
                  </h3>

                  <p className="lg:col-span-5 text-[15px] sm:text-base leading-[1.68] font-normal text-[var(--surface-secondary)] max-w-[48ch]">
                    {area.desc}
                  </p>

                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-x-5 gap-y-2 pt-1 lg:pt-0">
                    {area.projects.map((proj) => (
                      <TransitionLink
                        key={proj.slug}
                        href={`/work/${proj.slug}`}
                        transitionLabel={proj.label}
                        className="min-h-[36px] inline-flex items-center gap-1 text-sm font-medium text-[var(--surface-ink)] hover:text-[var(--surface-accent)] editorial-link transition-colors duration-150"
                      >
                        <span>{proj.label}</span>
                        <ArrowUpRight size={14} strokeWidth={1.8} />
                      </TransitionLink>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Band 4: Primary — Working Style FAQs (Single-Open Hairline Accordion) */}
        <section
          data-band="primary"
          className="relative w-full py-24 sm:py-32"
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <h2 className="editorial-heading text-[var(--surface-ink)]">
                  <MaskedText>
                    <span>Common </span>
                    <em className="font-serif-editorial italic font-normal">
                      questions
                    </em>
                  </MaskedText>
                </h2>
              </div>

              <div
                style={{ borderColor: "var(--surface-border)" }}
                className="lg:col-span-8 border-t border-b divide-y divide-[var(--surface-border)]"
              >
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqIndex((prev) => (prev === idx ? null : idx))
                        }
                        className="w-full min-h-[64px] py-5 sm:py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                      >
                        <span className="text-base sm:text-lg font-medium tracking-[-0.015em] text-[var(--surface-ink)] group-hover:text-[var(--surface-accent)] transition-colors duration-150">
                          {item.q}
                        </span>
                        <span
                          style={{ borderColor: "var(--surface-border-strong)" }}
                          className="h-9 w-9 inline-flex items-center justify-center border text-[var(--surface-secondary)] group-hover:border-[var(--surface-accent)] group-hover:text-[var(--surface-accent)] transition-colors duration-150 shrink-0"
                        >
                          {isOpen ? (
                            <Minus size={15} strokeWidth={1.75} />
                          ) : (
                            <Plus size={15} strokeWidth={1.75} />
                          )}
                        </span>
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-6 pr-8 text-sm sm:text-base leading-[1.7] text-[var(--surface-secondary)] max-w-2xl">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Band 5: Secondary — "How I work" Sticky Editorial Flow (Zero Pills, Zero Redundancy) */}
        <section
          data-band="secondary"
          className="relative w-full py-24 sm:py-32 lg:py-36"
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <h2 className="editorial-display text-[var(--surface-ink)]">
                  <MaskedText>
                    <span>How I </span>
                    <em className="font-serif-editorial italic font-normal">
                      work
                    </em>
                  </MaskedText>
                </h2>
              </div>

              <div
                ref={processRailRef}
                className="relative lg:col-span-8 pl-6 sm:pl-10"
              >
                {/* Whisper-thin scroll-linked vertical progress rail */}
                <div
                  aria-hidden="true"
                  style={{ background: "var(--surface-border)" }}
                  className="absolute left-0 top-2 bottom-2 w-px overflow-hidden"
                >
                  <motion.div
                    style={{
                      background: "var(--surface-accent)",
                      scaleY: prefersReducedMotion ? 1 : processProgress,
                    }}
                    className="w-full h-full origin-top"
                  />
                </div>

                <div className="divide-y divide-[var(--surface-border)]">
                  {PROCESS_STEPS.map((item, idx) => (
                    <motion.article
                      key={item.title}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 18 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.08,
                        ease: EASE_EDITORIAL,
                      }}
                      className={`group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline ${
                        idx === 0
                          ? "pt-1 pb-12 sm:pb-16"
                          : idx === PROCESS_STEPS.length - 1
                            ? "pt-12 sm:pt-16 pb-2"
                            : "py-12 sm:py-16"
                      }`}
                    >
                      <span className="sm:col-span-2 font-serif-editorial italic font-light text-3xl sm:text-4xl text-[var(--surface-muted)] tabular-nums transition-colors duration-200 group-hover:text-[var(--surface-accent)]">
                        {item.num}
                      </span>

                      <div className="sm:col-span-10 space-y-3">
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-[var(--surface-ink)]">
                          {item.title}
                        </h3>
                        <p className="text-[15px] sm:text-base lg:text-[17px] leading-[1.7] font-normal text-[var(--surface-secondary)] max-w-[52ch]">
                          {item.desc}
                        </p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Band 6: Primary — Shared Giant "Let's talk" Footer */}
      <Footer />
    </>
  );
};

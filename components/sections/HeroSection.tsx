"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MaskedText } from "@/components/ui/MaskedText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { techStackRows } from "@/data/tech-stack";
import { TechItem } from "@/types/portfolio";
import { EASE_EDITORIAL } from "@/lib/animations";

const DARK_INVERT_ICONS = new Set(["nextjs", "github"]);
const DARK_HUE_INVERT_ICONS = new Set(["pandas"]);

function getBandIconClass(icon: string): string {
  if (DARK_INVERT_ICONS.has(icon)) return "band-invert-icon";
  if (DARK_HUE_INVERT_ICONS.has(icon)) return "band-hue-invert-icon";
  return "";
}

function getTechIconSrc(tech: TechItem): string {
  if (tech.customIcon) return tech.customIcon;
  return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-original.svg`;
}

function handleDeviconFallback(
  e: React.SyntheticEvent<HTMLImageElement>,
  tech: TechItem
) {
  if (tech.customIcon) return;
  const img = e.currentTarget;
  if (img.dataset.fallback === "1") return;
  img.dataset.fallback = "1";
  img.src = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-plain.svg`;
}

const ALL_TECH_ITEMS: TechItem[] = techStackRows.flatMap((row) => row.items);

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const isMarqueeInView = useInView(marqueeRef, {
    margin: "120px 0px 120px 0px",
  });

  const { scrollYProgress } = useScroll({
    target: portraitWrapRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section
      data-band="primary"
      className="relative w-full pt-24 sm:pt-28 lg:pt-32 flex flex-col justify-between min-h-[min(85svh,760px)]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Editorial Display Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <h1 className="editorial-display text-[var(--surface-ink)]">
              <MaskedText trigger="mount" delay={0.05}>
                Data systems
              </MaskedText>
              <MaskedText trigger="mount" delay={0.14}>
                <span>and </span>
                <em className="font-serif-editorial italic font-normal">
                  crafted software
                </em>
              </MaskedText>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-7 sm:mt-9 max-w-xl text-base sm:text-lg leading-[1.68] font-normal text-[var(--surface-secondary)]"
            >
              <strong className="font-semibold text-[var(--surface-ink)]">
                Kean Gabriel Salvahan
              </strong>
              , Computer Science student focused on{" "}
              <span className="font-medium text-[var(--surface-ink)]">
                data analytics
              </span>
              ,{" "}
              <span className="font-medium text-[var(--surface-ink)]">
                quality assurance
              </span>
              , and verifiable{" "}
              <span className="font-medium text-[var(--surface-ink)]">
                web and mobile software
              </span>
              .
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: EASE_EDITORIAL }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-5"
            >
              <button
                type="button"
                onClick={() => scrollTo("#work", { offset: -64 })}
                style={{
                  background: "var(--surface-pill-bg)",
                  color: "var(--surface-pill-fg)",
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-[transform,opacity] duration-150 cursor-pointer"
              >
                <span>Selected work</span>
                <ArrowDown size={15} strokeWidth={1.8} />
              </button>

              <a
                href="/Salvahan_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{ borderColor: "var(--surface-border-strong)" }}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border text-sm font-medium text-[var(--surface-ink)] hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] transition-colors duration-150"
              >
                <span>Resume</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </a>

              <TransitionLink
                href="/about"
                transitionLabel="About"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-sm font-medium text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] editorial-link transition-colors duration-150"
              >
                <span>About me</span>
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </TransitionLink>
            </motion.div>
          </div>

          {/* Sharp-edged Outdoor Editorial Portrait (zero overlaid text) */}
          <motion.div
            ref={portraitWrapRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <div
              style={{
                background: "var(--surface-elevated)",
                borderColor: "var(--surface-border)",
              }}
              className="relative w-full max-w-[380px] sm:max-w-[420px] lg:ml-auto aspect-[4/5] max-h-[460px] overflow-hidden border"
            >
              <motion.div
                style={prefersReducedMotion ? undefined : { y: portraitY }}
                className="relative w-full h-[112%] -top-[6%]"
              >
                <Image
                  src="/images/profile/pogiko.jpg"
                  alt="Kean Gabriel Salvahan outdoors"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Bleed Tech Stack Marquee (includes Google Antigravity, zero dot separators) */}
      <div
        ref={marqueeRef}
        style={{ borderColor: "var(--surface-border)" }}
        className={`w-full border-t py-4 sm:py-5 ${
          isMarqueeInView ? "" : "marquee-offscreen"
        }`}
      >
        {prefersReducedMotion ? (
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center gap-x-7 gap-y-3">
            {ALL_TECH_ITEMS.map((tech) => (
              <div
                key={tech.name}
                className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[var(--surface-secondary)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getTechIconSrc(tech)}
                  alt={tech.name}
                  width={18}
                  height={18}
                  loading={tech.customIcon ? "eager" : "lazy"}
                  className={getBandIconClass(tech.icon)}
                  onError={(e) => handleDeviconFallback(e, tech)}
                />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        ) : (
          <div
            className="marquee-pause relative overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
            }}
          >
            <div
              style={
                { "--marquee-duration": "46s" } as React.CSSProperties
              }
              className="flex items-center gap-9 sm:gap-11 w-max marquee-track-left"
            >
              {[...ALL_TECH_ITEMS, ...ALL_TECH_ITEMS].map((tech, idx) => (
                <div
                  key={`${tech.name}-${idx}`}
                  className="shrink-0 inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-[var(--surface-secondary)] select-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getTechIconSrc(tech)}
                    alt={idx < ALL_TECH_ITEMS.length ? tech.name : ""}
                    aria-hidden={idx >= ALL_TECH_ITEMS.length}
                    width={18}
                    height={18}
                    loading={tech.customIcon ? "eager" : "lazy"}
                    className={`opacity-90 ${getBandIconClass(tech.icon)}`}
                    onError={(e) => handleDeviconFallback(e, tech)}
                  />
                  <span className="whitespace-nowrap">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

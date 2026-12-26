"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { coreSkills } from "@/data/skills";
import { MaskedText } from "@/components/ui/MaskedText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EASE_EDITORIAL, VIEWPORT_CONFIG } from "@/lib/animations";

export const ExpertiseSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      data-band="secondary"
      className="relative w-full scroll-mt-16 py-24 sm:py-32"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <h2 className="editorial-heading text-[var(--surface-ink)]">
              <MaskedText>
                <span>Core </span>
                <em className="font-serif-editorial italic font-normal">
                  capabilities
                </em>
              </MaskedText>
            </h2>

            <p className="max-w-md text-base leading-[1.68] text-[var(--surface-secondary)]">
              Combining analytical precision with structured quality checks and
              practical test automation.
            </p>

            <div className="pt-2">
              <TransitionLink
                href="/about"
                transitionLabel="About"
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[var(--surface-ink)] hover:text-[var(--surface-accent)] editorial-link transition-colors duration-150"
              >
                <span>Explore workflow & full stack</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </TransitionLink>
            </div>
          </div>

          {/* Hairline-Separated Right Column — Zero Nested Boxes or Accent Bars */}
          <div
            style={{ borderColor: "var(--surface-border)" }}
            className="lg:col-span-7 border-t border-b divide-y divide-[var(--surface-border)]"
          >
            {coreSkills.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.48,
                  delay: index * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className="py-7 sm:py-9 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-7"
              >
                <span
                  style={{ borderColor: "var(--surface-border-strong)" }}
                  className="h-11 w-11 inline-flex items-center justify-center border text-[var(--surface-ink)] shrink-0"
                >
                  {skill.icon}
                </span>

                <div className="space-y-2.5 min-w-0">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.024em] text-[var(--surface-ink)]">
                    {skill.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-[1.7] font-normal text-[var(--surface-secondary)] max-w-xl">
                    {skill.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

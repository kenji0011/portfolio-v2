"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { Footer } from "@/components/layout/Footer";
import { MaskedText } from "@/components/ui/MaskedText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { Certification } from "@/types/portfolio";

const CertificationModal = dynamic(
  () =>
    import("@/components/sections/CertificationModal").then(
      (mod) => mod.CertificationModal
    ),
  { ssr: false }
);

export const PortfolioShell: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <>
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* Band 1: Primary (Obsidian default / Stone flipped) — Hero + Portrait + Tech Marquee */}
        <HeroSection />

        {/* Band 2: Secondary (Warm Stone default / Obsidian flipped) — Editorial Intro Statement */}
        <section
          data-band="secondary"
          className="relative w-full py-24 sm:py-32 lg:py-40"
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <h2 className="editorial-heading text-[var(--surface-ink)] max-w-5xl">
              <MaskedText>
                <span>Analytical rigor meets </span>
                <em className="font-serif-editorial italic font-normal">
                  intentional engineering.
                </em>
              </MaskedText>
            </h2>

            <div
              style={{ borderColor: "var(--surface-border)" }}
              className="mt-12 sm:mt-16 pt-8 border-t grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
            >
              <div className="md:col-span-4 space-y-1.5 text-sm text-[var(--surface-muted)]">
                <p className="font-medium text-[var(--surface-ink)]">
                  Laguna, Philippines
                </p>
                <p>BS Computer Science, Intelligent Systems</p>
              </div>

              <div className="md:col-span-8 max-w-2xl space-y-6">
                <p className="text-base sm:text-lg leading-[1.7] font-normal text-[var(--surface-secondary)]">
                  I design and build software grounded in{" "}
                  <span className="font-medium text-[var(--surface-ink)]">
                    clean relational data
                  </span>
                  ,{" "}
                  <span className="font-medium text-[var(--surface-ink)]">
                    explicit edge-case testing
                  </span>
                  , and{" "}
                  <span className="font-medium text-[var(--surface-ink)]">
                    responsive interfaces
                  </span>
                  , from client-side WebRTC creative tools to offline native
                  Rust and SQLite mobile trackers.
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <TransitionLink
                    href="/about"
                    transitionLabel="About"
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--surface-ink)] hover:text-[var(--surface-accent)] editorial-link transition-colors duration-150"
                  >
                    <span>More about me</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </TransitionLink>

                  <TransitionLink
                    href="/contact"
                    transitionLabel="Contact"
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] editorial-link transition-colors duration-150"
                  >
                    <span>Start a conversation</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </TransitionLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Primary — Selected Works Trio + Hover-Preview Archive Ledger */}
        <ProjectsSection />

        {/* Band 4: Secondary — Core Capabilities */}
        <ExpertiseSection />

        {/* Band 5: Primary — Verified Credentials Index */}
        <CertificationsSection onSelectCert={setSelectedCert} />

        {/* Band 6: Secondary — Calm Editorial Closing Statement leading into Giant Footer */}
        <section
          data-band="secondary"
          className="relative w-full py-20 sm:py-28"
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="editorial-subheading text-[var(--surface-ink)] max-w-2xl">
              <MaskedText>
                <span>Built for clarity, </span>
                <em className="font-serif-editorial italic font-normal">
                  verified at every boundary.
                </em>
              </MaskedText>
            </h2>

            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <TransitionLink
                href="/about"
                transitionLabel="About"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--surface-ink)] hover:text-[var(--surface-accent)] editorial-link transition-colors duration-150"
              >
                <span>Stack & GitHub activity</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </TransitionLink>

              <a
                href="/Salvahan_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] editorial-link transition-colors duration-150"
              >
                <span>Download resume</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Band 7: Primary — Giant "Let's talk" Editorial Footer */}
      <Footer />

      <CertificationModal
        selectedCert={selectedCert}
        onClose={() => setSelectedCert(null)}
        onSelectCert={setSelectedCert}
      />
    </>
  );
};

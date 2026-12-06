"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  certSlideVariants,
  certCardItemVariants,
} from "@/lib/animations";
import { certifications } from "@/data/certifications";
import { Certification } from "@/types/portfolio";

type CertificationsSectionProps = {
  isMobile: boolean;
  certPage: number;
  certDirection: number;
  goToCertPage: (page: number) => void;
  onSelectCert: (cert: Certification) => void;
};

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  isMobile,
  certPage,
  certDirection,
  goToCertPage,
  onSelectCert,
}) => {
  const certsPerPage = isMobile ? 5 : 12;
  const totalPages = Math.ceil(certifications.length / certsPerPage);
  const currentCertPage = Math.min(certPage, Math.max(0, totalPages - 1));
  const visible = certifications.slice(
    currentCertPage * certsPerPage,
    (currentCertPage + 1) * certsPerPage
  );

  return (
    <section id="certifications" className="scroll-mt-28">
      <div className="mb-8 space-y-2">
        <div className="flex items-baseline gap-2.5">
          <h2 className="text-2xl sm:text-[30px] font-semibold tracking-[-0.02em] leading-[1.15] text-[var(--text-base)]">
            Certifications &amp; badges
          </h2>
          <span className="font-mono text-sm text-[var(--text-muted)] tabular-nums">
            ({certifications.length})
          </span>
        </div>
        <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)] max-w-2xl">
          Proctored certifications, program completions, and badges earned
          across data analytics, computer science, and intelligent systems.
        </p>
      </div>

      {/* Paginated grid */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" custom={certDirection} initial={false}>
          <motion.div
            key={`${isMobile ? "m" : "d"}-${currentCertPage}`}
            custom={certDirection}
            variants={certSlideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
          >
            {visible.map((cert) => {
              const isBadge = cert.category === "Badge";
              return (
                <motion.button
                  type="button"
                  key={cert.title}
                  variants={certCardItemVariants}
                  onClick={() => onSelectCert(cert)}
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-color)",
                    boxShadow: "var(--shadow-card)",
                  }}
                  className="group w-full text-left flex items-center gap-3.5 p-4 rounded-xl border hover:border-[var(--border-strong)] active:scale-[0.985] transition-[transform,border-color] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {/* Icon Box */}
                  <div
                    style={{
                      background: "var(--bg-subtle)",
                      borderColor: "var(--border-subtle)",
                    }}
                    className="h-10 w-10 inline-flex items-center justify-center rounded-lg border shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--text-base)] transition-colors duration-150"
                  >
                    {cert.icon}
                  </div>

                  {/* Text Content */}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[13px] leading-snug line-clamp-1 text-[var(--text-base)]">
                      {cert.title}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5 line-clamp-1">
                      {cert.issuer}
                    </p>
                    <div className="flex items-baseline justify-between mt-2 gap-2">
                      <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                        {cert.year}
                      </span>
                      <span
                        style={
                          isBadge
                            ? {
                                background: "var(--accent-soft)",
                                color: "var(--accent)",
                              }
                            : {
                                background: "var(--bg-subtle)",
                                color: "var(--text-muted)",
                              }
                        }
                        className="shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-md trim-cap"
                      >
                        {isBadge ? "Badge" : "Certificate"}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Pagination controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-6">
            {/* Prev */}
            <button
              type="button"
              onClick={() => goToCertPage(Math.max(currentCertPage - 1, 0))}
              disabled={currentCertPage === 0}
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                boxShadow: "var(--shadow-card)",
              }}
              className="min-h-[40px] flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed transition-[transform,border-color,color] duration-150 cursor-pointer"
            >
              <ChevronLeft size={14} strokeWidth={1.75} />
              <span>Previous</span>
            </button>

            {/* Page dots — expanded hit targets via pseudo-elements */}
            <div className="flex items-center gap-3">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const active = idx === currentCertPage;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goToCertPage(idx)}
                    aria-label={`Go to page ${idx + 1}`}
                    aria-current={active ? "page" : undefined}
                    style={{
                      background: active
                        ? "var(--accent)"
                        : "var(--border-strong)",
                    }}
                    className={`relative after:absolute after:-inset-3 after:content-[''] h-2 rounded-full transition-[width,background-color] duration-200 ease-out cursor-pointer ${
                      active ? "w-6" : "w-2 hover:opacity-80"
                    }`}
                  />
                );
              })}
            </div>

            {/* Next */}
            <button
              type="button"
              onClick={() =>
                goToCertPage(Math.min(currentCertPage + 1, totalPages - 1))
              }
              disabled={currentCertPage >= totalPages - 1}
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                boxShadow: "var(--shadow-card)",
              }}
              className="min-h-[40px] flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed transition-[transform,border-color,color] duration-150 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight size={14} strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

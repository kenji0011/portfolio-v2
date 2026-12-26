"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Certification } from "@/types/portfolio";
import { certifications } from "@/data/certifications";
import { EASE_EDITORIAL } from "@/lib/animations";
import { useModalFocus } from "@/lib/useModalFocus";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

type CertificationModalProps = {
  selectedCert: Certification | null;
  onClose: () => void;
  onSelectCert?: (cert: Certification) => void;
};

export const CertificationModal: React.FC<CertificationModalProps> = ({
  selectedCert,
  onClose,
  onSelectCert,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const { pause, resume } = useSmoothScroll();

  const isImageReady = Boolean(
    selectedCert?.image && loadedSrc === selectedCert.image
  );

  useModalFocus(Boolean(selectedCert), dialogRef);

  useEffect(() => {
    if (!selectedCert) return;
    pause();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      resume();
    };
  }, [selectedCert, pause, resume]);

  const currentIndex = selectedCert
    ? certifications.findIndex((c) => c.title === selectedCert.title)
    : -1;

  const handlePrev = useCallback(() => {
    if (currentIndex === -1 || !onSelectCert) return;
    const prevIdx =
      (currentIndex - 1 + certifications.length) % certifications.length;
    onSelectCert(certifications[prevIdx]);
  }, [currentIndex, onSelectCert]);

  const handleNext = useCallback(() => {
    if (currentIndex === -1 || !onSelectCert) return;
    const nextIdx = (currentIndex + 1) % certifications.length;
    onSelectCert(certifications[nextIdx]);
  }, [currentIndex, onSelectCert]);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert, onClose, handlePrev, handleNext]);

  const hasPublicCredential = Boolean(
    selectedCert?.credential &&
      selectedCert.credential !== "#" &&
      selectedCert.credential !== ""
  );

  return (
    <AnimatePresence>
      {selectedCert && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "var(--bg-modal)",
              borderColor: "var(--border-color)",
              boxShadow: "var(--shadow-modal)",
            }}
            className="relative w-full max-w-2xl max-h-[92dvh] flex flex-col border overflow-hidden text-[var(--text-base)] focus:outline-none"
          >
            {/* Top editorial bar */}
            <div
              style={{
                background: "var(--bg-modal-footer)",
                borderColor: "var(--border-subtle)",
              }}
              className="shrink-0 min-h-[54px] border-b px-4 sm:px-6 py-2 flex items-center justify-between gap-2 select-none"
            >
              <div className="flex items-center gap-3 min-w-0">
                {currentIndex !== -1 && (
                  <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums shrink-0">
                    {String(currentIndex + 1).padStart(2, "0")} /{" "}
                    {String(certifications.length).padStart(2, "0")}
                  </span>
                )}
                <span className="text-xs text-[var(--text-muted)] truncate">
                  {selectedCert.category}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onSelectCert && (
                  <div
                    style={{ borderColor: "var(--border-color)" }}
                    className="inline-flex items-center border"
                  >
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous credential"
                      className="h-10 sm:h-9 px-2.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] transition-colors duration-150 cursor-pointer"
                    >
                      <ChevronLeft size={15} strokeWidth={1.75} />
                      <span className="hidden sm:inline">Prev</span>
                    </button>
                    <span
                      aria-hidden="true"
                      style={{ background: "var(--border-subtle)" }}
                      className="w-px h-4"
                    />
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next credential"
                      className="h-10 sm:h-9 px-2.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] transition-colors duration-150 cursor-pointer"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight size={15} strokeWidth={1.75} />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close credential details"
                  style={{ borderColor: "var(--border-color)" }}
                  className="h-10 w-10 sm:h-9 sm:w-9 inline-flex items-center justify-center border text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] transition-colors duration-150 cursor-pointer"
                >
                  <X size={16} strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto thin-scrollbar"
            >
              {selectedCert.image ? (
                <div
                  style={{
                    background: "var(--bg-subtle)",
                    borderColor: "var(--border-subtle)",
                  }}
                  className="relative w-full min-h-[240px] sm:min-h-[320px] border-b flex items-center justify-center p-5 sm:p-7"
                >
                  {!isImageReady && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-5 sm:inset-7 skeleton-shimmer"
                    />
                  )}
                  <Image
                    key={selectedCert.image}
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    width={960}
                    height={720}
                    priority
                    onLoad={() => setLoadedSrc(selectedCert.image)}
                    style={{ maxHeight: "52dvh" }}
                    className={`relative z-10 w-full h-auto object-contain transition-opacity duration-200 ease-out ${
                      isImageReady ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              ) : (
                <div
                  style={{
                    background: "var(--bg-subtle)",
                    borderColor: "var(--border-subtle)",
                  }}
                  className="w-full h-44 border-b flex items-center justify-center text-[var(--text-secondary)]"
                >
                  {selectedCert.icon}
                </div>
              )}

              <div className="p-6 sm:p-8 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      id="cert-modal-title"
                      className="text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-snug"
                    >
                      {selectedCert.title}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                      {selectedCert.year}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-muted)]">
                    {selectedCert.issuer}
                  </p>
                </div>

                <p className="text-sm leading-[1.68] text-[var(--text-secondary)] max-w-prose">
                  {selectedCert.description}
                </p>

                {hasPublicCredential ? (
                  <div className="pt-2">
                    <a
                      href={selectedCert.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: "var(--accent)",
                        color: "var(--accent-fg)",
                      }}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium hover:brightness-110 active:scale-[0.98] transition-[transform,filter] duration-150"
                    >
                      <span>Verify credential</span>
                      <ArrowUpRight size={15} strokeWidth={1.8} />
                    </a>
                  </div>
                ) : (
                  <p className="text-xs text-[var(--text-muted)] pt-1">
                    Issued offline. Full certificate preview shown above.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

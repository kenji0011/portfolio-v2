"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { Certification } from "@/types/portfolio";
import { EASE_OUT } from "@/lib/animations";

type CertificationModalProps = {
  selectedCert: Certification | null;
  onClose: () => void;
  isDark: boolean;
};

export const CertificationModal: React.FC<CertificationModalProps> = ({
  selectedCert,
  onClose,
  isDark,
}) => {
  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert, onClose]);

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
          transition={{ duration: 0.16, ease: EASE_OUT }}
          onClick={onClose}
          style={{
            backgroundColor: isDark
              ? "oklch(0.08 0.01 260 / 0.78)"
              : "oklch(0.14 0.02 260 / 0.48)",
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "var(--bg-modal)",
              borderColor: "var(--border-color)",
              boxShadow: "var(--shadow-modal)",
            }}
            className="relative w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-2xl border text-[var(--text-base)]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close credential details"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
              className="absolute top-4 right-4 z-20 h-10 w-10 inline-flex items-center justify-center rounded-lg border text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150 cursor-pointer"
            >
              <X size={16} strokeWidth={1.75} />
            </button>

            {/* Certificate image — full visible, no cropping */}
            {selectedCert.image ? (
              <div
                style={{
                  background: "var(--bg-subtle)",
                  borderColor: "var(--border-subtle)",
                }}
                className="relative w-full border-b flex items-center justify-center p-5 sm:p-6"
              >
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  width={900}
                  height={700}
                  style={{
                    maxHeight: "55dvh",
                    borderColor: "var(--border-color)",
                  }}
                  className="w-full h-auto object-contain rounded-lg border"
                />
              </div>
            ) : (
              <div
                style={{
                  background: "var(--bg-subtle)",
                  borderColor: "var(--border-subtle)",
                }}
                className="w-full h-44 border-b flex items-center justify-center"
              >
                <div
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-color)",
                  }}
                  className="p-5 rounded-xl border text-[var(--text-secondary)]"
                >
                  {selectedCert.icon}
                </div>
              </div>
            )}

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    {selectedCert.issuer}
                  </p>
                  <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                    {selectedCert.year}
                  </span>
                </div>
                <h3
                  id="cert-modal-title"
                  className="text-lg sm:text-xl font-semibold tracking-[-0.015em] leading-snug"
                >
                  {selectedCert.title}
                </h3>
              </div>

              <p className="text-sm leading-[1.65] text-[var(--text-secondary)]">
                {selectedCert.description}
              </p>

              {selectedCert.credential &&
                selectedCert.credential !== "#" &&
                selectedCert.credential !== "" && (
                  <div className="pt-1">
                    <a
                      href={selectedCert.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: "var(--accent)",
                        color: "var(--accent-fg)",
                      }}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium hover:brightness-110 active:scale-[0.97] transition-[transform,filter] duration-150 cursor-pointer"
                    >
                      <ExternalLink size={15} strokeWidth={1.75} />
                      Verify credential
                    </a>
                  </div>
                )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

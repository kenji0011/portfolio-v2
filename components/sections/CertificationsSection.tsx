"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { certifications } from "@/data/certifications";
import { Certification } from "@/types/portfolio";
import { MaskedText } from "@/components/ui/MaskedText";
import { EditorialRollText } from "@/components/ui/EditorialRollText";
import { SPRING_SNAPPY } from "@/lib/animations";

type CertificationsSectionProps = {
  onSelectCert: (cert: Certification) => void;
};

type CertFilter = "All" | "Certification" | "Badge";

const FILTER_OPTIONS: { id: CertFilter; label: string }[] = [
  { id: "All", label: "All" },
  { id: "Certification", label: "Certifications" },
  { id: "Badge", label: "Badges" },
];

const INITIAL_VISIBLE_COUNT = 6;

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  onSelectCert,
}) => {
  const [filter, setFilter] = useState<CertFilter>("All");
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    if (filter === "All") return certifications;
    return certifications.filter((c) => c.category === filter);
  }, [filter]);

  const visibleItems =
    expanded || filter !== "All"
      ? filtered
      : filtered.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMore = filter === "All" && filtered.length > INITIAL_VISIBLE_COUNT;

  return (
    <section
      id="credentials"
      data-band="primary"
      className="relative w-full scroll-mt-16 py-24 sm:py-32"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-12">
          <div className="flex items-baseline gap-4">
            <h2 className="editorial-heading text-[var(--surface-ink)]">
              <MaskedText>
                <span>Verified </span>
                <em className="font-serif-editorial italic font-normal">
                  credentials
                </em>
              </MaskedText>
            </h2>
            <span className="font-mono text-sm text-[var(--surface-muted)] tabular-nums">
              ({String(filtered.length).padStart(2, "0")})
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Filter credentials by type"
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(option.id);
                    setExpanded(false);
                  }}
                  className={`relative min-h-[44px] px-3 sm:px-4 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? "text-[var(--surface-ink)]"
                      : "text-[var(--surface-muted)] hover:text-[var(--surface-ink)]"
                  }`}
                >
                  <span>{option.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="cert-filter-rule"
                      transition={SPRING_SNAPPY}
                      style={{ background: "var(--surface-accent)" }}
                      className="absolute left-3 right-3 sm:left-4 sm:right-4 bottom-2 h-px"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{ borderColor: "var(--surface-border)" }}
          className="border-t border-b divide-y divide-[var(--surface-border)]"
        >
          {visibleItems.map((cert) => {
            return (
              <button
                key={cert.title}
                type="button"
                onClick={() => onSelectCert(cert)}
                className="group w-full text-left grid grid-cols-12 items-center gap-3 sm:gap-6 py-4 sm:py-5 px-2 -mx-2 hover:bg-[var(--surface-elevated)] transition-colors duration-150 cursor-pointer"
              >
                <span className="col-span-9 sm:col-span-6 text-sm sm:text-base font-medium tracking-[-0.012em] text-[var(--surface-ink)] min-w-0">
                  <EditorialRollText text={cert.title} />
                </span>

                <span className="hidden sm:block sm:col-span-4 text-xs sm:text-sm text-[var(--surface-muted)] truncate">
                  {cert.issuer}
                </span>

                <span className="col-span-3 sm:col-span-2 flex items-center justify-end gap-3 text-xs text-[var(--surface-muted)]">
                  <span className="font-mono tabular-nums">{cert.year}</span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.75}
                    className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--surface-accent)]"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {hasMore && (
          <div className="pt-8 flex justify-start">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              style={{ borderColor: "var(--surface-border-strong)" }}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium text-[var(--surface-ink)] hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] transition-colors duration-150 cursor-pointer"
            >
              <span>
                {expanded
                  ? "Show fewer credentials"
                  : `Show all ${filtered.length} credentials`}
              </span>
              {expanded ? (
                <ChevronUp size={15} strokeWidth={1.75} />
              ) : (
                <ChevronDown size={15} strokeWidth={1.75} />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

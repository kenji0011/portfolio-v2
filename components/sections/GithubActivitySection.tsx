"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import {
  ExternalLink,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const ActivityCalendar = dynamic(
  () => import("react-activity-calendar").then((mod) => mod.ActivityCalendar),
  { ssr: false }
);

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type GithubActivitySectionProps = {
  isDark: boolean;
};

const GITHUB_USERNAME = "kenji0011";

export const GithubActivitySection: React.FC<GithubActivitySectionProps> = ({
  isDark,
}) => {
  const githubScrollRef = useRef<HTMLDivElement>(null);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadContributions = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(
        `/api/github-contributions?username=${GITHUB_USERNAME}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as { contributions?: ContributionDay[] };
      if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
        throw new Error("Empty contributions");
      }
      setContributions(json.contributions);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContributions();
  }, [loadContributions]);

  // Auto-scroll GitHub calendar to latest activity once loaded
  useEffect(() => {
    const el = githubScrollRef.current;
    if (!el || contributions.length === 0) return;

    const scrollToRecent = () => {
      if (el && el.scrollWidth > el.clientWidth) {
        el.scrollLeft = el.scrollWidth - el.clientWidth;
      }
    };

    const t1 = setTimeout(scrollToRecent, 150);
    const t2 = setTimeout(scrollToRecent, 500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [contributions]);

  return (
    <section id="github-stats" className="scroll-mt-28">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-[30px] font-semibold tracking-[-0.02em] leading-[1.15] text-[var(--text-base)]">
            GitHub activity
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
            Daily commits, coursework repositories, and personal builds over the
            past year.
          </p>
        </div>

        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-card)",
          }}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto font-mono text-xs font-medium px-3.5 py-2 rounded-lg border text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color,color] duration-150 shrink-0"
        >
          <span>@{GITHUB_USERNAME}</span>
          <ExternalLink size={13} strokeWidth={1.75} />
        </a>
      </div>

      <div
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
          boxShadow: "var(--shadow-card)",
        }}
        className="rounded-2xl border p-5 sm:p-7 flex flex-col"
      >
        {error ? (
          <div className="py-8 flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              Unable to load GitHub contributions right now.
            </p>
            <button
              type="button"
              onClick={loadContributions}
              style={{
                background: "var(--bg-subtle)",
                borderColor: "var(--border-color)",
              }}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color] duration-150 cursor-pointer"
            >
              <RefreshCw size={14} strokeWidth={1.75} />
              Retry fetch
            </button>
          </div>
        ) : (
          <>
            {/* Scrollable calendar view */}
            <div
              ref={githubScrollRef}
              className="w-full overflow-x-auto no-scrollbar py-1 tabular-nums"
            >
              <div className="w-max min-w-full flex justify-center px-1">
                <ActivityCalendar
                  data={contributions}
                  loading={loading}
                  colorScheme={isDark ? "dark" : "light"}
                  maxLevel={4}
                  labels={{
                    totalCount: "{{count}} contributions in the last year",
                  }}
                  theme={{
                    light: [
                      "oklch(0.955 0.007 255)",
                      "oklch(0.84 0.065 256)",
                      "oklch(0.71 0.115 257)",
                      "oklch(0.58 0.155 258)",
                      "oklch(0.45 0.175 258)",
                    ],
                    dark: [
                      "oklch(0.225 0.012 260)",
                      "oklch(0.32 0.055 257)",
                      "oklch(0.45 0.095 256)",
                      "oklch(0.59 0.125 255)",
                      "oklch(0.73 0.135 254)",
                    ],
                  }}
                  style={{ color: "var(--text-secondary)", fontFamily: "inherit" }}
                  blockSize={12}
                />
              </div>
            </div>

            {/* Mobile Navigation Controls */}
            <div
              style={{ borderColor: "var(--border-subtle)" }}
              className="mt-4 pt-4 border-t flex items-center justify-between text-xs font-medium sm:hidden"
            >
              <button
                type="button"
                onClick={() => {
                  if (githubScrollRef.current) {
                    githubScrollRef.current.scrollTo({
                      left: 0,
                      behavior: "smooth",
                    });
                  }
                }}
                style={{ borderColor: "var(--border-color)" }}
                className="min-h-[40px] inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border text-[var(--text-secondary)] active:scale-[0.97] transition-transform duration-150 cursor-pointer"
              >
                <ChevronLeft size={14} strokeWidth={1.75} />
                <span>1 year ago</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (githubScrollRef.current) {
                    githubScrollRef.current.scrollTo({
                      left: githubScrollRef.current.scrollWidth,
                      behavior: "smooth",
                    });
                  }
                }}
                style={{ borderColor: "var(--border-color)" }}
                className="min-h-[40px] inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border text-[var(--text-secondary)] active:scale-[0.97] transition-transform duration-150 cursor-pointer"
              >
                <span>Latest</span>
                <ChevronRight size={14} strokeWidth={1.75} />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

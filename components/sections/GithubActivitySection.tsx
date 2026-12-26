"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import {
  ArrowUpRight,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useTheme } from "@/components/providers/ThemeProvider";
import { ContributionDay } from "@/lib/github";

const ActivityCalendar = dynamic(
  () => import("react-activity-calendar").then((mod) => mod.ActivityCalendar),
  { ssr: false }
);

type GithubActivitySectionProps = {
  initialContributions?: ContributionDay[];
};

const GITHUB_USERNAME = "kenji0011";

export const GithubActivitySection: React.FC<GithubActivitySectionProps> = ({
  initialContributions = [],
}) => {
  const { isDark } = useTheme();
  const githubScrollRef = useRef<HTMLDivElement>(null);
  const [contributions, setContributions] =
    useState<ContributionDay[]>(initialContributions);
  const [loading, setLoading] = useState(initialContributions.length === 0);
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
    if (initialContributions.length === 0) {
      loadContributions();
    }
  }, [initialContributions.length, loadContributions]);

  const stats = useMemo(() => {
    if (contributions.length === 0) {
      return { total: 0, longestStreak: 0, activeDays: 0 };
    }
    let total = 0;
    let activeDays = 0;
    let currentStreak = 0;
    let longestStreak = 0;

    for (const day of contributions) {
      total += day.count;
      if (day.count > 0) {
        activeDays += 1;
        currentStreak += 1;
        if (currentStreak > longestStreak) {
          longestStreak = currentStreak;
        }
      } else {
        currentStreak = 0;
      }
    }

    return { total, longestStreak, activeDays };
  }, [contributions]);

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
    <div id="github-stats" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="editorial-subheading text-[var(--surface-ink)]">
          <span>GitHub </span>
          <em className="font-serif-editorial italic font-normal">activity</em>
        </h2>

        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ borderColor: "var(--surface-border-strong)" }}
          className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 font-mono text-xs font-medium px-4 py-2 rounded-full border text-[var(--surface-secondary)] hover:text-[var(--surface-ink)] hover:border-[var(--surface-accent)] transition-colors duration-150 self-start sm:self-auto shrink-0"
        >
          <span>@{GITHUB_USERNAME}</span>
          <ArrowUpRight size={13} strokeWidth={1.85} />
        </a>
      </div>

      <div
        style={{
          background: "var(--surface-elevated)",
          borderColor: "var(--surface-border)",
        }}
        className="border overflow-hidden"
      >
        {error ? (
          <div className="py-12 px-6 flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-sm text-[var(--surface-muted)]">
              Unable to load live GitHub contributions right now.
            </p>
            <button
              type="button"
              onClick={loadContributions}
              style={{ borderColor: "var(--surface-border-strong)" }}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium border text-[var(--surface-ink)] hover:border-[var(--surface-accent)] cursor-pointer"
            >
              <RefreshCw size={14} strokeWidth={1.75} />
              <span>Retry</span>
            </button>
          </div>
        ) : (
          <>
            <dl
              style={{ borderColor: "var(--surface-border)" }}
              className="grid grid-cols-3 divide-x divide-[var(--surface-border)] border-b"
            >
              <div className="px-4 py-4 sm:px-7 sm:py-6">
                <dt className="text-xs font-mono text-[var(--surface-muted)] truncate">
                  Contributions
                </dt>
                <dd className="mt-1.5">
                  {loading ? (
                    <div className="h-7 w-16 skeleton-shimmer" />
                  ) : (
                    <span className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--surface-ink)] tabular-nums">
                      <AnimatedCounter value={stats.total} />
                    </span>
                  )}
                </dd>
              </div>

              <div className="px-4 py-4 sm:px-7 sm:py-6">
                <dt className="text-xs font-mono text-[var(--surface-muted)] truncate">
                  <span className="sm:hidden">Streak</span>
                  <span className="hidden sm:inline">Longest streak</span>
                </dt>
                <dd className="mt-1.5">
                  {loading ? (
                    <div className="h-7 w-16 skeleton-shimmer" />
                  ) : (
                    <span className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--surface-ink)] tabular-nums">
                      <AnimatedCounter value={stats.longestStreak} suffix="d" />
                    </span>
                  )}
                </dd>
              </div>

              <div className="px-4 py-4 sm:px-7 sm:py-6">
                <dt className="text-xs font-mono text-[var(--surface-muted)] truncate">
                  Active days
                </dt>
                <dd className="mt-1.5">
                  {loading ? (
                    <div className="h-7 w-16 skeleton-shimmer" />
                  ) : (
                    <span className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--surface-ink)] tabular-nums">
                      <AnimatedCounter value={stats.activeDays} />
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            <div className="p-4 sm:p-7">
              <div
                ref={githubScrollRef}
                data-lenis-prevent
                className="w-full overflow-x-auto thin-scrollbar pb-2 tabular-nums"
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
                        "oklch(0.822 0.017 73)",
                        "oklch(0.75 0.065 44)",
                        "oklch(0.64 0.115 40)",
                        "oklch(0.54 0.15 36)",
                        "oklch(0.45 0.165 34)",
                      ],
                      dark: [
                        "oklch(0.21 0.008 70)",
                        "oklch(0.35 0.065 42)",
                        "oklch(0.48 0.115 40)",
                        "oklch(0.61 0.145 39)",
                        "oklch(0.73 0.16 38)",
                      ],
                    }}
                    style={{
                      color: "var(--surface-secondary)",
                      fontFamily: "inherit",
                    }}
                    blockSize={13}
                  />
                </div>
              </div>

              <div
                style={{ borderColor: "var(--surface-border)" }}
                className="pt-4 mt-2 border-t flex items-center justify-start gap-2.5 text-xs font-medium sm:hidden"
              >
                <button
                  type="button"
                  onClick={() => {
                    githubScrollRef.current?.scrollTo({
                      left: 0,
                      behavior: "smooth",
                    });
                  }}
                  style={{ borderColor: "var(--surface-border-strong)" }}
                  className="min-h-[44px] inline-flex items-center gap-1 px-3.5 py-2 rounded-full border text-[var(--surface-secondary)] cursor-pointer"
                >
                  <ChevronLeft size={14} strokeWidth={1.75} />
                  <span>Earlier</span>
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
                  style={{ borderColor: "var(--surface-border-strong)" }}
                  className="min-h-[44px] inline-flex items-center gap-1 px-3.5 py-2 rounded-full border text-[var(--surface-secondary)] cursor-pointer"
                >
                  <span>Latest</span>
                  <ChevronRight size={14} strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

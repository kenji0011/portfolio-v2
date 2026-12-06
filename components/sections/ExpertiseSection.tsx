"use client";

import React from "react";
import { coreSkills, softSkills } from "@/data/skills";

export const ExpertiseSection: React.FC = () => {
  return (
    <section className="scroll-mt-28">
      <div className="mb-8 space-y-2">
        <h2 className="text-2xl sm:text-[30px] font-semibold tracking-[-0.02em] leading-[1.15] text-[var(--text-base)]">
          Skills &amp; focus areas
        </h2>
        <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)] max-w-xl">
          Combining an analytics foundation with structured quality assurance
          and repeatable automation practices.
        </p>
      </div>

      {/* Grouped with spacing and hairline dividers instead of nested cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left — Primary Focus Areas */}
        <div className="lg:col-span-7">
          <h3 className="text-sm font-medium text-[var(--text-muted)] mb-3">
            Technical focus
          </h3>
          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="divide-y border-t border-b"
          >
            {coreSkills.map((item) => {
              const isPrimary = item.badge === "Primary focus";
              return (
                <div
                  key={item.title}
                  style={{ borderColor: "var(--border-subtle)" }}
                  className="flex gap-4 items-start py-5"
                >
                  <div
                    style={
                      isPrimary
                        ? {
                            background: "var(--accent-soft)",
                            color: "var(--accent)",
                            borderColor: "var(--accent-border)",
                          }
                        : {
                            background: "var(--bg-subtle)",
                            color: "var(--text-secondary)",
                            borderColor: "var(--border-subtle)",
                          }
                    }
                    className="h-9 w-9 inline-flex items-center justify-center rounded-lg border shrink-0 mt-0.5"
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-3 flex-wrap">
                      <h4 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text-base)]">
                        {item.title}
                      </h4>
                      {item.badge && (
                        <span
                          style={
                            isPrimary
                              ? { color: "var(--accent)" }
                              : { color: "var(--text-muted)" }
                          }
                          className="text-xs font-medium shrink-0 trim-cap"
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed mt-1.5 text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — Working Strengths */}
        <div className="lg:col-span-5">
          <h3 className="text-sm font-medium text-[var(--text-muted)] mb-4">
            Working strengths
          </h3>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                key={skill}
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                  boxShadow: "var(--shadow-card)",
                }}
                className="px-3.5 py-2 rounded-lg border text-[13px] font-medium text-[var(--text-secondary)] trim-cap"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

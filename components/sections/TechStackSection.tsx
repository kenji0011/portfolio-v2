"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import { techStackRows } from "@/data/tech-stack";

// Dark-ink SVGs from Devicon that need contrast adjustments on dark surfaces
const DARK_INVERT_ICONS = new Set(["nextjs", "github"]);
const DARK_HUE_INVERT_ICONS = new Set(["pandas"]);

function getDarkIconClass(icon: string): string {
  if (DARK_INVERT_ICONS.has(icon)) return "dark:invert";
  if (DARK_HUE_INVERT_ICONS.has(icon)) return "dark:invert dark:hue-rotate-180";
  return "";
}

export const TechStackSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const allItems = techStackRows.flatMap((row) => row.items);

  return (
    <section id="techstack" className="scroll-mt-28">
      <div className="mb-8 space-y-2">
        <h2 className="text-2xl sm:text-[30px] font-semibold tracking-[-0.02em] leading-[1.15] text-[var(--text-base)]">
          Tech stack
        </h2>
        <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)] max-w-xl">
          Languages, databases, testing frameworks, and tools I work with across
          analytics and full-stack projects.
        </p>
      </div>

      {prefersReducedMotion ? (
        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 gap-3">
          {allItems.map((tech) => (
            <div
              key={tech.name}
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                boxShadow: "var(--shadow-card)",
              }}
              className="flex flex-col items-center justify-center gap-2 h-24 p-2.5 rounded-xl border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-original.svg`}
                alt={tech.name}
                width={30}
                height={30}
                loading="lazy"
                className={getDarkIconClass(tech.icon)}
                onError={(e) => {
                  (
                    e.currentTarget as HTMLImageElement
                  ).src = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-plain.svg`;
                }}
              />
              <span className="text-[11px] font-medium text-[var(--text-secondary)] text-center leading-tight truncate w-full">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3.5">
          {techStackRows.map((row) => (
            <div
              key={row.id}
              className="marquee-pause relative overflow-hidden py-1"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
              }}
            >
              <div
                style={
                  {
                    "--marquee-duration": `${row.speed}s`,
                  } as React.CSSProperties
                }
                className={`flex gap-3 w-max ${
                  row.dir === -1 ? "marquee-track-left" : "marquee-track-right"
                }`}
              >
                {[...row.items, ...row.items].map((tech, i) => (
                  <div
                    key={`${tech.name}-${i}`}
                    style={{
                      background: "var(--bg-card)",
                      borderColor: "var(--border-color)",
                      boxShadow: "var(--shadow-card)",
                    }}
                    className="group flex flex-col items-center justify-center gap-2 cursor-default shrink-0 w-24 h-24 p-2.5 rounded-xl border hover:border-[var(--border-strong)] transition-colors duration-150"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-original.svg`}
                      alt={tech.name}
                      width={30}
                      height={30}
                      loading="lazy"
                      className={`opacity-90 group-hover:opacity-100 transition-opacity duration-150 ${getDarkIconClass(
                        tech.icon
                      )}`}
                      onError={(e) => {
                        (
                          e.currentTarget as HTMLImageElement
                        ).src = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-plain.svg`;
                      }}
                    />
                    <span className="text-[11px] font-medium text-[var(--text-muted)] group-hover:text-[var(--text-base)] text-center leading-tight truncate w-full transition-colors duration-150">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

"use client";

import React from "react";
import { techStackRows } from "@/data/tech-stack";
import { TechCategory, TechItem } from "@/types/portfolio";

const DARK_INVERT_ICONS = new Set(["nextjs", "github"]);
const DARK_HUE_INVERT_ICONS = new Set(["pandas"]);

const CATEGORY_ORDER: TechCategory[] = [
  "Analytics & AI",
  "Web & Mobile",
  "Tools & Dev",
];

function getBandIconClass(icon: string): string {
  if (DARK_INVERT_ICONS.has(icon)) return "band-invert-icon";
  if (DARK_HUE_INVERT_ICONS.has(icon)) return "band-hue-invert-icon";
  return "";
}

function getTechIconSrc(tech: TechItem): string {
  if (tech.customIcon) return tech.customIcon;
  return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-original.svg`;
}

function handleDeviconFallback(
  e: React.SyntheticEvent<HTMLImageElement>,
  tech: TechItem
) {
  if (tech.customIcon) return;
  const img = e.currentTarget;
  if (img.dataset.fallback === "1") return;
  img.dataset.fallback = "1";
  img.src = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-plain.svg`;
}

export const TechStackSection: React.FC = () => {
  const allItems = techStackRows.flatMap((row) => row.items);
  const groupedByCategory = CATEGORY_ORDER.map((category) => ({
    category,
    items: allItems.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <div id="techstack" className="scroll-mt-24 space-y-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="editorial-subheading text-[var(--surface-ink)]">
          <span>Full </span>
          <em className="font-serif-editorial italic font-normal">
            tech stack
          </em>
        </h2>
        <span className="font-mono text-xs text-[var(--surface-muted)] tabular-nums">
          ({String(allItems.length).padStart(2, "0")})
        </span>
      </div>

      <div
        style={{ borderColor: "var(--surface-border)" }}
        className="border-t border-b divide-y divide-[var(--surface-border)]"
      >
        {groupedByCategory.map((group) => (
          <div
            key={group.category}
            className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
          >
            <div className="lg:col-span-3 flex items-baseline justify-between lg:justify-start lg:gap-3 pt-1">
              <h3 className="text-sm font-medium text-[var(--surface-ink)]">
                {group.category}
              </h3>
              <span className="font-mono text-xs text-[var(--surface-muted)] tabular-nums">
                {String(group.items.length).padStart(2, "0")}
              </span>
            </div>

            <div className="lg:col-span-9 flex flex-wrap gap-2.5">
              {group.items.map((tech) => (
                <div
                  key={tech.name}
                  style={{
                    background: "var(--surface-elevated)",
                    borderColor: "var(--surface-border)",
                  }}
                  className="group inline-flex items-center gap-2.5 px-3.5 py-2 border hover:border-[var(--surface-border-strong)] transition-colors duration-150 cursor-default"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getTechIconSrc(tech)}
                    alt={tech.name}
                    width={19}
                    height={19}
                    loading={tech.customIcon ? "eager" : "lazy"}
                    className={`opacity-95 transition-transform duration-150 group-hover:scale-105 ${getBandIconClass(
                      tech.icon
                    )}`}
                    onError={(e) => handleDeviconFallback(e, tech)}
                  />
                  <span className="text-[13px] font-medium text-[var(--surface-secondary)] group-hover:text-[var(--surface-ink)] leading-none transition-colors duration-150">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

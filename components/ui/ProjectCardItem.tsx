"use client";

import React from "react";
import Image from "next/image";
import { Github } from "lucide-react";
import { Project } from "@/types/portfolio";

type ProjectCardItemProps = {
  project: Project;
  className?: string;
  onClick?: () => void;
};

export const ProjectCardItem: React.FC<ProjectCardItemProps> = ({
  project,
  className = "",
  onClick,
}) => {
  const isContain = project.imageFit === "contain";

  return (
    /* Hover stationary parent, move inner surface to avoid pointer edge jitter */
    <div className={`group shrink-0 rounded-2xl ${className}`}>
      <article
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
          boxShadow: "var(--shadow-card)",
        }}
        className="relative h-full flex flex-col border rounded-2xl p-2 group-hover:-translate-y-1 group-hover:border-[var(--border-strong)] group-active:scale-[0.985] has-[>div>div>h3>button:focus-visible]:ring-2 has-[>div>div>h3>button:focus-visible]:ring-[var(--accent)] transition-[transform,border-color,box-shadow] duration-200 ease-out"
      >
        {/* Concentric media frame: outer 16px - 8px padding = 8px inner radius */}
        {project.image ? (
          <div
            style={{
              background: "var(--bg-subtle)",
              borderColor: "var(--border-subtle)",
            }}
            className="relative w-full h-44 overflow-hidden shrink-0 rounded-lg border"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 85vw, 350px"
              className={
                isContain
                  ? "object-contain p-4 group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                  : "object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
              }
            />
          </div>
        ) : (
          <div
            style={{
              background: "var(--bg-subtle)",
              borderColor: "var(--border-subtle)",
            }}
            className="w-full h-44 shrink-0 flex items-center justify-center rounded-lg border"
          >
            <div
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
              className="p-3.5 rounded-lg border text-[var(--text-secondary)]"
            >
              {project.icon}
            </div>
          </div>
        )}

        <div className="flex flex-col flex-1 px-3 pt-4 pb-3">
          <div className="flex justify-between items-start gap-2.5 mb-2">
            <h3 className="text-[15px] font-semibold tracking-[-0.01em] leading-snug text-[var(--text-base)] min-w-0">
              {/* Accessible stretched card trigger — avoids nested interactive elements */}
              <button
                type="button"
                onClick={onClick}
                className="text-left line-clamp-1 cursor-pointer focus-visible:outline-none after:absolute after:inset-0 after:content-[''] after:rounded-2xl"
              >
                {project.title}
              </button>
            </h3>
            {project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ borderColor: "var(--border-color)" }}
                className="relative z-10 after:absolute after:-inset-2 after:content-[''] h-7 w-7 inline-flex items-center justify-center border rounded-md shrink-0 text-[var(--text-muted)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] active:scale-[0.95] transition-[transform,background-color,border-color,color] duration-150"
                aria-label={`View ${project.title} source on GitHub`}
              >
                <Github size={14} strokeWidth={1.75} />
              </a>
            )}
          </div>

          <p className="text-[13px] mb-4 leading-[1.6] flex-1 text-[var(--text-secondary)] line-clamp-3">
            {project.description}
          </p>

          {/* Tags & Year */}
          <div className="flex items-center justify-between gap-2 mt-auto pt-1">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: "var(--bg-subtle)",
                    borderColor: "var(--border-subtle)",
                  }}
                  className="px-2 py-0.5 rounded-md border text-[11px] font-medium text-[var(--text-muted)] trim-cap"
                >
                  {tag}
                </span>
              ))}
            </div>
            {project.date && (
              <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums shrink-0">
                {project.date}
              </span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};

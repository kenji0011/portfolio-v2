"use client";

import React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { LayoutGrid, GalleryHorizontalEnd } from "lucide-react";
import { ProjectCardItem } from "@/components/ui/ProjectCardItem";
import { projects } from "@/data/projects";
import { Project } from "@/types/portfolio";
import { EASE_OUT } from "@/lib/animations";

type ProjectsSectionProps = {
  showAllProjects: boolean;
  setShowAllProjects: React.Dispatch<React.SetStateAction<boolean>>;
  onSelectProject: (project: Project) => void;
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  showAllProjects,
  setShowAllProjects,
  onSelectProject,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const displayGrid = showAllProjects || Boolean(prefersReducedMotion);

  return (
    <section id="projects" className="scroll-mt-28">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-8">
        <div className="space-y-2">
          <div className="flex items-baseline gap-2.5">
            <h2 className="text-2xl sm:text-[30px] font-semibold tracking-[-0.02em] leading-[1.15] text-[var(--text-base)]">
              Featured projects
            </h2>
            <span className="font-mono text-sm text-[var(--text-muted)] tabular-nums">
              ({projects.length})
            </span>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)] max-w-xl">
            Selected web, mobile, and analytics builds — open any project to
            inspect screenshots, architecture details, and live releases.
          </p>
        </div>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setShowAllProjects((prev) => !prev)}
            aria-label={
              showAllProjects ? "Show project carousel" : "View all projects"
            }
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
              boxShadow: "var(--shadow-card)",
            }}
            className="min-h-[40px] px-4 py-2 rounded-lg border self-start sm:self-auto shrink-0 inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color,color] duration-150 cursor-pointer"
          >
            {/* Swap icon and label in place inside overlapping grid cells so width never jumps */}
            <span
              aria-hidden="true"
              className="inline-grid grid-cols-1 grid-rows-1 place-items-center"
            >
              <GalleryHorizontalEnd
                size={14}
                strokeWidth={1.75}
                className={`col-start-1 row-start-1 transition-[transform,opacity,filter] duration-150 ease-out ${
                  showAllProjects
                    ? "opacity-100 scale-100 blur-0"
                    : "opacity-0 scale-[0.84] blur-[2px]"
                }`}
              />
              <LayoutGrid
                size={14}
                strokeWidth={1.75}
                className={`col-start-1 row-start-1 transition-[transform,opacity,filter] duration-150 ease-out ${
                  !showAllProjects
                    ? "opacity-100 scale-100 blur-0"
                    : "opacity-0 scale-[0.84] blur-[2px]"
                }`}
              />
            </span>
            <span className="inline-grid grid-cols-1 grid-rows-1 text-left">
              <span
                aria-hidden={!showAllProjects}
                className={`col-start-1 row-start-1 transition-opacity duration-150 ${
                  showAllProjects ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                Show carousel
              </span>
              <span
                aria-hidden={showAllProjects}
                className={`col-start-1 row-start-1 transition-opacity duration-150 ${
                  !showAllProjects ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                View all projects
              </span>
            </span>
          </button>
        )}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {displayGrid ? (
          <motion.div
            key="grid-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pb-4"
          >
            {projects.map((project, idx) => (
              <ProjectCardItem
                key={`grid-${project.title}-${idx}`}
                project={project}
                className="w-full"
                onClick={() => onSelectProject(project)}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="marquee-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="marquee-pause relative overflow-hidden w-full"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
            }}
          >
            <div
              style={{ "--marquee-duration": "44s" } as React.CSSProperties}
              className="marquee-track-left flex w-max pt-2 pb-6"
            >
              {[0, 1].map((copyIdx) => (
                <div key={copyIdx} className="flex gap-5 pr-5 shrink-0">
                  {projects.map((project, idx) => (
                    <ProjectCardItem
                      key={`${project.title}-${copyIdx}-${idx}`}
                      project={project}
                      className="w-[82vw] max-w-[336px]"
                      onClick={() => onSelectProject(project)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

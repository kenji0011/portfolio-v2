"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Project, ProjectCategory } from "@/types/portfolio";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { MaskedText } from "@/components/ui/MaskedText";
import { EditorialRollText } from "@/components/ui/EditorialRollText";
import {
  EASE_EDITORIAL,
  SPRING_PREVIEW,
  SPRING_SNAPPY,
  VIEWPORT_CONFIG,
} from "@/lib/animations";

type FilterValue = "All" | ProjectCategory;

const FILTERS: FilterValue[] = ["All", "Web", "Mobile", "Data & AI", "Desktop"];

export const ProjectsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, SPRING_PREVIEW);
  const smoothY = useSpring(mouseY, SPRING_PREVIEW);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const featuredTrio = useMemo(
    () => filteredProjects.slice(0, 3),
    [filteredProjects]
  );

  const positionPreview = (
    clientX: number,
    clientY: number,
    snap = false
  ) => {
    if (prefersReducedMotion) return;
    const clampedX = Math.min(
      clientX + 26,
      Math.max(16, window.innerWidth - 284)
    );
    const clampedY = Math.min(
      Math.max(clientY - 84, 72),
      Math.max(72, window.innerHeight - 190)
    );
    if (snap) {
      mouseX.jump(clampedX);
      mouseY.jump(clampedY);
      smoothX.jump(clampedX);
      smoothY.jump(clampedY);
    } else {
      mouseX.set(clampedX);
      mouseY.set(clampedY);
    }
  };

  const handleLedgerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    positionPreview(e.clientX, e.clientY, false);
  };

  return (
    <section
      id="work"
      data-band="primary"
      className="relative w-full scroll-mt-16 py-20 sm:py-28 lg:py-32"
    >
      {/* Full-Viewport Width Container (minimal edge gutters, zero 1440px side pinch) */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Monumental Editorial Header Row: Selected works (left) + Display Count (right) */}
        <div className="flex items-baseline justify-between gap-6 pb-6 sm:pb-8">
          <h2 className="editorial-display text-[var(--surface-ink)]">
            <MaskedText>
              <span>Selected </span>
              <em className="font-serif-editorial italic font-normal">works</em>
            </MaskedText>
          </h2>

          <span
            aria-label={`${filteredProjects.length} projects`}
            className="editorial-display text-[var(--surface-ink)] tabular-nums shrink-0 opacity-90"
          >
            ({filteredProjects.length})
          </span>
        </div>

        {/* Minimal Hairline Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-x-1 gap-y-0.5 sm:gap-2 pb-6 sm:pb-8"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative min-h-[44px] px-2.5 sm:px-4 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "text-[var(--surface-ink)]"
                    : "text-[var(--surface-muted)] hover:text-[var(--surface-ink)]"
                }`}
              >
                <span>{filter}</span>
                {isActive && (
                  <motion.span
                    layoutId="work-filter-rule"
                    transition={SPRING_SNAPPY}
                    style={{ background: "var(--surface-accent)" }}
                    className="absolute left-2.5 right-2.5 sm:left-4 sm:right-4 bottom-2 h-px"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Full-Width Spotlight Trio — Large Curated-Backdrop Stage Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {featuredTrio.map((project, index) => {
              const isTabletSpan = featuredTrio.length === 3 && index === 2;
              return (
              <motion.article
                key={project.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: EASE_EDITORIAL,
                }}
                className={isTabletSpan ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <TransitionLink
                  href={`/work/${project.slug}`}
                  transitionLabel={project.title}
                  className="group block focus-visible:outline-offset-4"
                >
                  {/* Large Curated-Backdrop Showcase Stage */}
                  <div
                    style={{
                      backgroundColor:
                        project.heroBackdrop ?? "var(--surface-elevated)",
                    }}
                    className={`relative ${
                      isTabletSpan
                        ? "aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3]"
                        : "aspect-[4/3]"
                    } w-full overflow-hidden flex items-center justify-center p-6 sm:p-8 lg:p-10`}
                  >
                    {project.image &&
                      (project.imageFit === "contain" ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="max-h-[72%] max-w-[74%] w-auto h-auto rounded-xl drop-shadow-[0_22px_36px_rgba(0,0,0,0.42)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="relative w-full rounded-xl overflow-hidden shadow-[0_22px_52px_-14px_rgba(0,0,0,0.42)] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto block"
                          />
                        </div>
                      ))}
                  </div>

                  {/* Clean Editorial Caption (Uppercase Label + Large 2-Line Headline) */}
                  <div className="pt-4 sm:pt-5 space-y-2">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--surface-muted)] truncate">
                        {project.title}
                      </p>
                      <span className="font-mono text-[11px] text-[var(--surface-muted)] tabular-nums shrink-0">
                        {project.date}
                      </span>
                    </div>
                    <h3 className="text-[clamp(1.25rem,1.85vw,1.9rem)] leading-[1.22] tracking-[-0.024em] font-normal text-[var(--surface-ink)] group-hover:text-[var(--surface-accent)] transition-colors duration-150 line-clamp-2">
                      {project.description}
                    </h3>
                  </div>
                </TransitionLink>
              </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Full-Width Complete Project Index Ledger */}
        <div
          className="mt-20 sm:mt-28"
          onMouseMove={handleLedgerMouseMove}
          onMouseLeave={() => setHoveredProject(null)}
        >
          <div className="flex items-baseline justify-between gap-4 pb-5">
            <h3 className="text-base sm:text-lg font-medium tracking-[-0.015em] text-[var(--surface-ink)]">
              Complete project index
            </h3>
            <span className="font-mono text-xs text-[var(--surface-muted)] tabular-nums">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "project" : "projects"}
            </span>
          </div>

          <div
            style={{ borderColor: "var(--surface-border)" }}
            className="border-t divide-y divide-[var(--surface-border)] border-b"
          >
            {filteredProjects.map((project) => {
              return (
                <TransitionLink
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  transitionLabel={project.title}
                  onMouseEnter={(e) => {
                    positionPreview(
                      e.clientX,
                      e.clientY,
                      hoveredProject === null
                    );
                    setHoveredProject(project);
                  }}
                  onFocus={() => setHoveredProject(project)}
                  onBlur={() => setHoveredProject(null)}
                  className="group grid grid-cols-12 items-center gap-3 sm:gap-6 py-4 sm:py-5 transition-colors duration-150 hover:bg-[var(--surface-elevated)] px-2 -mx-2"
                >
                  <span className="hidden sm:block sm:col-span-3 text-xs text-[var(--surface-muted)] truncate">
                    {project.categories.join(" / ")}
                  </span>

                  <span className="col-span-8 sm:col-span-5 text-base sm:text-lg font-medium tracking-[-0.015em] text-[var(--surface-ink)] min-w-0">
                    <EditorialRollText text={project.title} />
                  </span>

                  <span className="col-span-4 sm:col-span-4 flex items-center justify-end gap-3 sm:gap-5 text-xs text-[var(--surface-muted)]">
                    <span className="hidden lg:inline truncate max-w-[200px]">
                      {project.tags.slice(0, 2).join(" / ")}
                    </span>
                    <span className="font-mono tabular-nums shrink-0">
                      {project.date}
                    </span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.75}
                      className="shrink-0 text-[var(--surface-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--surface-accent)]"
                    />
                  </span>
                </TransitionLink>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Pointer-Tracked Tilted Specimen Preview (Fine Pointers Only) */}
      {!prefersReducedMotion && (
        <AnimatePresence>
          {hoveredProject && hoveredProject.image && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
              exit={{ opacity: 0, scale: 0.94, rotate: 0 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              style={{
                x: smoothX,
                y: smoothY,
                background:
                  hoveredProject.heroBackdrop ?? "var(--surface-elevated)",
                borderColor: "var(--surface-border-strong)",
                boxShadow: "var(--shadow-floating)",
              }}
              className="hidden lg:block pointer-events-none fixed top-0 left-0 z-40 w-[264px] h-[170px] overflow-hidden border"
            >
              <Image
                key={hoveredProject.slug}
                src={hoveredProject.image}
                alt=""
                fill
                sizes="264px"
                className={
                  hoveredProject.imageFit === "contain"
                    ? "object-contain p-5"
                    : "object-cover"
                }
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
};

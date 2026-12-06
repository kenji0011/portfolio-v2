"use client";

import React, { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Github,
  ExternalLink,
  Play,
  Download,
} from "lucide-react";
import { Project } from "@/types/portfolio";
import { projects } from "@/data/projects";
import { EASE_OUT } from "@/lib/animations";

const isVideoFile = (src: string) =>
  /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(src);

function truncateMiddle(value: string, maxLength = 36): string {
  const clean = value.replace(/^https?:\/\//, "");
  if (clean.length <= maxLength) return clean;
  const head = Math.ceil((maxLength - 1) * 0.56);
  const tail = Math.floor((maxLength - 1) * 0.44);
  return `${clean.slice(0, head)}…${clean.slice(-tail)}`;
}

type ProjectModalProps = {
  selectedProject: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  galleryIndex: number;
  setGalleryIndex: React.Dispatch<React.SetStateAction<number>>;
  isZoomed: boolean;
  setIsZoomed: (zoomed: boolean) => void;
  isDark: boolean;
};

export const ProjectModal: React.FC<ProjectModalProps> = ({
  selectedProject,
  onClose,
  onSelectProject,
  galleryIndex,
  setGalleryIndex,
  isZoomed,
  setIsZoomed,
  isDark,
}) => {
  const contentScrollRef = useRef<HTMLDivElement>(null);

  const currentIndex = selectedProject
    ? projects.findIndex((p) => p.title === selectedProject.title)
    : -1;

  const handlePrevProject = useCallback(() => {
    if (currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
    onSelectProject(projects[prevIndex]);
    setGalleryIndex(0);
  }, [currentIndex, onSelectProject, setGalleryIndex]);

  const handleNextProject = useCallback(() => {
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % projects.length;
    onSelectProject(projects[nextIndex]);
    setGalleryIndex(0);
  }, [currentIndex, onSelectProject, setGalleryIndex]);

  // Instant keyboard shortcuts: Escape to close, ArrowLeft/Right to step gallery or projects
  useEffect(() => {
    if (!selectedProject || isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        if (selectedProject.gallery && selectedProject.gallery.length > 1) {
          setGalleryIndex(
            (i) =>
              (i - 1 + selectedProject.gallery!.length) %
              selectedProject.gallery!.length
          );
        } else {
          handlePrevProject();
        }
      } else if (e.key === "ArrowRight") {
        if (selectedProject.gallery && selectedProject.gallery.length > 1) {
          setGalleryIndex((i) => (i + 1) % selectedProject.gallery!.length);
        } else {
          handleNextProject();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    selectedProject,
    isZoomed,
    onClose,
    setGalleryIndex,
    handlePrevProject,
    handleNextProject,
  ]);

  // Scroll content to top whenever selected project changes
  useEffect(() => {
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [selectedProject?.title]);

  // Auto-scroll active thumbnail into view
  useEffect(() => {
    if (selectedProject?.gallery) {
      const activeThumb = document.getElementById(`thumbnail-${galleryIndex}`);
      if (activeThumb) {
        activeThumb.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [galleryIndex, selectedProject]);

  return (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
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
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "var(--bg-modal)",
              borderColor: "var(--border-color)",
              boxShadow: "var(--shadow-modal)",
            }}
            className="relative w-full max-w-5xl max-h-[92dvh] sm:max-h-[90dvh] flex flex-col rounded-2xl border overflow-hidden text-[var(--text-base)]"
          >
            {/* Close button — >= 40px tap area */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 h-10 w-10 inline-flex items-center justify-center rounded-lg border text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150 cursor-pointer"
            >
              <X size={16} strokeWidth={1.75} />
            </button>

            <div
              ref={contentScrollRef}
              className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar"
            >
              {/* Two-column body */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-full">
                {/* LEFT: Image / Video gallery */}
                <div
                  style={{
                    background: "var(--bg-subtle)",
                    borderColor: "var(--border-subtle)",
                  }}
                  className="relative flex flex-col border-b lg:border-b-0 lg:border-r overflow-hidden"
                >
                  {/* Main media viewport */}
                  <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[420px] flex items-center justify-center p-4">
                    {selectedProject.gallery &&
                    selectedProject.gallery.length > 0 ? (
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={galleryIndex}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.16, ease: EASE_OUT }}
                          className="relative w-full h-full p-2 flex items-center justify-center"
                        >
                          {isVideoFile(
                            selectedProject.gallery[galleryIndex]
                          ) ? (
                            <video
                              src={selectedProject.gallery[galleryIndex]}
                              controls
                              playsInline
                              preload="metadata"
                              className="w-full h-full max-h-full object-contain rounded-lg bg-black"
                            />
                          ) : (
                            <Image
                              src={selectedProject.gallery[galleryIndex]}
                              alt={`${selectedProject.title} screenshot ${
                                galleryIndex + 1
                              }`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 50vw"
                              className="object-contain cursor-zoom-in transition-transform duration-200 hover:scale-[1.01]"
                              onClick={() => setIsZoomed(true)}
                              priority
                            />
                          )}
                        </motion.div>
                      </AnimatePresence>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8">
                        <div
                          style={{
                            background: "var(--bg-card)",
                            borderColor: "var(--border-color)",
                          }}
                          className="p-6 rounded-xl border text-[var(--text-secondary)]"
                        >
                          {selectedProject.icon}
                        </div>
                      </div>
                    )}

                    {/* Arrow nav — only when multiple media items */}
                    {selectedProject.gallery &&
                      selectedProject.gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setGalleryIndex(
                                (i) =>
                                  (i - 1 + selectedProject.gallery!.length) %
                                  selectedProject.gallery!.length
                              )
                            }
                            aria-label="Previous screenshot"
                            style={{
                              background: "var(--bg-modal)",
                              borderColor: "var(--border-color)",
                            }}
                            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 inline-flex items-center justify-center rounded-lg border text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color] duration-150 cursor-pointer"
                          >
                            <ChevronLeft size={16} strokeWidth={1.75} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setGalleryIndex(
                                (i) =>
                                  (i + 1) % selectedProject.gallery!.length
                              )
                            }
                            aria-label="Next screenshot"
                            style={{
                              background: "var(--bg-modal)",
                              borderColor: "var(--border-color)",
                            }}
                            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 inline-flex items-center justify-center rounded-lg border text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color] duration-150 cursor-pointer"
                          >
                            <ChevronRight size={16} strokeWidth={1.75} />
                          </button>
                        </>
                      )}
                  </div>

                  {/* Masked thumbnail strip */}
                  {selectedProject.gallery &&
                    selectedProject.gallery.length > 1 && (
                      <div
                        style={{
                          background: "var(--bg-modal-footer)",
                          borderColor: "var(--border-subtle)",
                          maskImage:
                            "linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%)",
                          WebkitMaskImage:
                            "linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%)",
                        }}
                        className="flex p-3 gap-2 border-t overflow-x-auto no-scrollbar"
                      >
                        <div className="flex gap-2 mx-auto px-2">
                          {selectedProject.gallery.map((imgSrc, idx) => {
                            const active = idx === galleryIndex;
                            return (
                              <button
                                key={idx}
                                type="button"
                                id={`thumbnail-${idx}`}
                                onClick={() => setGalleryIndex(idx)}
                                aria-label={`View media ${idx + 1}`}
                                aria-current={active ? "true" : undefined}
                                style={{
                                  borderColor: active
                                    ? "var(--accent)"
                                    : "var(--border-color)",
                                }}
                                className={`relative shrink-0 w-12 h-9 sm:w-16 sm:h-11 rounded-md overflow-hidden border transition-[opacity,border-color] duration-150 cursor-pointer ${
                                  active
                                    ? "opacity-100 ring-1 ring-[var(--accent)]"
                                    : "opacity-55 hover:opacity-90"
                                }`}
                              >
                                {isVideoFile(imgSrc) ? (
                                  <div className="relative w-full h-full bg-zinc-900 flex items-center justify-center">
                                    <video
                                      src={imgSrc}
                                      muted
                                      playsInline
                                      preload="metadata"
                                      className="w-full h-full object-cover opacity-75"
                                    />
                                    <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-white">
                                      {/* Optical +1px right nudge so play triangle looks centered */}
                                      <Play
                                        size={13}
                                        fill="currentColor"
                                        strokeWidth={1.75}
                                        className="translate-x-[1px]"
                                      />
                                    </span>
                                  </div>
                                ) : (
                                  <Image
                                    src={imgSrc}
                                    alt={`Thumbnail ${idx + 1}`}
                                    fill
                                    sizes="70px"
                                    className="object-cover"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                </div>

                {/* RIGHT: Info + description */}
                <div className="flex flex-col gap-5 p-6 sm:p-8">
                  {/* Title + tags */}
                  <div className="pr-10">
                    <h3
                      id="project-modal-title"
                      className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-[1.2] mb-3"
                    >
                      {selectedProject.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            background: "var(--bg-subtle)",
                            borderColor: "var(--border-subtle)",
                          }}
                          className="px-2.5 py-1 text-[11px] font-medium rounded-md border text-[var(--text-secondary)] trim-cap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Essential metadata only (removed redundant Category row) */}
                  <div
                    style={{
                      background: "var(--bg-subtle)",
                      borderColor: "var(--border-subtle)",
                    }}
                    className="rounded-xl border divide-y divide-[var(--border-subtle)] text-xs"
                  >
                    <div className="px-4 py-2.5 flex items-baseline justify-between gap-4">
                      <span className="text-[var(--text-muted)]">Year</span>
                      <span className="font-mono font-medium tabular-nums text-[var(--text-base)]">
                        {selectedProject.date ?? "—"}
                      </span>
                    </div>
                    {selectedProject.live && selectedProject.live !== "#" && (
                      <div className="px-4 py-2.5 flex items-baseline justify-between gap-4">
                        <span className="text-[var(--text-muted)] shrink-0">
                          {selectedProject.live.includes("/releases")
                            ? "Release"
                            : "Live site"}
                        </span>
                        <a
                          href={selectedProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={selectedProject.live}
                          style={{ color: "var(--accent)" }}
                          className="font-mono text-xs editorial-link truncate hover:opacity-80 transition-opacity"
                        >
                          {truncateMiddle(selectedProject.live)}
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-[1.7] text-[var(--text-secondary)] flex-1">
                    {selectedProject.longDescription ||
                      selectedProject.description}
                  </p>

                  {/* Action buttons — one clear accent primary CTA */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {selectedProject.github !== "#" ? (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background: "var(--bg-card)",
                          borderColor: "var(--border-color)",
                        }}
                        className="min-h-[44px] text-sm px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 font-medium border text-[var(--text-base)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color] duration-150 cursor-pointer"
                      >
                        <Github size={16} strokeWidth={1.75} />
                        View source
                      </a>
                    ) : (
                      <span
                        style={{ borderColor: "var(--border-subtle)" }}
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border text-sm font-medium rounded-xl text-[var(--text-muted)] opacity-70 cursor-not-allowed"
                      >
                        <Github size={16} strokeWidth={1.75} />
                        Private repository
                      </span>
                    )}
                    {selectedProject.live && selectedProject.live !== "#" && (
                      <a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background: "var(--accent)",
                          color: "var(--accent-fg)",
                        }}
                        className="min-h-[44px] text-sm px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 font-medium hover:brightness-110 active:scale-[0.97] transition-[transform,filter] duration-150 cursor-pointer"
                      >
                        {selectedProject.live.includes("/releases") ? (
                          <>
                            <Download size={16} strokeWidth={1.75} />
                            Download APK
                          </>
                        ) : (
                          <>
                            <ExternalLink size={16} strokeWidth={1.75} />
                            Visit live site
                          </>
                        )}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Project Navigation Bar */}
            <div
              style={{
                background: "var(--bg-modal-footer)",
                borderColor: "var(--border-subtle)",
              }}
              className="shrink-0 border-t px-4 sm:px-6 py-3 flex items-center justify-between select-none"
            >
              <button
                type="button"
                onClick={handlePrevProject}
                aria-label="Previous project"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
                className="min-h-[40px] flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color,color] duration-150 cursor-pointer"
              >
                <ChevronLeft size={15} strokeWidth={1.75} />
                <span>Previous</span>
              </button>

              {currentIndex !== -1 && (
                <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>
              )}

              <button
                type="button"
                onClick={handleNextProject}
                aria-label="Next project"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
                className="min-h-[40px] flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color,color] duration-150 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight size={15} strokeWidth={1.75} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

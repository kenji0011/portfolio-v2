"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getAdjacentProjects, getProjectBySlug } from "@/data/projects";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { MaskedText } from "@/components/ui/MaskedText";
import { EditorialRollText } from "@/components/ui/EditorialRollText";
import { Footer } from "@/components/layout/Footer";
import { EASE_EDITORIAL, VIEWPORT_CONFIG } from "@/lib/animations";

const ImageZoomModal = dynamic(
  () =>
    import("@/components/sections/ImageZoomModal").then(
      (mod) => mod.ImageZoomModal
    ),
  { ssr: false }
);

function isVideoAsset(src: string): boolean {
  return /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(src);
}

function splitEditorialTitle(title: string): { lead: string; accent: string } {
  if (title.includes(" — ")) {
    const [lead, ...rest] = title.split(" — ");
    return { lead: `${lead} — `, accent: rest.join(" — ") };
  }
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) return { lead: title, accent: "" };
  const accent = words.pop() ?? "";
  return { lead: `${words.join(" ")} `, accent };
}

type ProjectCaseStudyViewProps = {
  slug: string;
};

export const ProjectCaseStudyView: React.FC<ProjectCaseStudyViewProps> = ({
  slug,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const project = getProjectBySlug(slug);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const heroBandRef = useRef<HTMLElement>(null);
  const alignGuideRef = useRef<HTMLDivElement>(null);
  const [targetInsetX, setTargetInsetX] = useState(0);

  // Measure target horizontal inset once on mount & resize (never during scroll)
  // so the full-bleed 100% viewport filler stage shrinks seamlessly to align
  // flush with the max-w-[1440px] editorial grid on 1280px, 1440px, 1920px, and ultrawide screens.
  useEffect(() => {
    if (prefersReducedMotion) return;
    const updateInset = () => {
      if (window.innerWidth < 768 || !alignGuideRef.current) {
        setTargetInsetX(0);
        return;
      }
      const viewportWidth = document.documentElement.clientWidth;
      const guideWidth = alignGuideRef.current.offsetWidth;
      const sideInset = Math.max(0, (viewportWidth - guideWidth) / 2);
      setTargetInsetX(Number(sideInset.toFixed(2)));
    };

    const rafId = window.requestAnimationFrame(updateInset);
    window.addEventListener("resize", updateInset, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateInset);
    };
  }, [prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: heroBandRef,
    offset: ["start start", "end 72%"],
  });

  const clipInsetX = useTransform(
    scrollYProgress,
    [0, 0.88],
    [0, targetInsetX]
  );
  const stageClipPath = useMotionTemplate`inset(0px ${clipInsetX}px 0px ${clipInsetX}px)`;
  const innerMediaScale = useTransform(scrollYProgress, [0, 0.88], [1, 0.945]);

  if (!project) return null;

  const { previous, next } = getAdjacentProjects(slug);
  const hasLive = Boolean(project.live && project.live !== "#");
  const hasGithub = Boolean(project.github && project.github !== "#");

  const { lead: titleLead, accent: titleAccent } = splitEditorialTitle(
    project.title
  );
  const heroMedia = project.gallery[0] ?? project.image;
  const restGallery = project.gallery.slice(1);
  const isMobileProject = project.categories.includes("Mobile");
  const headerPills = [project.date, ...project.tags];
  const heroBackdrop = project.heroBackdrop ?? "#5A5A56";

  const openLightboxAt = (idx: number) => {
    setGalleryIndex(idx);
    setIsZoomed(true);
  };

  const shouldAnimateShrink = !prefersReducedMotion && targetInsetX > 0;

  return (
    <>
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* Band 1: Primary — Minimal Centered Header + Full-Screen Filler Stage that Shrinks on Scroll */}
        <section
          ref={heroBandRef}
          data-band="primary"
          className="relative w-full pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-x-clip"
        >
          {/* Centered Minimal Header */}
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            {/* Invisible grid-width guide matching the Overview band below */}
            <div ref={alignGuideRef} aria-hidden="true" className="w-full h-0" />

            <div key={slug} className="max-w-5xl mx-auto text-center">
              <h1 className="editorial-display font-serif-editorial font-normal text-[var(--surface-ink)]">
                <MaskedText trigger="mount" delay={0.28} duration={0.72}>
                  <span>{titleLead}</span>
                  {titleAccent && (
                    <em className="font-serif-editorial italic font-normal">
                      {titleAccent}
                    </em>
                  )}
                </MaskedText>
              </h1>

              {/* Minimal Hairline Pill Badges — Staggered Slide-Up Reveal */}
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2">
                {headerPills.map((pill, pillIdx) => (
                  <span
                    key={`${slug}-${pill}`}
                    className="inline-block overflow-hidden py-0.5 -my-0.5"
                  >
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { y: "115%", opacity: 0.001 }
                      }
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.56,
                        delay: 0.42 + pillIdx * 0.045,
                        ease: EASE_EDITORIAL,
                      }}
                      style={{ borderColor: "var(--surface-border-strong)" }}
                      className="inline-block px-3.5 py-1 rounded-full border font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--surface-secondary)] tabular-nums"
                    >
                      {pill}
                    </motion.span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Full-Bleed Edge-to-Edge Curated Filler Stage (100% viewport width -> shrinks inward on scroll) */}
          {heroMedia && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.22,
                ease: EASE_EDITORIAL,
              }}
              className="mt-12 sm:mt-16 w-full"
            >
              <motion.div
                style={{
                  backgroundColor: heroBackdrop,
                  clipPath: shouldAnimateShrink ? stageClipPath : undefined,
                }}
                className="relative w-full py-8 px-5 sm:py-14 sm:px-12 lg:py-16 lg:px-16 overflow-hidden"
              >
                <motion.div
                  style={{
                    scale: shouldAnimateShrink ? innerMediaScale : 1,
                    transformOrigin: "50% 50%",
                  }}
                  className="w-full max-w-[1160px] mx-auto"
                >
                  {isVideoAsset(heroMedia) ? (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black shadow-[0_28px_72px_-18px_rgba(0,0,0,0.45)] flex items-center justify-center">
                      <video
                        src={heroMedia}
                        poster={project.image ?? undefined}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : project.imageFit === "contain" ? (
                    <div className="flex items-center justify-center min-h-[240px] sm:min-h-[380px] lg:min-h-[500px] [@media(max-height:520px)]:min-h-[200px]">
                      <button
                        type="button"
                        onClick={() => openLightboxAt(0)}
                        aria-label={`Inspect ${project.title} full screen`}
                        className="group relative inline-flex items-center justify-center rounded-xl cursor-zoom-in"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={heroMedia}
                          alt={`${project.title} showcase`}
                          decoding="sync"
                          className="max-w-[82vw] sm:max-w-[560px] max-h-[min(460px,62svh)] w-auto h-auto block rounded-xl drop-shadow-[0_24px_40px_rgba(0,0,0,0.42)] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openLightboxAt(0)}
                      aria-label={`Inspect ${project.title} full screen`}
                      className="group relative block w-full rounded-xl overflow-hidden shadow-[0_28px_72px_-18px_rgba(0,0,0,0.42)] cursor-zoom-in text-left"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={heroMedia}
                        alt={`${project.title} showcase`}
                        decoding="sync"
                        className="w-full h-auto block [@media(max-height:520px)]:max-h-[68svh] [@media(max-height:520px)]:w-auto [@media(max-height:520px)]:mx-auto transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </button>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </section>

        {/* Band 2: Secondary — Editorial Case Study Narrative (Monograph Scale & Asymmetric Spacing) */}
        <section
          data-band="secondary"
          className="relative w-full pt-16 sm:pt-24 pb-16 sm:pb-24"
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div
              style={{ borderColor: "var(--surface-border)" }}
              className="border-t divide-y divide-[var(--surface-border)]"
            >
              {/* About the project row */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className="pt-6 sm:pt-8 pb-16 sm:pb-24 lg:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start"
              >
                <div className="lg:col-span-5">
                  <h2 className="text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.04] tracking-[-0.034em] font-semibold text-[var(--surface-ink)]">
                    <span>About the </span>
                    <em className="font-serif-editorial italic font-light">
                      project
                    </em>
                  </h2>
                </div>
                <div className="lg:col-span-7 lg:pt-2 max-w-[58ch] space-y-5">
                  <p className="text-[15px] sm:text-base lg:text-[17px] leading-[1.7] text-[var(--surface-ink)]">
                    {project.description}
                  </p>
                  {project.longDescription &&
                    project.longDescription !== project.description && (
                      <p className="text-[15px] sm:text-base lg:text-[17px] leading-[1.72] text-[var(--surface-secondary)]">
                        {project.longDescription}
                      </p>
                    )}

                  {(hasLive || hasGithub) && (
                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      {hasLive && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            background: "var(--surface-pill-bg)",
                            color: "var(--surface-pill-fg)",
                          }}
                          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-[transform,opacity] duration-150"
                        >
                          <span>Visit live</span>
                          <ArrowUpRight size={15} strokeWidth={1.8} />
                        </a>
                      )}
                      {hasGithub && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ borderColor: "var(--surface-border-strong)" }}
                          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium text-[var(--surface-ink)] hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)] transition-colors duration-150"
                        >
                          <span>Source code</span>
                          <ArrowUpRight size={15} strokeWidth={1.75} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Key highlights row */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className={`pt-6 sm:pt-8 ${
                  project.caseStudy.qualityNote
                    ? "pb-16 sm:pb-24 lg:pb-28"
                    : "pb-6 sm:pb-10"
                } grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start`}
              >
                <div className="lg:col-span-5">
                  <h2 className="text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.04] tracking-[-0.034em] font-semibold text-[var(--surface-ink)]">
                    <span>Key </span>
                    <em className="font-serif-editorial italic font-light">
                      highlights
                    </em>
                  </h2>
                </div>
                <div className="lg:col-span-7 lg:pt-2 max-w-[58ch]">
                  <ul className="space-y-4">
                    {project.caseStudy.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-[15px] sm:text-base lg:text-[17px] leading-[1.7] text-[var(--surface-secondary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Quality & verification row */}
              {project.caseStudy.qualityNote && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                  className="pt-6 sm:pt-8 pb-6 sm:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start"
                >
                  <div className="lg:col-span-5">
                    <h2 className="text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.04] tracking-[-0.034em] font-semibold text-[var(--surface-ink)]">
                      <span>Quality &amp; </span>
                      <em className="font-serif-editorial italic font-light">
                        verification
                      </em>
                    </h2>
                  </div>
                  <div className="lg:col-span-7 lg:pt-2 max-w-[58ch]">
                    <p className="text-[15px] sm:text-base lg:text-[17px] leading-[1.72] text-[var(--surface-secondary)]">
                      {project.caseStudy.qualityNote}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* Band 3: Primary — Rhythmic Showcase Gallery */}
        {restGallery.length > 0 && (
          <section
            data-band="primary"
            className="relative w-full py-20 sm:py-28"
          >
            <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
              <div className="flex items-baseline justify-between gap-4 pb-10 sm:pb-12">
                <h2 className="editorial-subheading text-[var(--surface-ink)]">
                  <span>Project </span>
                  <em className="font-serif-editorial italic font-normal">
                    frames
                  </em>
                </h2>
                <span className="font-mono text-xs text-[var(--surface-muted)] tabular-nums">
                  {String(project.gallery.length).padStart(2, "0")} total
                </span>
              </div>

              <div
                className={
                  isMobileProject
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                    : "grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start"
                }
              >
                {restGallery.map((src, i) => {
                  const fullIndex = i + 1;
                  const isWide =
                    !isMobileProject &&
                    restGallery.length >= 3 &&
                    (i + 1) % 3 === 0;
                  return (
                    <motion.div
                      key={src}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 18 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                      className={isWide ? "md:col-span-2" : ""}
                    >
                      <button
                        type="button"
                        onClick={() => openLightboxAt(fullIndex)}
                        aria-label={`Inspect ${project.title} frame ${fullIndex + 1}`}
                        style={{
                          background: "var(--surface-elevated)",
                          borderColor: "var(--surface-border)",
                        }}
                        className={`group relative w-full border overflow-hidden cursor-zoom-in ${
                          isVideoAsset(src)
                            ? isWide
                              ? "block aspect-[16/9]"
                              : "block aspect-[16/10]"
                            : isMobileProject
                              ? "flex items-center justify-center aspect-[4/5] p-6 sm:p-8"
                              : "block"
                        }`}
                      >
                        {isVideoAsset(src) ? (
                          <video
                            src={src}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-contain bg-black"
                          />
                        ) : isMobileProject ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={src}
                            alt={`${project.title} screenshot ${fullIndex + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="max-h-full max-w-full w-auto h-auto rounded-2xl shadow-[0_18px_42px_-14px_rgba(0,0,0,0.34)] transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                          />
                        ) : (
                          <Image
                            src={src}
                            alt={`${project.title} screenshot ${fullIndex + 1}`}
                            width={1400}
                            height={960}
                            sizes={
                              isWide
                                ? "(max-width: 1440px) 100vw, 1344px"
                                : "(max-width: 768px) 100vw, 50vw"
                            }
                            className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          />
                        )}
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Band 4: Secondary — Previous / Next Project Bar */}
        <section
          data-band="secondary"
          className="relative w-full py-14 sm:py-20"
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div
              style={{ borderColor: "var(--surface-border)" }}
              className="grid grid-cols-1 sm:grid-cols-2 border-t border-b divide-y sm:divide-y-0 sm:divide-x divide-[var(--surface-border)]"
            >
              <TransitionLink
                href={`/work/${previous.slug}`}
                transitionLabel={previous.title}
                className="group py-6 sm:py-8 sm:pr-8 flex flex-col gap-2 text-left"
              >
                <span className="inline-flex items-center gap-2 text-xs font-mono text-[var(--surface-muted)]">
                  <ArrowLeft
                    size={13}
                    strokeWidth={1.75}
                    className="transition-transform duration-150 group-hover:-translate-x-1"
                  />
                  <span>Previous project</span>
                </span>
                <span className="text-lg sm:text-2xl font-medium tracking-[-0.02em] text-[var(--surface-ink)]">
                  <EditorialRollText text={previous.title} />
                </span>
              </TransitionLink>

              <TransitionLink
                href={`/work/${next.slug}`}
                transitionLabel={next.title}
                className="group py-6 sm:py-8 sm:pl-8 flex flex-col gap-2 sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-2 text-xs font-mono text-[var(--surface-muted)]">
                  <span>Next project</span>
                  <ArrowRight
                    size={13}
                    strokeWidth={1.75}
                    className="transition-transform duration-150 group-hover:translate-x-1"
                  />
                </span>
                <span className="text-lg sm:text-2xl font-medium tracking-[-0.02em] text-[var(--surface-ink)]">
                  <EditorialRollText text={next.title} />
                </span>
              </TransitionLink>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ImageZoomModal
        isZoomed={isZoomed}
        onClose={() => setIsZoomed(false)}
        project={project}
        galleryIndex={galleryIndex}
        setGalleryIndex={setGalleryIndex}
      />
    </>
  );
};

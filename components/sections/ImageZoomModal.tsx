"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Project } from "@/types/portfolio";
import { EASE_EDITORIAL } from "@/lib/animations";
import { useModalFocus } from "@/lib/useModalFocus";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

type ImageZoomModalProps = {
  isZoomed: boolean;
  onClose: () => void;
  project: Project | null;
  galleryIndex: number;
  setGalleryIndex: React.Dispatch<React.SetStateAction<number>>;
};

export const ImageZoomModal: React.FC<ImageZoomModalProps> = ({
  isZoomed,
  onClose,
  project,
  galleryIndex,
  setGalleryIndex,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const galleryLength = project?.gallery?.length ?? 0;
  const { pause, resume } = useSmoothScroll();

  useModalFocus(Boolean(isZoomed && project && project.gallery), dialogRef);

  useEffect(() => {
    if (!isZoomed) return;
    pause();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      resume();
    };
  }, [isZoomed, pause, resume]);

  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowLeft" && galleryLength > 1) {
        e.stopPropagation();
        setGalleryIndex((i) => (i - 1 + galleryLength) % galleryLength);
      } else if (e.key === "ArrowRight" && galleryLength > 1) {
        e.stopPropagation();
        setGalleryIndex((i) => (i + 1) % galleryLength);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isZoomed, onClose, galleryLength, setGalleryIndex]);

  return (
    <AnimatePresence>
      {isZoomed && project && project.gallery && (
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed project media"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 bg-black/94 backdrop-blur-sm cursor-zoom-out focus:outline-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="relative w-full h-full max-w-[94vw] max-h-[90dvh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(
              project.gallery[galleryIndex]
            ) ? (
              <video
                src={project.gallery[galleryIndex]}
                controls
                autoPlay
                playsInline
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={project.gallery[galleryIndex]}
                alt={`${project.title} frame ${galleryIndex + 1}`}
                decoding="sync"
                className="max-w-[92vw] max-h-[88dvh] w-auto h-auto object-contain cursor-zoom-out select-none"
                onClick={onClose}
              />
            )}
          </motion.div>

          {galleryLength > 1 && (
            <span className="pointer-events-none fixed top-5 left-5 z-20 px-3 py-1.5 font-mono text-xs font-medium tabular-nums bg-black/80 text-white border border-white/20">
              {String(galleryIndex + 1).padStart(2, "0")} /{" "}
              {String(galleryLength).padStart(2, "0")}
            </span>
          )}

          {galleryLength > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setGalleryIndex(
                    (i) => (i - 1 + galleryLength) % galleryLength
                  );
                }}
                aria-label="Previous frame"
                className="fixed left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 inline-flex items-center justify-center border border-white/25 bg-black/80 text-white hover:bg-white hover:text-black active:scale-[0.95] transition-[transform,background-color,color] duration-150 cursor-pointer"
              >
                <ChevronLeft size={20} strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setGalleryIndex((i) => (i + 1) % galleryLength);
                }}
                aria-label="Next frame"
                className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 inline-flex items-center justify-center border border-white/25 bg-black/80 text-white hover:bg-white hover:text-black active:scale-[0.95] transition-[transform,background-color,color] duration-150 cursor-pointer"
              >
                <ChevronRight size={20} strokeWidth={1.75} />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close zoomed view"
            className="fixed top-5 right-5 z-20 h-11 w-11 inline-flex items-center justify-center border border-white/25 bg-black/80 text-white hover:bg-white hover:text-black active:scale-[0.95] transition-[transform,background-color,color] duration-150 cursor-pointer"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

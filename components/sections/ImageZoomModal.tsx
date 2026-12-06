"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Project } from "@/types/portfolio";
import { EASE_OUT } from "@/lib/animations";

type ImageZoomModalProps = {
  isZoomed: boolean;
  onClose: () => void;
  project: Project | null;
  galleryIndex: number;
};

export const ImageZoomModal: React.FC<ImageZoomModalProps> = ({
  isZoomed,
  onClose,
  project,
  galleryIndex,
}) => {
  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isZoomed, onClose]);

  return (
    <AnimatePresence>
      {isZoomed && project && project.gallery && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed project screenshot"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE_OUT }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-md cursor-zoom-out"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="relative w-full h-full max-w-[95vw] max-h-[94dvh] flex items-center justify-center"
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
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            ) : (
              <Image
                src={project.gallery[galleryIndex]}
                alt={`${project.title} zoomed screenshot`}
                fill
                sizes="100vw"
                className="object-contain cursor-zoom-out"
                onClick={onClose}
              />
            )}
          </motion.div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close zoomed view"
            className="absolute top-5 right-5 z-20 h-10 w-10 inline-flex items-center justify-center rounded-lg border border-white/20 bg-zinc-900/85 text-white hover:bg-white hover:text-zinc-950 active:scale-[0.97] transition-[transform,background-color,color] duration-150 cursor-pointer"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { EASE_OUT } from "@/lib/animations";

type BackToTopProps = {
  show: boolean;
};

export const BackToTop: React.FC<BackToTopProps> = ({ show }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.92, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 10 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          style={{
            background: "var(--bg-modal)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-floating)",
          }}
          className="fixed bottom-6 right-6 z-40 h-11 w-11 inline-flex items-center justify-center rounded-full border text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-[transform,border-color,color] duration-150 cursor-pointer"
        >
          <ChevronUp size={18} strokeWidth={1.75} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

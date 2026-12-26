"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/animations";

type MaskedTextProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  trigger?: "mount" | "inView";
};

/**
 * Editorial baseline clip-up reveal: attaches IntersectionObserver to the
 * stationary outer mask wrapper (never the shifted inner span) so reveals
 * fire 100% reliably across all scroll speeds and viewports.
 */
export const MaskedText: React.FC<MaskedTextProps> = ({
  children,
  className = "",
  delay = 0,
  duration = 0.62,
  trigger = "inView",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: "some" });

  if (prefersReducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const shouldReveal = trigger === "mount" ? true : isInView;

  return (
    <span
      ref={wrapperRef}
      className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
    >
      <motion.span
        initial={{ y: "105%", opacity: 0.001 }}
        animate={
          shouldReveal
            ? { y: "0%", opacity: 1 }
            : { y: "105%", opacity: 0.001 }
        }
        transition={{
          duration,
          delay,
          ease: EASE_EDITORIAL,
        }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
};

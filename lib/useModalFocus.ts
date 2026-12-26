"use client";

import { useEffect, useRef } from "react";

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Traps Tab/Shift+Tab keyboard navigation inside an active modal dialog,
 * moves initial focus to the dialog container, and restores focus to the
 * previously focused triggering element upon close.
 */
export function useModalFocus(
  isOpen: boolean,
  containerRef: React.RefObject<HTMLElement | null>,
  isPaused = false
) {
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const focusTimer = requestAnimationFrame(() => {
      const container = containerRef.current;
      if (container && !container.contains(document.activeElement)) {
        container.focus({ preventScroll: true });
      }
    });

    return () => {
      cancelAnimationFrame(focusTimer);
      const prev = triggerRef.current;
      if (prev && prev.isConnected) {
        requestAnimationFrame(() => {
          prev.focus({ preventScroll: true });
        });
      }
    };
  }, [isOpen, containerRef]);

  useEffect(() => {
    if (!isOpen || isPaused) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const container = containerRef.current;
      if (!container) return;

      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter(
        (el) =>
          el.offsetParent !== null &&
          window.getComputedStyle(el).visibility !== "hidden"
      );

      if (focusable.length === 0) {
        e.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!active || active === first || active === container) {
          e.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !container.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, isPaused, containerRef]);
}

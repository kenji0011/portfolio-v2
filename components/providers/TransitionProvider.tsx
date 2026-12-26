"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_CURTAIN } from "@/lib/animations";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

type CurtainPhase = "idle" | "in" | "out";

type TransitionContextValue = {
  navigate: (href: string, label?: string) => void;
  isTransitioning: boolean;
};

const TransitionContext = createContext<TransitionContextValue>({
  navigate: () => {},
  isTransitioning: false,
});

function splitHref(href: string): { path: string; hash: string } {
  const [rawPath, rawHash] = href.split("#");
  const normalizedPath = rawPath === "" ? "/" : rawPath;
  return {
    path: normalizedPath.endsWith("/") && normalizedPath.length > 1
      ? normalizedPath.slice(0, -1)
      : normalizedPath,
    hash: rawHash ? `#${rawHash}` : "",
  };
}

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const [phase, setPhase] = useState<CurtainPhase>("idle");
  const [curtainLabel, setCurtainLabel] = useState<string>("");

  const pendingTargetRef = useRef<{ path: string; hash: string } | null>(null);
  const navTimerRef = useRef<number | null>(null);
  const failsafeTimerRef = useRef<number | null>(null);
  const peelTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
    if (failsafeTimerRef.current) window.clearTimeout(failsafeTimerRef.current);
    if (peelTimerRef.current) window.clearTimeout(peelTimerRef.current);
    navTimerRef.current = null;
    failsafeTimerRef.current = null;
    peelTimerRef.current = null;
  }, []);

  const peelOut = useCallback(() => {
    clearTimers();
    const pendingHash = pendingTargetRef.current?.hash;
    pendingTargetRef.current = null;

    if (pendingHash) {
      requestAnimationFrame(() => {
        scrollTo(pendingHash, { immediate: true, offset: -64 });
      });
    } else {
      scrollTo(0, { immediate: true });
    }

    setPhase("out");
    peelTimerRef.current = window.setTimeout(() => {
      setPhase("idle");
      setCurtainLabel("");
    }, 430);
  }, [clearTimers, scrollTo]);

  // Peel curtain away once Next.js settles on the destination pathname
  useEffect(() => {
    if (!pendingTargetRef.current) return;
    if (pathname === pendingTargetRef.current.path) {
      const raf = requestAnimationFrame(() => {
        peelOut();
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [pathname, peelOut]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const navigate = useCallback(
    (href: string, label?: string) => {
      const { path, hash } = splitHref(href);

      // Same-route navigation: smooth scroll instead of curtain
      if (path === pathname) {
        if (hash) {
          scrollTo(hash, { offset: -64 });
        } else {
          scrollTo(0);
        }
        return;
      }

      // Respect reduced-motion users with direct navigation
      if (prefersReducedMotion) {
        router.push(href);
        return;
      }

      if (phase === "in") return;

      clearTimers();
      pendingTargetRef.current = { path, hash };
      setCurtainLabel(label ?? "");
      setPhase("in");

      navTimerRef.current = window.setTimeout(() => {
        router.push(href);

        // Failsafe ensures the curtain can never stall if navigation cancels or matches cache
        failsafeTimerRef.current = window.setTimeout(() => {
          peelOut();
        }, 900);
      }, 320);
    },
    [pathname, prefersReducedMotion, phase, clearTimers, router, scrollTo, peelOut]
  );

  const isVisible = phase !== "idle";

  return (
    <TransitionContext.Provider
      value={{ navigate, isTransitioning: phase !== "idle" }}
    >
      {children}

      {isVisible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={
            phase === "in"
              ? { clipPath: "inset(0% 0% 0% 0%)" }
              : { clipPath: "inset(0% 0% 100% 0%)" }
          }
          transition={{
            duration: phase === "in" ? 0.32 : 0.4,
            ease: EASE_CURTAIN,
          }}
          style={{
            backgroundColor: "var(--curtain-bg)",
            color: "var(--curtain-ink)",
          }}
          className="fixed inset-0 z-[250] flex items-center justify-center pointer-events-auto select-none"
        >
          <div className="flex flex-col items-center gap-2 px-6 text-center">
            <span className="font-mono text-xs tracking-[0.2em] uppercase opacity-60">
              KS
            </span>
            {curtainLabel && (
              <span className="font-serif-editorial italic text-2xl sm:text-3xl tracking-[-0.02em]">
                {curtainLabel}
              </span>
            )}
          </div>
        </motion.div>
      )}
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}

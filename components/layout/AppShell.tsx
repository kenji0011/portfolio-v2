"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { TransitionProvider } from "@/components/providers/TransitionProvider";
import { Navbar } from "@/components/layout/Navbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SmoothScrollProvider>
          <TransitionProvider>
            <div className="relative min-h-[100dvh] font-sans overflow-x-clip">
              <Navbar />
              {children}
            </div>
          </TransitionProvider>
        </SmoothScrollProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

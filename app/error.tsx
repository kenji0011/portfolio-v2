"use client";

import React, { useEffect } from "react";
import { RefreshCw } from "lucide-react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Portfolio route error:", error);
  }, [error]);

  return (
    <main
      id="main-content"
      data-band="primary"
      className="min-h-[100dvh] flex items-center justify-center px-5 py-24"
    >
      <div className="w-full max-w-xl space-y-6">
        <h1 className="editorial-heading text-[var(--surface-ink)]">
          <span>Something went </span>
          <em className="font-serif-editorial italic font-normal">wrong</em>
        </h1>
        <p className="text-base leading-relaxed text-[var(--surface-secondary)] max-w-md">
          A rendering error interrupted this view. You can reload this route
          below.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={reset}
            style={{
              background: "var(--surface-pill-bg)",
              color: "var(--surface-pill-fg)",
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 cursor-pointer"
          >
            <RefreshCw size={15} strokeWidth={1.8} />
            <span>Try again</span>
          </button>
        </div>
      </div>
    </main>
  );
}

import React from "react";
import { ArrowLeft } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";

export default function NotFound() {
  return (
    <main
      id="main-content"
      data-band="primary"
      className="min-h-[100dvh] flex items-center justify-center px-5 py-24"
    >
      <div className="w-full max-w-xl space-y-6">
        <h1 className="editorial-display text-[var(--surface-ink)]">
          <span>Page </span>
          <em className="font-serif-editorial italic font-normal">
            not found
          </em>
        </h1>
        <p className="text-base leading-relaxed text-[var(--surface-secondary)] max-w-md">
          The route you requested does not exist or may have moved (404).
        </p>
        <div className="pt-2">
          <TransitionLink
            href="/"
            transitionLabel="Home"
            style={{
              background: "var(--surface-pill-bg)",
              color: "var(--surface-pill-fg)",
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity duration-150"
          >
            <ArrowLeft size={15} strokeWidth={1.8} />
            <span>Back to portfolio</span>
          </TransitionLink>
        </div>
      </div>
    </main>
  );
}

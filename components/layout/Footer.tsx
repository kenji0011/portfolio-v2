"use client";

import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer
      style={{ borderColor: "var(--border-subtle)" }}
      className="relative z-10 py-10 border-t"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span className="font-medium text-[var(--text-secondary)]">
          Kean Gabriel Salvahan
        </span>
        <p className="tabular-nums">
          © 2026 Kean Gabriel Salvahan. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

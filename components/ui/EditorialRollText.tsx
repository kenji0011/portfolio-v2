"use client";

import React from "react";

type EditorialRollTextProps = {
  text: string;
  className?: string;
  accentOnHover?: boolean;
};

/**
 * Pure-CSS GPU-composited vertical slot-roll hover typography.
 * Keeps a single semantic DOM text node and renders the hover copy via
 * ::after content(attr(data-text)) so screen readers, Ctrl+F, and crawlers
 * never encounter duplicate text — zero character scrambling and zero JS loops.
 */
export const EditorialRollText: React.FC<EditorialRollTextProps> = ({
  text,
  className = "",
  accentOnHover = true,
}) => {
  return (
    <span
      className={`editorial-roll relative inline-block max-w-full overflow-hidden align-bottom leading-[1.28] ${
        accentOnHover ? "editorial-roll-accent" : ""
      } ${className}`}
    >
      <span data-text={text} className="editorial-roll-inner relative block">
        <span className="block truncate">{text}</span>
      </span>
    </span>
  );
};

"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EditorialRollText } from "@/components/ui/EditorialRollText";
import { useTheme } from "@/components/providers/ThemeProvider";

const NAV_ITEMS = [
  { name: "Work", href: "/#work", match: (p: string) => p.startsWith("/work") },
  { name: "About", href: "/about", match: (p: string) => p === "/about" },
  { name: "Contact", href: "/contact", match: (p: string) => p === "/contact" },
] as const;

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none mix-blend-difference text-[#F5EFE7]">
      <nav
        aria-label="Primary navigation"
        className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-4"
      >
        {/* Seamless editorial brand signature (blends directly over every surface) */}
        <TransitionLink
          href="/"
          transitionLabel="Kean Salvahan"
          aria-label="Kean Salvahan — Home"
          className="pointer-events-auto group min-h-[44px] inline-flex items-center text-[15px] sm:text-base tracking-[-0.02em] text-[#F5EFE7] hover:opacity-80 transition-opacity duration-150 shrink-0"
        >
          <span className="sm:hidden font-medium tracking-[-0.03em]">KS</span>
          <span className="hidden sm:inline-flex items-baseline gap-1.5">
            <span className="font-medium">Kean</span>
            <em className="font-serif-editorial italic font-normal text-[1.06em]">
              Salvahan
            </em>
          </span>
        </TransitionLink>

        {/* Minimal right navigation cluster + borderless polarity toggle */}
        <div className="pointer-events-auto flex items-center gap-5 sm:gap-8">
          <div className="flex items-center gap-5 sm:gap-8">
            {NAV_ITEMS.map((item) => {
              const active = item.match(pathname);
              return (
                <TransitionLink
                  key={item.name}
                  href={item.href}
                  transitionLabel={item.name}
                  aria-current={active ? "page" : undefined}
                  className={`group relative min-h-[44px] inline-flex items-center text-[13px] sm:text-sm font-medium tracking-[-0.01em] transition-opacity duration-150 ${
                    active ? "opacity-100" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  <EditorialRollText text={item.name} accentOnHover={false} />
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-2.5 h-px bg-current origin-left transition-transform duration-200 ease-out ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </TransitionLink>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark
                ? "Switch to light stone-first polarity"
                : "Switch to dark obsidian-first polarity"
            }
            className="h-11 w-11 sm:h-9 sm:w-9 -mr-2 inline-flex items-center justify-center text-[#F5EFE7] opacity-85 hover:opacity-100 active:scale-[0.94] transition-[transform,opacity] duration-150 cursor-pointer shrink-0"
          >
            <span className="inline-grid grid-cols-1 grid-rows-1 place-items-center">
              <Sun
                size={16}
                strokeWidth={1.75}
                className="col-start-1 row-start-1 transition-[transform,opacity] duration-200 ease-out opacity-0 scale-75 -rotate-45 pointer-events-none dark:opacity-100 dark:scale-100 dark:rotate-0 dark:pointer-events-auto"
              />
              <Moon
                size={16}
                strokeWidth={1.75}
                className="col-start-1 row-start-1 transition-[transform,opacity] duration-200 ease-out opacity-100 scale-100 rotate-0 dark:opacity-0 dark:scale-75 dark:rotate-45 dark:pointer-events-none"
              />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};

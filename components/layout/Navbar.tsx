"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import { NavLink } from "@/types/portfolio";
import { EASE_OUT } from "@/lib/animations";

type NavbarProps = {
  isDark: boolean;
  toggleTheme: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  showBrand: boolean;
};

const navLinks: NavLink[] = [
  { name: "About", href: "#about" },
  { name: "Tech stack", href: "#techstack" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  toggleTheme,
  mobileMenuOpen,
  setMobileMenuOpen,
  showBrand,
}) => {
  // Close mobile menu immediately on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  return (
    <nav
      style={{
        background: "var(--bg-nav)",
        borderColor: "var(--border-subtle)",
      }}
      className="fixed top-0 w-full z-50 border-b backdrop-blur-md transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 h-16 flex justify-between items-center">
        <motion.a
          href="#"
          initial={false}
          animate={{
            opacity: showBrand ? 1 : 0,
            y: showBrand ? 0 : 8,
          }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          aria-hidden={!showBrand}
          tabIndex={showBrand ? 0 : -1}
          className={`text-[15px] font-semibold tracking-tight text-[var(--text-base)] hover:opacity-75 transition-opacity ${
            showBrand
              ? "pointer-events-auto"
              : "pointer-events-none select-none"
          }`}
        >
          Kean Salvahan
        </motion.a>

        {/* Desktop Navigation Links & Controls */}
        <div className="flex items-center gap-5 sm:gap-6">
          <div className="hidden sm:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-base)] transition-colors duration-150"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Theme toggle with in-place blurred icon cross-fade */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150 cursor-pointer"
            >
              <span className="inline-grid grid-cols-1 grid-rows-1 place-items-center">
                <Sun
                  size={16}
                  strokeWidth={1.75}
                  className={`col-start-1 row-start-1 transition-[transform,opacity,filter] duration-150 ease-out ${
                    isDark
                      ? "opacity-100 scale-100 blur-0"
                      : "opacity-0 scale-[0.84] blur-[2px] pointer-events-none"
                  }`}
                />
                <Moon
                  size={16}
                  strokeWidth={1.75}
                  className={`col-start-1 row-start-1 transition-[transform,opacity,filter] duration-150 ease-out ${
                    !isDark
                      ? "opacity-100 scale-100 blur-0"
                      : "opacity-0 scale-[0.84] blur-[2px] pointer-events-none"
                  }`}
                />
              </span>
            </button>

            {/* Mobile menu toggle with in-place blurred icon swap */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] active:scale-[0.97] sm:hidden transition-[transform,background-color,border-color,color] duration-150 cursor-pointer"
            >
              <span className="inline-grid grid-cols-1 grid-rows-1 place-items-center">
                <X
                  size={16}
                  strokeWidth={1.75}
                  className={`col-start-1 row-start-1 transition-[transform,opacity,filter] duration-150 ease-out ${
                    mobileMenuOpen
                      ? "opacity-100 scale-100 blur-0"
                      : "opacity-0 scale-[0.84] blur-[2px] pointer-events-none"
                  }`}
                />
                <Menu
                  size={16}
                  strokeWidth={1.75}
                  className={`col-start-1 row-start-1 transition-[transform,opacity,filter] duration-150 ease-out ${
                    !mobileMenuOpen
                      ? "opacity-100 scale-100 blur-0"
                      : "opacity-0 scale-[0.84] blur-[2px] pointer-events-none"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Origin-aware mobile menu dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -6, scaleY: 0.96 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            style={{
              background: "var(--bg-page)",
              borderColor: "var(--border-color)",
            }}
            className="sm:hidden origin-top border-t px-5 py-3 flex flex-col gap-0.5 shadow-lg"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center px-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-base)] hover:bg-[var(--bg-subtle)] transition-colors duration-150"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
